-- 108_activity.sql — سجل «مين عمل إيه»: دخول الشاشات + التعديلات بأسماء مفهومة، كل مدير يشوف إدارته بس
-- آمن للتشغيل أكتر من مرة.

create table if not exists public.activity_log (
  id          bigserial primary key,
  at          timestamptz not null default now(),
  user_id     uuid,
  user_name   text,
  area        text not null default 'hr',          -- hr / fac / docs / admin
  kind        text not null default 'change',      -- screen / change
  screen      text,
  action      text,
  tbl         text,
  record_id   text,
  subject     text,
  detail      text,
  changed     text
);
create index if not exists activity_log_at_idx on public.activity_log (at desc);
create index if not exists activity_log_user_idx on public.activity_log (user_id, at desc);
alter table public.activity_log enable row level security;

create or replace function public.act_vis(p_area text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.has_role('admin')
      or (p_area = 'hr'   and public.has_role('admin_hr'))
      or (p_area = 'fac'  and public.has_role('admin_fac'))
      or (p_area = 'docs' and public.has_role('admin_docs'));
$$;
grant execute on function public.act_vis(text) to authenticated;

drop policy if exists activity_log_sel on public.activity_log;
create policy activity_log_sel on public.activity_log for select to authenticated using (public.act_vis(area));
grant select on public.activity_log to authenticated;
revoke insert, update, delete on public.activity_log from authenticated, anon;
revoke select on public.activity_log from anon;

-- اسم المستخدم الحالي
create or replace function public.act_uname() returns text language sql stable security definer set search_path = public as $$
  select coalesce((select display_name from public.profiles where id = auth.uid()), 'مستخدم');
$$;

-- تسجيل دخول شاشة (مرة كل دقيقتين لنفس الشاشة)
create or replace function public.log_screen(p_screen text, p_area text default 'hr', p_table text default null, p_id text default null)
returns void language plpgsql security definer set search_path = public as $$
declare subj text;
begin
  if auth.uid() is null or p_screen is null then return; end if;
  if p_area not in ('hr', 'fac', 'docs', 'admin') then p_area := 'hr'; end if;
  if p_table = 'employees' and p_id ~ '^\d+$' then select full_name into subj from public.employees where id::text = p_id;
  elsif p_table = 'fac_people' and p_id ~ '^\d+$' then select name into subj from public.fac_people where id::text = p_id; end if;
  if exists (select 1 from public.activity_log where user_id = auth.uid() and kind = 'screen' and screen = p_screen
             and coalesce(record_id, '') = coalesce(p_id, '') and at > now() - interval '2 minutes') then return; end if;
  insert into public.activity_log (user_id, user_name, area, kind, screen, tbl, record_id, subject, action)
  values (auth.uid(), public.act_uname(), p_area, 'screen', left(p_screen, 120), p_table, p_id, subj, 'دخول');
end $$;
grant execute on function public.log_screen(text, text, text, text) to authenticated;
revoke execute on function public.log_screen(text, text, text, text) from public, anon;

-- تريجر عام: بيسجّل الإضافة والتعديل والحذف بالاسم (من غير ما يعتمد على سجل التدقيق القديم)
create or replace function public.act_trg() returns trigger language plpgsql security definer set search_path = public as $$
declare v jsonb; o jsonb; act text; subj text; det text; chg text; area text := tg_argv[0]; k text;
begin
  if auth.uid() is null then return coalesce(new, old); end if;      -- SQL Editor / استيراد من السيرفر: ما يتسجلش
  if tg_op = 'DELETE' then v := to_jsonb(old); o := null; else v := to_jsonb(new); o := case when tg_op = 'UPDATE' then to_jsonb(old) end; end if;
  if tg_op = 'INSERT' then act := 'إضافة';
  elsif tg_op = 'DELETE' then act := 'حذف نهائي';
  else
    if coalesce((o->>'archived')::boolean, false) = false and coalesce((v->>'archived')::boolean, false) = true then act := 'حذف (أرشفة)';
    elsif coalesce((o->>'archived')::boolean, false) = true and coalesce((v->>'archived')::boolean, false) = false then act := 'استرجاع';
    else act := 'تعديل'; end if;
    select string_agg(key, ',') into chg from jsonb_each(v) e(key, value)
     where key not in ('updated_at', 'updated_by', 'created_at', 'created_by', 'full_name_norm', 'stage_at', 'last_action_at') and e.value is distinct from (o -> key);
    if act = 'تعديل' and chg is null then return new; end if;     -- تحديث بدون تغيير فعلي
  end if;
  if tg_table_name = 'employees' then subj := v->>'full_name';
  elsif tg_table_name = 'fac_people' then subj := v->>'name';
  else
    subj := coalesce((select full_name from public.employees where id::text = v->>'employee_id'),
                     (select name from public.fac_people where id::text = v->>'person_id'),
                     v->>'full_name', v->>'name', v->>'title', v->>'subject');
  end if;
  det := nullif(concat_ws(' — ', v->>'leave_type', v->>'secondment_type', v->>'penalty_type', v->>'termination_type', v->>'post_type', v->>'category', v->>'kind',
                          case when v->>'to_level' is not null then 'إلى ' || (v->>'to_level') end, case when v->>'to_rank' is not null then 'إلى ' || (v->>'to_rank') end,
                          case when coalesce(v->>'decision_number', v->>'decision_no') is not null then 'قرار ' || coalesce(v->>'decision_number', v->>'decision_no') end), '');
  if tg_table_name = 'topics' then area := case when coalesce(v->>'category', '') like '%تدريس%' then 'fac' else 'hr' end; end if;
  insert into public.activity_log (user_id, user_name, area, kind, action, tbl, record_id, subject, detail, changed)
  values (auth.uid(), public.act_uname(), area, 'change', act, tg_table_name, v->>'id', left(subj, 160), left(det, 200), chg);
  return coalesce(new, old);
exception when others then
  return coalesce(new, old);                                          -- التسجيل ما يوقفش الشغل أبدًا
end $$;

-- ربط التريجر بالجداول الموجودة فقط
do $$
declare r record;
begin
  for r in select * from (values
    ('employees','hr'),('leaves','hr'),('secondments','hr'),('penalties','hr'),('promotions','hr'),('terminations','hr'),('incentives','hr'),
    ('posts','hr'),('post_terms','hr'),('leave_balance_forms','hr'),('salary_entries','hr'),('payroll_wages','hr'),('decisions','hr'),('requests','hr'),
    ('academic_posts','hr'),('topics','hr'),
    ('fac_people','fac'),('fac_leaves','fac'),('fac_vacancies','fac'),('fac_leave_balance','fac'),('fac_wages','fac'),('fac_penalties','fac'),
    ('fac_terminations','fac'),('fac_promotions','fac'),('fac_scans','fac'),('fac_requests','fac'),
    ('service_docs_log','docs'),
    ('profiles','admin')) as t(tbl, area)
  loop
    if to_regclass('public.' || r.tbl) is not null then
      execute format('drop trigger if exists zz_activity on public.%I', r.tbl);
      execute format('create trigger zz_activity after insert or update or delete on public.%I for each row execute function public.act_trg(%L)', r.tbl, r.area);
    end if;
  end loop;
end $$;
