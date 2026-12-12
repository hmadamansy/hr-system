-- ملف واحد فيه كل التحديثات (04 حتى 10). آمن لو اتشغل أكتر من مرة.
-- =====================================================================
-- 04: دور «اطلاع فقط» + الصادر والوارد وخط سير الموضوعات + موضوعات كل موظف
-- يتشغل مرة واحدة في Supabase → SQL Editor → Run
-- =====================================================================

-- 1) أدوار جديدة: اطلاع فقط، الصادر والوارد، وأدوار الشاشات الجاية (الإفادات وبيانات الحالة، القيادات، المناصب الأكاديمية)
do $$
declare c text;
begin
  for c in select conname from pg_constraint where conrelid = 'public.profiles'::regclass and contype = 'c'
           and pg_get_constraintdef(oid) like '%roles%' loop
    execute format('alter table public.profiles drop constraint %I', c);
  end loop;
end $$;
alter table public.profiles add constraint profiles_roles_check check (roles <@ array[
  'admin','leaves','terminations','penalties','promotions','secondments',
  'viewer','correspondence','service_docs','leadership','academic']::text[]);

-- يقرأ: صاحب الدور أو «اطلاع فقط»
create or replace function public.can_read(r text)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_role(r) or public.has_role('viewer');
$$;
grant execute on function public.can_read(text) to authenticated;

drop policy if exists leaves_select on public.leaves;
create policy leaves_select on public.leaves for select to authenticated using (public.can_read('leaves'));
drop policy if exists secondments_select on public.secondments;
create policy secondments_select on public.secondments for select to authenticated using (public.can_read('secondments'));
drop policy if exists penalties_select on public.penalties;
create policy penalties_select on public.penalties for select to authenticated using (public.can_read('penalties') or public.has_role('promotions'));
drop policy if exists terminations_select on public.terminations;
create policy terminations_select on public.terminations for select to authenticated using (public.can_read('terminations'));
drop policy if exists promotions_select on public.promotions;
create policy promotions_select on public.promotions for select to authenticated using (public.can_read('promotions'));
drop policy if exists decisions_select on public.decisions;
create policy decisions_select on public.decisions for select to authenticated using (public.can_read(category));
drop policy if exists decision_employees_select on public.decision_employees;
create policy decision_employees_select on public.decision_employees for select to authenticated
  using (exists (select 1 from public.decisions d where d.id = decision_id and public.can_read(d.category)));
drop policy if exists decisions_files_select on storage.objects;
create policy decisions_files_select on storage.objects for select to authenticated
  using (bucket_id = 'decisions' and public.can_read((storage.foldername(name))[1]));

-- قائمة الزملاء (الاسم والأدوار فقط) عشان الإحالة لموظف بعينه
create or replace function public.list_staff()
returns table (id uuid, display_name text, roles text[]) language sql stable security definer set search_path = public as $$
  select p.id, p.display_name, p.roles from public.profiles p
  where p.active and public.is_active_user() order by p.display_name;
$$;
grant execute on function public.list_staff() to authenticated;

-- 2) الموضوعات (وارد / صادر / متابعة)
create table if not exists public.topics (
  id              bigserial primary key,
  direction       text not null default 'وارد' check (direction in ('وارد','صادر','متابعة')),
  reg_no          text,                 -- رقم الوارد / الصادر
  reg_date        date not null default current_date,
  ext_no          text,                 -- رقم الجهة المرسلة
  ext_date        date,
  party           text,                 -- الجهة الوارد منها / المرسل إليها
  employee_id     bigint references public.employees(id),
  person_name     text,                 -- صاحب الشأن (من القاعدة أو كتابة حرة)
  person_nid      text,
  person_pos      text,
  person_unit     text,
  category        text not null default 'الموارد البشرية' check (category in ('أعضاء هيئة التدريس','الموارد البشرية')),
  kind            text,                 -- ترقيات، إجازات، ...
  subject         text not null,
  priority        text not null default 'عادي' check (priority in ('عادي','عاجل','عاجل جدًا')),
  notes           text,
  status          text not null default 'new' check (status in ('new','ref','pres','app','ret','rej','iss','done','rep')),
  current_target  text,                 -- آخر جهة/شخص عنده الموضوع
  assigned_to     uuid references public.profiles(id),  -- الموظف المختص (لو اتحال لموظف)
  assigned_at     timestamptz,
  last_action_at  timestamptz not null default now(),
  archived        boolean not null default false,
  created_at      timestamptz not null default now(),
  created_by      uuid default auth.uid(),
  updated_at      timestamptz not null default now(),
  updated_by      uuid default auth.uid()
);
create index if not exists topics_assigned_idx on public.topics (assigned_to, status);
create index if not exists topics_date_idx on public.topics (reg_date desc);
create index if not exists topics_emp_idx on public.topics (employee_id);

create table if not exists public.topic_actions (
  id           bigserial primary key,
  topic_id     bigint not null references public.topics(id),
  act          text not null check (act in ('refer','present','approve','ret','resub','reject','issue','done','reply','note')),
  target       text,                 -- الجهة / صاحب السلطة / اسم الموظف
  target_user  uuid references public.profiles(id),
  act_date     date not null default current_date,
  notes        text,
  by_user      uuid default auth.uid(),
  at           timestamptz not null default now()
);
create index if not exists topic_actions_topic_idx on public.topic_actions (topic_id, at);

create table if not exists public.topic_files (
  id         bigserial primary key,
  topic_id   bigint references public.topics(id),   -- فاضي = صورة كشف تسليم
  sheet_date date,
  sheet_cat  text,
  file_path  text not null,
  file_name  text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);
create index if not exists topic_files_topic_idx on public.topic_files (topic_id);
create index if not exists topic_files_sheet_idx on public.topic_files (sheet_date, sheet_cat);

-- كل إجراء يحدّث حالة الموضوع ومين عنده تلقائيًا
create or replace function public.tg_topic_action()
returns trigger language plpgsql security definer set search_path = public as $$
declare st text;
begin
  st := case new.act when 'refer' then 'ref' when 'present' then 'pres' when 'resub' then 'pres' when 'approve' then 'app'
        when 'ret' then 'ret' when 'reject' then 'rej' when 'issue' then 'iss' when 'done' then 'done' when 'reply' then 'rep' else null end;
  update public.topics t set
    status = coalesce(st, t.status),
    current_target = case when new.act in ('note','reply') then t.current_target else coalesce(new.target, t.current_target) end,
    assigned_to = case when new.act = 'refer' then new.target_user when new.act in ('done') then null else t.assigned_to end,
    assigned_at = case when new.act = 'refer' and new.target_user is not null then now() else t.assigned_at end,
    last_action_at = now(), updated_at = now()
  where t.id = new.topic_id;
  return new;
end $$;
drop trigger if exists topic_action_apply on public.topic_actions;
create trigger topic_action_apply after insert on public.topic_actions for each row execute function public.tg_topic_action();

do $$
declare t text;
begin
  foreach t in array array['topics','topic_actions','topic_files'] loop
    execute format('drop trigger if exists audit_%1$s on public.%1$I', t);
    execute format('create trigger audit_%1$s after insert or update or delete on public.%1$I for each row execute function public.tg_audit()', t);
  end loop;
end $$;
drop trigger if exists touch_topics on public.topics;
create trigger touch_topics before update on public.topics for each row execute function public.tg_touch();

-- 3) الصلاحيات
alter table public.topics enable row level security;
alter table public.topic_actions enable row level security;
alter table public.topic_files enable row level security;

-- يشوف الموضوع: موظف الصادر والوارد، الاطلاع فقط، الموظف المحال إليه الآن، أو أي حد اتحال له قبل كده
create or replace function public.can_see_topic(tid bigint)
returns boolean language sql stable security definer set search_path = public as $$
  select public.can_read('correspondence') or exists (
    select 1 from public.topics t where t.id = tid and public.is_active_user()
      and (t.assigned_to = auth.uid() or exists (select 1 from public.topic_actions a where a.topic_id = t.id and a.target_user = auth.uid())));
$$;
grant execute on function public.can_see_topic(bigint) to authenticated;

drop policy if exists topics_select on public.topics;
create policy topics_select on public.topics for select to authenticated using (public.can_see_topic(id));
drop policy if exists topics_insert on public.topics;
create policy topics_insert on public.topics for insert to authenticated with check (public.has_role('correspondence'));
drop policy if exists topics_update on public.topics;
create policy topics_update on public.topics for update to authenticated using (public.has_role('correspondence')) with check (public.has_role('correspondence'));

drop policy if exists topic_actions_select on public.topic_actions;
create policy topic_actions_select on public.topic_actions for select to authenticated using (public.can_see_topic(topic_id));
-- الموظف المحال إليه يقدر يسجل «رد / تم الإجراء» أو «تم الانتهاء» أو ملاحظة على موضوعه فقط
drop policy if exists topic_actions_insert on public.topic_actions;
create policy topic_actions_insert on public.topic_actions for insert to authenticated with check (
  by_user = auth.uid() and (public.has_role('correspondence') or (act in ('reply','done','note') and exists (
    select 1 from public.topics t where t.id = topic_id and t.assigned_to = auth.uid()))));

drop policy if exists topic_files_select on public.topic_files;
create policy topic_files_select on public.topic_files for select to authenticated
  using (case when topic_id is null then public.can_read('correspondence') else public.can_see_topic(topic_id) end);
drop policy if exists topic_files_insert on public.topic_files;
create policy topic_files_insert on public.topic_files for insert to authenticated with check (
  public.has_role('correspondence') or (topic_id is not null and exists (select 1 from public.topics t where t.id = topic_id and t.assigned_to = auth.uid())));

revoke all on public.topics, public.topic_actions, public.topic_files from anon;
grant select, insert, update on public.topics to authenticated;
grant select, insert on public.topic_actions, public.topic_files to authenticated;
grant usage, select on sequence public.topics_id_seq, public.topic_actions_id_seq, public.topic_files_id_seq to authenticated;

-- 4) مكان صور الموضوعات وكشوف التسليم الموقعة (خاص)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('topics', 'topics', false, 10485760, array['application/pdf','image/jpeg','image/png'])
on conflict (id) do nothing;
drop policy if exists topics_files_select on storage.objects;
create policy topics_files_select on storage.objects for select to authenticated using (bucket_id = 'topics' and (
  case when (storage.foldername(name))[1] = 'sheets' then public.can_read('correspondence')
       else public.can_see_topic(nullif(regexp_replace((storage.foldername(name))[1], '\D', '', 'g'), '')::bigint) end));
drop policy if exists topics_files_insert on storage.objects;
create policy topics_files_insert on storage.objects for insert to authenticated with check (bucket_id = 'topics' and (
  public.has_role('correspondence') or exists (select 1 from public.topics t
    where t.id::text = (storage.foldername(name))[1] and t.assigned_to = auth.uid())));

-- 5) عدد موضوعات كل موظف المتأخرة (للتنبيه في الرئيسية)
create or replace view public.v_my_topics with (security_invoker = on) as
  select t.*, (current_date - (t.assigned_at at time zone 'Africa/Cairo')::date) as days_with_me
  from public.topics t where t.assigned_to = auth.uid() and not t.archived and t.status not in ('done');
grant select on public.v_my_topics to authenticated;
revoke all on public.v_my_topics from anon;

-- =====================================================================
-- 05: وثائق الخدمة (الإفادات وبيانات الحالة) + إعدادات مشتركة
-- يتشغل مرة واحدة في Supabase → SQL Editor → Run
-- =====================================================================

-- موظف وثائق الخدمة يقرأ الإجازات والندب والجزاءات والترقيات وإنهاء الخدمة (عشان بيان الحالة) بدون تعديل
create or replace function public.can_read(r text)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_role(r) or public.has_role('viewer')
      or (public.has_role('service_docs') and r in ('leaves','secondments','penalties','promotions','terminations'));
$$;

-- إعدادات مشتركة لكل الأجهزة (الترويسة، التوقيعات، نصوص الإفادة...)
create table if not exists public.app_settings (
  key        text primary key,
  value      text,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
alter table public.app_settings enable row level security;
drop policy if exists app_settings_select on public.app_settings;
create policy app_settings_select on public.app_settings for select to authenticated using (public.is_active_user());
drop policy if exists app_settings_write on public.app_settings;
create policy app_settings_write on public.app_settings for insert to authenticated
  with check (public.has_role('admin') or (public.has_role('service_docs') and key like 'docs.%') or (key like 'role.%' and public.is_active_user()));
drop policy if exists app_settings_update on public.app_settings;
create policy app_settings_update on public.app_settings for update to authenticated
  using (public.has_role('admin') or (public.has_role('service_docs') and key like 'docs.%') or (key like 'role.%' and public.is_active_user()))
  with check (public.has_role('admin') or (public.has_role('service_docs') and key like 'docs.%') or (key like 'role.%' and public.is_active_user()));
revoke all on public.app_settings from anon;
grant select, insert, update on public.app_settings to authenticated;

-- سجل كل إفادة / بيان حالة اتطبع (لإعادة فتحه بنفس البيانات)
create table if not exists public.service_docs_log (
  id            bigserial primary key,
  employee_id   bigint references public.employees(id),
  doc_type      text not null,
  addressed_to  text,
  params        jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now(),
  created_by    uuid default auth.uid()
);
create index if not exists service_docs_log_emp_idx on public.service_docs_log (employee_id);
create index if not exists service_docs_log_at_idx on public.service_docs_log (created_at desc);
alter table public.service_docs_log enable row level security;
drop policy if exists service_docs_log_select on public.service_docs_log;
create policy service_docs_log_select on public.service_docs_log for select to authenticated using (public.can_read('service_docs'));
drop policy if exists service_docs_log_insert on public.service_docs_log;
create policy service_docs_log_insert on public.service_docs_log for insert to authenticated with check (public.has_role('service_docs'));
revoke all on public.service_docs_log from anon;
grant select, insert on public.service_docs_log to authenticated;
grant usage, select on sequence public.service_docs_log_id_seq to authenticated;

drop trigger if exists audit_app_settings on public.app_settings;
create trigger audit_app_settings after insert or update on public.app_settings for each row execute function public.tg_audit();

-- =====================================================================
-- 06: الوظائف القيادية والإشرافية (الإدارية) + نقل الـ 99 سجل الحاليين
-- يتشغل مرة واحدة في Supabase → SQL Editor → Run
-- =====================================================================
create table if not exists public.posts (
  id           bigserial primary key,
  cat          text not null check (cat in ('lead','sup')),   -- قيادية / إشرافية
  employee_id  bigint references public.employees(id),
  name         text not null,
  gender       text check (gender in ('ذكر','انثى')),
  title        text,          -- الوظيفة القيادية / الإشرافية
  place        text,          -- الجهة / المكان
  level        text,          -- المستوى الوظيفي
  mode         text,          -- طريقة الشغل: تعيين / تكليف / ...
  orig_job     text,          -- الوظيفة الأصلية
  auth_kind    text check (auth_kind in ('pm','min','uni','other')),
  auth_no      text,  auth_year text,       -- قرار التعيين (رئيس الوزراء / الوزير)
  uni_no       text,  uni_date date,        -- قرار الجامعة
  dec_date     date,          -- تاريخ التعيين / التكليف
  start_date   date,          -- تاريخ شغل الوظيفة (بداية المدة الحالية)
  end_date     date,          -- تاريخ انتهاء المدة
  years        int,
  birth_date   date,
  notes        text,
  archived     boolean not null default false,
  created_at   timestamptz not null default now(),
  created_by   uuid default auth.uid(),
  updated_at   timestamptz not null default now(),
  updated_by   uuid default auth.uid()
);
create index if not exists posts_cat_end_idx on public.posts (cat, end_date);
-- كل تجديد بيتسجل هنا بالمدة القديمة والجديدة
create table if not exists public.post_terms (
  id          bigserial primary key,
  post_id     bigint not null references public.posts(id),
  old_start   date, old_end date, new_start date, new_end date, years int,
  dec_no      text, dec_date date, notes text,
  at          timestamptz not null default now(),
  by_user     uuid default auth.uid()
);
create index if not exists post_terms_post_idx on public.post_terms (post_id);

do $$
declare t text;
begin
  foreach t in array array['posts','post_terms'] loop
    execute format('drop trigger if exists audit_%1$s on public.%1$I', t);
    execute format('create trigger audit_%1$s after insert or update or delete on public.%1$I for each row execute function public.tg_audit()', t);
  end loop;
end $$;
drop trigger if exists touch_posts on public.posts;
create trigger touch_posts before update on public.posts for each row execute function public.tg_touch();

alter table public.posts enable row level security;
alter table public.post_terms enable row level security;
drop policy if exists posts_select on public.posts;
create policy posts_select on public.posts for select to authenticated using (public.can_read('leadership'));
drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts for insert to authenticated with check (public.has_role('leadership'));
drop policy if exists posts_update on public.posts;
create policy posts_update on public.posts for update to authenticated using (public.has_role('leadership')) with check (public.has_role('leadership'));
drop policy if exists post_terms_select on public.post_terms;
create policy post_terms_select on public.post_terms for select to authenticated using (public.can_read('leadership'));
drop policy if exists post_terms_insert on public.post_terms;
create policy post_terms_insert on public.post_terms for insert to authenticated with check (public.has_role('leadership'));
revoke all on public.posts, public.post_terms from anon;
grant select, insert, update on public.posts to authenticated;
grant select, insert on public.post_terms to authenticated;
grant usage, select on sequence public.posts_id_seq, public.post_terms_id_seq to authenticated;

-- إعدادات القيادات (رئيس الجامعة، الوزير، أعضاء اللجنة...) يعدلها موظف القيادات
drop policy if exists app_settings_write on public.app_settings;
create policy app_settings_write on public.app_settings for insert to authenticated
  with check (public.has_role('admin') or (public.has_role('service_docs') and key like 'docs.%')
    or (public.has_role('leadership') and key like 'lead.%') or (key like 'role.%' and public.is_active_user()));
drop policy if exists app_settings_update on public.app_settings;
create policy app_settings_update on public.app_settings for update to authenticated
  using (public.has_role('admin') or (public.has_role('service_docs') and key like 'docs.%')
    or (public.has_role('leadership') and key like 'lead.%') or (key like 'role.%' and public.is_active_user()))
  with check (public.has_role('admin') or (public.has_role('service_docs') and key like 'docs.%')
    or (public.has_role('leadership') and key like 'lead.%') or (key like 'role.%' and public.is_active_user()));

-- نقل السجلات الحالية من منظومة القيادات القديمة (مرة واحدة فقط) وربطها بالموظف لو الاسم مطابق
do $$
begin
  if exists (select 1 from public.posts) then
    raise notice 'السجلات موجودة بالفعل — مفيش نقل';
    return;
  end if;
  insert into public.posts (cat, name, gender, title, place, level, mode, orig_job, dec_date, start_date, end_date, birth_date, years)
  values
    ('lead','اشرف امام حافظ امام','ذكر','مدير عام الاداره العامه للمكتبات','الاداره العامه للمكتبات','مدير عام','تعيين',null,'2023-05-01'::date,'2025-12-30'::date,'2026-12-29'::date,'1972-03-25'::date,1),
    ('lead','صفاء محمود محمد احمد','انثى','مدير عام الاداره العامه للعلاقات الثقافيه','الاداره العامه للعلاقات الثقافيه','مدير عام','تعيين',null,'2020-07-01'::date,'2026-05-11'::date,'2027-05-10'::date,'1980-04-01'::date,1),
    ('lead','محمد ابو العلا مؤنس محمد بيومى','ذكر','مدير عام الادارة العامة للشئون الهندسية','الادارة العامة للشئون الهندسية','مدير عام','تعيين',null,null::date,'2026-03-04'::date,'2027-03-03'::date,'1984-05-16'::date,1),
    ('lead','عبد الصمد جوده عبد الصمد غراب','ذكر','مدير عام الادارة العامة للشئون الادارية','الادارة العامة للشئون الادارية','مدير عام','تعيين',null,null::date,'2025-12-30'::date,'2026-12-29'::date,'1967-09-03'::date,1),
    ('lead','رانيا عبد الوهاب رضا عبد الوهاب','انثى','مدير عام الادارة العامة لادارة وتنمية المواهب','الادارة العامة لادارة وتنمية المواهب','مدير عام','تعيين',null,'2023-07-06'::date,'2025-12-30'::date,'2026-12-29'::date,'1983-10-01'::date,1),
    ('lead','محمد مصطفى سيد منسى','ذكر','مدير عام الادارة العامة لعمليات الموارد البشرية','الادارة العامة لعمليات الموارد البشرية','مدير عام','تعيين',null,'2023-07-05'::date,'2025-12-30'::date,'2026-12-29'::date,'1985-10-11'::date,1),
    ('lead','هدى عبد الهادى عبد الرحمن عبد الهادى','انثى','مدير عام الادارة العامة للمراجعة الداخلية والحوكمة','الادارة العامة للمراجعة الداخلية والحوكمة','مدير عام','تعيين',null,'2024-01-28'::date,'2025-12-30'::date,'2026-12-29'::date,'1971-10-21'::date,1),
    ('lead','منى محمد محمد على القاضى','انثى','مدير عام الادارة العامة لشئن التعليم والطلاب','الادارة العامة لشئن التعليم والطلاب','مدير عام','تعيين',null,'2023-11-27'::date,'2025-12-30'::date,'2026-12-29'::date,'1968-11-06'::date,1),
    ('lead','عفاف على محمد على','انثى','مدير عام الاداره العامه للدراسات العليا والبحوث','الاداره العامه للدراسات العليا والبحوث','مدير عام','تعيين',null,'2022-11-15'::date,'2026-02-09'::date,'2027-02-08'::date,'1980-11-24'::date,1),
    ('lead','حسام علي حجاج يوسف','ذكر','مدير عام الاداره العامه للاحتياجات','الاداره العامه للاحتياجات','مدير عام','تعيين',null,'2026-01-05'::date,'2026-02-09'::date,'2027-02-08'::date,'1973-11-19'::date,1),
    ('lead','وفاء محمد السيد على','انثى','مدير عام الاداره العامه للحسابات والموازنه','الاداره العامه للحسابات والموازنه','مدير عام','قائم بعمل','استشاري ادارة عامة','2026-03-16'::date,'2020-03-17'::date,'2026-03-16'::date,'1972-12-09'::date,null),
    ('lead','محمود سعد عبد العاطى على','ذكر','مدير عام الادارة العامة للتخطيط الاستراتيجي','الادارة العامة للتخطيط الاستراتيجي','مدير عام','قائم بعمل','اخصائي شئون ادارية اول ( ب )','2024-08-26'::date,'2024-08-26'::date,'2025-08-25'::date,'1985-12-20'::date,1),
    ('lead','مصطفى ابو رواش السيد حسن','ذكر','مدير عام الاداره العامه للعلاقات العامة والاعلام','الاداره العامه للعلاقات العامة والاعلام','مدير عام','قائم بعمل','كبير أخصائيين إعلام بدرجة مدير عام','2023-01-22'::date,'2023-01-22'::date,'2024-01-21'::date,'1967-03-27'::date,1),
    ('lead','ايمن محمد ابو صالح منصور','ذكر','مدير عام الادارة العامة للتطوير المؤسسي','الادارة العامة للتطوير المؤسسي','مدير عام','قائم بعمل','أخصائى شئون إدارية أول (أ)','2023-07-06'::date,'2023-07-06'::date,'2024-07-05'::date,'1971-04-10'::date,1),
    ('lead','نجلاء احمد محمد احمد','انثى','مدير عام الاداره العامه للادارة القانونيه','الاداره العامه للادارة القانونيه','مدير عام','قائم بعمل','مدير إدارة التحقيقات والتأديب - اول','2025-09-17'::date,'2025-09-17'::date,'2026-10-01'::date,'1971-06-04'::date,null),
    ('lead','نشوه على مصطفى محمد حسن','انثى','مدير عام الادارة العامة لرعاية الطلاب','الادارة العامة لرعاية الطلاب','مدير عام','قائم بعمل','اخصائي نشاط فني اول ( أ )','2025-04-16'::date,'2025-04-16'::date,'2026-04-15'::date,'1976-07-21'::date,1),
    ('lead','عبير محمد محمد مصطفى درويش','انثى','مدير عام الاداره العامه للشئون الطبيه','الاداره العامه للشئون الطبيه','مدير عام','قائم بعمل','كبير اخصائين طب بشري','2026-06-15'::date,'2026-06-15'::date,'2027-06-14'::date,'1972-07-10'::date,1),
    ('lead','كريم سيد محمد محمود','ذكر','مدير عام الادارة العامة للمدن الجامعية','الادارة العامة للمدن الجامعية','مدير عام','قائم بعمل','اخصائي شئون مالية اول ( أ )','2025-08-26'::date,'2025-08-26'::date,'2027-08-25'::date,'1980-09-09'::date,null),
    ('lead','مرسا عيسى بخيت بشاى','انثى','مدير عام الاداره العامه لاستحقاقات والمزايا','الاداره العامه لاستحقاقات والمزايا','مدير عام','قائم بعمل','اخصائي شئون ادارية ثالث ( أ )','2025-08-20'::date,'2025-08-20'::date,'2026-08-19'::date,'1987-01-02'::date,1),
    ('lead','رشا حسيب امين صالح','ذكر','مدير عام الاداره العامه للصناديق الخاصه والوحدات ذات الطابع الخاص','الاداره العامه للصناديق الخاصه والوحدات ذات الطابع الخاص','مدير عام','قائم بعمل','أخصائى شئون مالية أول (أ)','2026-09-24'::date,'2026-09-24'::date,'2027-09-23'::date,null::date,1),
    ('lead','محمد حنفى صالح','ذكر','مدير عام الادارة العامة للامن الجامعي','الادارة العامة للامن الجامعي','مدير عام','استعانة','عميد فني بالمعاش','2024-01-01'::date,'2024-01-01'::date,'2024-12-31'::date,null::date,1),
    ('sup','عمرو عبد المنعم علي حسين','ذكر','مدير ادارة المكتب الفنى لرئيس الجامعة','المكتب الفنى لرئيس الجامعة',null,null,null,null::date,null::date,null::date,'1979-01-09'::date,1),
    ('sup','امنة محمد الطاهراحمد','انثى','مدير ادارة التفتيش على الاغذية','ادارة التفتيش على الاغذية',null,null,null,null::date,null::date,null::date,'1975-04-01'::date,1),
    ('sup','اسماء مصطفى ذكي محمد','انثى','مدير ادارة خدمة المواطنين','الاداره العامه لمكتب أ.د رئيس الجامعه',null,null,null,null::date,null::date,null::date,'1983-01-23'::date,1),
    ('sup','محمد محمد مصطفي عبد العال','ذكر','مدير ادارة السكرتارية','الاداره العامه لمكتب أ.د رئيس الجامعه',null,null,null,null::date,null::date,null::date,'1990-09-22'::date,1),
    ('sup','محمد نبيل محمد عناني','ذكر','مدير ادارة العلاقات العامة','الإدارة العامة للعلاقات العامة',null,null,null,null::date,null::date,null::date,'1976-08-13'::date,1),
    ('sup','شيماء عبد الرحمن ابراهيم عبد الرحمن','انثى','مدير ادارة الاعلام','الإدارة العامة للعلاقات العامة',null,null,null,null::date,null::date,null::date,'1986-09-06'::date,1),
    ('sup','شريف اسماعيل اسماعيل','ذكر','مدير ادارة الفتاوى','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1971-03-18'::date,1),
    ('sup','علي عبد العاطي محمد محمد','ذكر','مدير ادارة القضايا','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1972-01-17'::date,1),
    ('sup','نجلاء احمد محمد احمد','انثى','مدير ادارة التاديب','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1971-06-04'::date,1),
    ('sup','محمد سيد حافظ محمد','ذكر','مدير ادارة التاديب','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1971-07-11'::date,1),
    ('sup','هاني كمال احمد شحاته','ذكر','مدير ادارة التنفيذ والحجز الادارى','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1967-01-02'::date,1),
    ('sup','حسين فتحي حسن سليمان','ذكر','مدير ادارة التنفيذ','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1969-03-07'::date,1),
    ('sup','احمد محمد حلمي سليمان','ذكر','مدير ادارة الشكاوى والتظلمات','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1970-11-15'::date,1),
    ('sup','ايمن سيد خليل دسوقي','ذكر','مدير ادارة العقود','الإدارة العامة للإدارة القانونية',null,null,null,null::date,null::date,null::date,'1968-06-22'::date,1),
    ('sup','عمرو صالح مختار محمد','ذكر','مدير ادارة الحوكمة','الإدارة العامة للمراجعه الداخليه والحوكمه',null,null,null,null::date,null::date,null::date,'1968-11-03'::date,1),
    ('sup','شيرين محمد محمد فؤاد قاسم','انثى','مدير ادارة المراجعة الداخلية','الإدارة العامة للمراجعه الداخليه والحوكمه',null,null,null,null::date,null::date,null::date,'1976-07-19'::date,1),
    ('sup','خليفة محمد خليفة خليفه','ذكر','مدير ادارة مكتب امين الجامعة','مكتب امين الجامعة',null,null,null,null::date,null::date,null::date,'1976-10-13'::date,1),
    ('sup','محمد محمود الدسوقي عيد','ذكر','مدير إدارة شئون مجلس الجامعة','إدارة شئون مجلس الجامعة',null,null,null,null::date,null::date,null::date,'1967-03-17'::date,1),
    ('sup','محمد سعد محمد صادق','ذكر','مدير ادارة الرقابة على المخزون السلعى','ادارة الرقابة على المخزون السلعى',null,null,null,null::date,null::date,null::date,'1978-01-30'::date,1),
    ('sup','ايناس جاد رمضان على','انثى','مديرادارة الصناديق الخاصة','الادارة العامة للصناديق الخاصة والوحدات ذات الطابع الخاص',null,null,null,null::date,null::date,null::date,'1978-04-17'::date,1),
    ('sup','ماري سليمان نصحي سليمان','انثى','مدير ادارة الواحدات ذات الطابع الخاص','الادارة العامة للصناديق الخاصة والوحدات ذات الطابع الخاص',null,null,null,null::date,null::date,null::date,'1981-02-01'::date,1),
    ('sup','رشا حسيب أمين صالح','انثى','مدير ادارة الحسابات','الادارة العامة للحسابات والموازنة',null,null,null,null::date,null::date,null::date,'1980-08-03'::date,1),
    ('sup','حنان مسمح عبد المنعم عبده','انثى','مدير ادارة الموازنة','الادارة العامة للحسابات والموازنة',null,null,null,null::date,null::date,null::date,'1978-09-15'::date,1),
    ('sup','محمد صابر عبد العزيز امام','ذكر','مدير ادارة الخزينة','الادارة العامة للحسابات والموازنة',null,null,null,null::date,null::date,null::date,'1971-04-14'::date,1),
    ('sup','مروة سعيد حنفي احمد','انثى','مدير ادارة صيانة المبانى والمرافق','الادارة العامة للشئون الهندسية',null,null,null,null::date,null::date,null::date,'1973-07-01'::date,1),
    ('sup','عبد المنعم رياض محمد','ذكر','مدير ادارة صيانة السيارات','الادارة العامة للشئون الهندسية',null,null,null,null::date,null::date,null::date,'1971-08-14'::date,1),
    ('sup','ايمان محمد فخر الدين محمود','انثى','مديرادارة المشروعات والتجهيزات','الادارة العامة للشئون الهندسية',null,null,null,null::date,null::date,null::date,'1977-03-08'::date,1),
    ('sup','حسن سعيد عبد المنعم عبده','ذكر','مدير ادارة الحدائق والتشجير','الادارة العامة للشئون الهندسية',null,null,null,null::date,null::date,null::date,'1969-02-01'::date,1),
    ('sup','رانيا نبيل صالح عز الدين','انثى','مدير ادارة صيانة الاجهزة والمعدات','الادارة العامة للشئون الهندسية',null,null,null,null::date,null::date,null::date,'1978-03-14'::date,1),
    ('sup','علاء الدين فاروق محمد حلمى','ذكر','مدير ادارة التعاقدات','الادارة العامة للاحتياجات',null,null,null,null::date,null::date,null::date,'1971-06-02'::date,1),
    ('sup','مدحت صديق احمد احمد','ذكر','مدير ادارة المخازن والعهد','الادارة العامة للاحتياجات',null,null,null,null::date,null::date,null::date,'1975-08-16'::date,1),
    ('sup','طلعت احمد منسي حسين','ذكر','مدير ادارة الخدمات الادارية','الادارة العامة للشئون الادارية',null,null,null,null::date,null::date,null::date,'1973-12-15'::date,1),
    ('sup','مصطفي عبد الفتاح عبد القوي زيقي','ذكر','مدير ادارة السكرتارية والمحفوظات','الادارة العامة للشئون الادارية',null,null,null,null::date,null::date,null::date,'1977-10-02'::date,1),
    ('sup','نوره صلاح ابراهيم الجبوري','انثى','مدير ادارة شئون المقر','الادارة العامة للشئون الادارية',null,null,null,null::date,null::date,null::date,'1984-08-02'::date,1),
    ('sup','شريفه فؤاد محمد عبدالرحمن','انثى','مدير ادارة الشئون الوظيفية ( كادر عام)','الاداره العامه لعمليات الموارد البشريه',null,null,null,null::date,null::date,null::date,'1980-05-06'::date,1),
    ('sup','نرمين طارق محمود مصطفي','انثى','مدير ادارة وثائق الخدمة كادر عام / كادر خاص','الاداره العامه لعمليات الموارد البشريه',null,null,null,null::date,null::date,null::date,'1991-08-06'::date,1),
    ('sup','ايهاب حامد صالح الجيزاوي','ذكر','مدير ادارة الشئون الوظيفية ( كادر خاص )','الاداره العامه لعمليات الموارد البشريه',null,null,null,null::date,null::date,null::date,'1980-08-15'::date,1),
    ('sup','ليلي سعيد محمود بركه','انثى','مدير ادارة الاستحقاقات والتأمين والمعاشات','الاداره العامه للاستحقاقات والمزايا',null,null,null,null::date,null::date,null::date,'1985-09-18'::date,1),
    ('sup','محمود خلف محمد عبد العال','ذكر','مدير ادارة المزايا','الاداره العامه للاستحقاقات والمزايا',null,null,null,null::date,null::date,null::date,'1983-09-03'::date,1),
    ('sup','الشيماء يوسف محمود ابراهيم','انثى','مدير ادارة تخطيط الموارد البشرية','الاداره العامه لاداره وتنميه المواهب',null,null,null,null::date,null::date,null::date,'1984-07-31'::date,1),
    ('sup','مدحت محمد محمد جابر','ذكر','مدير ادارة التدريب والتنمية','الاداره العامه لاداره وتنميه المواهب',null,null,null,null::date,null::date,null::date,'1979-05-01'::date,1),
    ('sup','شيماء كمال ابراهيم راضي','انثى','مدير ادارة التطوير وتنظيم طرق العمل','الاداره العامه للتطوير المؤسسي',null,null,null,null::date,null::date,null::date,'1978-12-25'::date,1),
    ('sup','رشا فتوح عبدالله فتوحه','انثى','مدير ادارة ترتيب الوظائف','الاداره العامه للتطوير المؤسسي',null,null,null,null::date,null::date,null::date,'1983-10-29'::date,1),
    ('sup','محمد علاء الدين يحي','ذكر','مدير ادارة شئون الدراسة','الادارة العامة لشئون التعليم والطلاب',null,null,null,null::date,null::date,null::date,'1986-09-27'::date,1),
    ('sup','ايمان احمد فؤاد الشافعي','انثى','مدير ادارة شئون التسجيل والامتحانات','الادارة العامة لشئون التعليم والطلاب',null,null,null,null::date,null::date,null::date,'1969-06-08'::date,1),
    ('sup','امينة سليمان محمد مصطفي','انثى','مدير ادارة شئون الخريجين والشهادات','الادارة العامة لشئون التعليم والطلاب',null,null,null,null::date,null::date,null::date,'1979-09-05'::date,1),
    ('sup','عمرو ابراهيم سيد احمد','ذكر','مدير ادارة شئون الوافدين','الادارة العامة لشئون التعليم والطلاب',null,null,null,null::date,null::date,null::date,'1979-06-03'::date,1),
    ('sup','شيرين احمد ابراهيم احمد شلبى','انثى','مدير ادارة تدريب الطلاب','الادارة العامة لشئون التعليم والطلاب',null,null,null,null::date,null::date,null::date,'1983-02-03'::date,1),
    ('sup','مصطفى محمود حسانين اسماعيل','ذكر','مدير ادارة المدن الجامعية (طلبة)','الادارة العامة للمدن الجامعية',null,null,null,null::date,null::date,null::date,'1968-10-02'::date,1),
    ('sup','مرفت انعم محمود خليل','انثى','مدير ادارة المدن الجامعية (طالبات)','الادارة العامة للمدن الجامعية',null,null,null,null::date,null::date,null::date,'1968-05-04'::date,1),
    ('sup','غاده عبد الحليم حسن محمد','انثى','مدير ادارة التغذية','الادارة العامة للمدن الجامعية',null,null,null,null::date,null::date,null::date,'1970-10-24'::date,1),
    ('sup','محمد علي معتوق ماريه','ذكر','مدير ادارة المطعم المركزى','الادارة العامة للمدن الجامعية',null,null,null,null::date,null::date,null::date,'1967-12-17'::date,1),
    ('sup','خالد نادي عباس','ذكر','مدير ادارة الشئون المالية والادارية','الادارة العامة للمدن الجامعية',null,null,null,null::date,null::date,null::date,'1967-10-27'::date,1),
    ('sup','احمد يحيى عبد الفتاح يوسف','ذكر','مدير ادارة النشاط الثقافى والفنى','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1980-08-30'::date,1),
    ('sup','سحر احمد محمد نصر الدين','انثى','مدير ادارة النشاط الاجتماعى','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1971-11-09'::date,1),
    ('sup','عمرو جلال يوسف غانم','ذكر','مدير ادارة النشاط الرياضى والرحلات','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1982-01-23'::date,1),
    ('sup','اميره محمد نبيل حسين','انثى','مدير ادارة الاسر الطلابية والاتحادات','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1980-03-03'::date,1),
    ('sup','مدحت عبد الفتاح محمود علام','ذكر','مدير ادارة النشاط العلمى والتكنولوجى','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1981-05-20'::date,1),
    ('sup','هند ابو عزيزة محمد','انثى','مدير ادارة التكافل الاجتماعى','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1981-09-05'::date,1),
    ('sup','محمد ابراهيم على على الروبي','ذكر','مدير ادارة الجواله والخدمه العامه والمعسكرات','الادارة العامة لرعاية الطلاب',null,null,null,null::date,null::date,null::date,'1982-06-25'::date,1),
    ('sup','سحرعزت محمد زغاوه','انثى','مدير ادارة التموين الطبى','الادارة العامة للشئون الطبية',null,null,null,null::date,null::date,null::date,'1968-06-09'::date,1),
    ('sup','موفق محمد باهر عمر','ذكر','مدير ادارة طب الاسنان','الادارة العامة للشئون الطبية',null,null,null,null::date,null::date,null::date,'1972-10-29'::date,1),
    ('sup','محمد احمد حسن ابراهيم','ذكر','مدير ادارة الشئون الوقائية','الادارة العامة للشئون الطبية',null,null,null,null::date,null::date,null::date,'1978-05-05'::date,1),
    ('sup','عزة عنتر احمد عنتر','انثى','مدير ادارة التمريض','الادارة العامة للشئون الطبية',null,null,null,null::date,null::date,null::date,'1973-12-07'::date,1),
    ('sup','عبير محمد محمد مصطفى','انثى','مدير ادارة الشئون العلاجية','الادارة العامة للشئون الطبية',null,null,null,null::date,null::date,null::date,'1972-07-10'::date,1),
    ('sup','فريد مصطفى محمد عناني','ذكر','مدير إدارة مكتب النائب لشئون الدراسات العليا والبحوث','مكتب النائب لشئون الدراسات العليا والبحوث',null,null,null,null::date,null::date,null::date,'1967-09-01'::date,1),
    ('sup','نعيمة شريف محمد السيد','انثى','مدير ادارة القيد والتسجيل','الادارة العامة للدراسات العليا والبحوث',null,null,null,null::date,null::date,null::date,'1979-09-03'::date,1),
    ('sup','داليا سيد احمد سليمان','انثى','مدير ادارة شئون الدراسات العليا','الادارة العامة للدراسات العليا والبحوث',null,null,null,null::date,null::date,null::date,'1972-05-06'::date,1),
    ('sup','شيماء عباس عبد العزيز احمد','انثى','مدير ادارة الامتحانات','الادارة العامة للدراسات العليا والبحوث',null,null,null,null::date,null::date,null::date,'1981-09-13'::date,1),
    ('sup','لمياء عمرمحمد سعيد','انثى','مدير ادارة البحوث العلمية','الادارة العامة للدراسات العليا والبحوث',null,null,null,null::date,null::date,null::date,'1978-05-01'::date,1),
    ('sup','اميرة نبيل عبد المنعم عبد العال','انثى','مدير ادارة التبادل الثقافى والاتفاقات','الادارة العامة للعلاقات الثقافية',null,null,null,null::date,null::date,null::date,'1981-09-17'::date,1),
    ('sup','شيماء مصطفي علي محمد','انثى','مدير ادارة المؤتمرات والندوات والمهمات','الادارة العامة للعلاقات الثقافية',null,null,null,null::date,null::date,null::date,'1980-11-30'::date,1),
    ('sup','مها محمد عبد الغفار بكار','انثى','مدير ادارة البعثات والاجازات والمنح','الادارة العامة للعلاقات الثقافية',null,null,null,null::date,null::date,null::date,'1982-08-02'::date,1),
    ('sup','عبيرمحمد فتح الله الدسوقي','انثى','مدير ادارة المكتبة المركزية','الادارة العامة للمكتبات',null,null,null,null::date,null::date,null::date,'1968-06-28'::date,1),
    ('sup','اشرف رشدي عبد الرحمن ابراهيم','ذكر','مدير ادارة شئون مكتبات الكليات','الادارة العامة للمكتبات',null,null,null,null::date,null::date,null::date,'1967-08-16'::date,1),
    ('sup','نجلاء فكري قناوي يوسف','انثى','مدير اداره التزويد','الادارة العامة للمكتبات',null,null,null,null::date,null::date,null::date,'1971-01-11'::date,1),
    ('sup','احمد سطوحي عبد الفضيل عبد العزيز','ذكر','مدير ادارة شئون مجلس خدمة المجتمع وتنمية البيئة','ادارة شئون مجلس خدمة المجتمع وتنمية البيئة',null,null,null,null::date,null::date,null::date,'1984-08-18'::date,1),
    ('sup','سماح عبد المنعم محمد درويش','انثى','مدير ادارة ضمان الجوده وتقيم الاداء','ادارة ضمان الجوده',null,null,null,null::date,null::date,null::date,'1981-04-11'::date,1);
  update public.posts p set employee_id = m.id
  from (select p2.id pid, min(e.id) id, count(*) n from public.posts p2
        join public.employees e on public.normalize_ar(e.full_name) = public.normalize_ar(p2.name)
        group by p2.id) m
  where p.id = m.pid and m.n = 1;
end $$;



-- =====================================================================
-- 07: المناصب الأكاديمية + الأجور (صحيفة تدرج المرتب) + استمارة 5 (الموازنة) + القرارات الممسوحة
-- =====================================================================
-- المناصب القيادية الأكاديمية (عمداء، وكلاء، رؤساء أقسام...)
create table if not exists public.academic_posts (
  id bigserial primary key,
  post_type text not null,          -- عميد كلية / وكيل كلية / رئيس قسم / ...
  faculty text, department text, name text not null, rank text,   -- أ.د / أ.م.د / د
  mode text,                        -- تعيين / قائم بعمل / تكليف
  start_date date, years int, end_date date, decision_no text, decision_date date, notes text,
  archived boolean not null default false,
  created_at timestamptz not null default now(), created_by uuid default auth.uid(),
  updated_at timestamptz not null default now(), updated_by uuid default auth.uid());
-- صحيفة تدرج المرتب (نفس جدول السيستم القديم)
create table if not exists public.salary_entries (
  id bigserial primary key,
  employee_id bigint not null references public.employees(id),
  eff_date date not null, kind text, mode text, value numeric(12,2), level_label text, supplement numeric(12,2), note text, batch text,
  created_at timestamptz not null default now(), created_by uuid default auth.uid());
create index if not exists salary_emp_idx on public.salary_entries (employee_id, eff_date);
-- استمارة 5: صفوف الاستمارة (المسمى × المستوى والممول) من ملف الاستمارة الأصلي
create table if not exists public.budget_rows (
  id bigserial primary key, sheet text not null, row_no int, grp text, sub text, title text, level text, tkey text, lkey text, funded int not null default 0, note text);
create table if not exists public.budget_pool (lkey text primary key, base int not null default 0);

do $$
declare t text;
begin
  foreach t in array array['academic_posts','salary_entries','budget_rows'] loop
    execute format('drop trigger if exists audit_%1$s on public.%1$I', t);
    execute format('create trigger audit_%1$s after insert or update or delete on public.%1$I for each row execute function public.tg_audit()', t);
  end loop;
end $$;

alter table public.academic_posts enable row level security;
alter table public.salary_entries enable row level security;
alter table public.budget_rows enable row level security;
alter table public.budget_pool enable row level security;
drop policy if exists acad_select on public.academic_posts;
create policy acad_select on public.academic_posts for select to authenticated using (public.can_read('academic'));
drop policy if exists acad_insert on public.academic_posts;
create policy acad_insert on public.academic_posts for insert to authenticated with check (public.has_role('academic'));
drop policy if exists acad_update on public.academic_posts;
create policy acad_update on public.academic_posts for update to authenticated using (public.has_role('academic')) with check (public.has_role('academic'));
-- الأجور والموازنة: مدير النظام يكتب، واطلاع فقط يقرأ
drop policy if exists sal_select on public.salary_entries;
create policy sal_select on public.salary_entries for select to authenticated using (public.can_read('admin'));
drop policy if exists sal_insert on public.salary_entries;
create policy sal_insert on public.salary_entries for insert to authenticated with check (public.has_role('admin'));
drop policy if exists bud_select on public.budget_rows;
create policy bud_select on public.budget_rows for select to authenticated using (public.can_read('admin'));
drop policy if exists bud_write on public.budget_rows;
create policy bud_write on public.budget_rows for update to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));
drop policy if exists pool_select on public.budget_pool;
create policy pool_select on public.budget_pool for select to authenticated using (public.can_read('admin'));
revoke all on public.academic_posts, public.salary_entries, public.budget_rows, public.budget_pool from anon;
grant select, insert, update on public.academic_posts to authenticated;
grant select, insert on public.salary_entries to authenticated;
grant select, update on public.budget_rows to authenticated;
grant select on public.budget_pool to authenticated;
grant usage, select on sequence public.academic_posts_id_seq, public.salary_entries_id_seq to authenticated;

-- القرارات الممسوحة: فئات إضافية
alter table public.decisions drop constraint if exists decisions_category_check;
alter table public.decisions add constraint decisions_category_check check (category in
  ('leaves','secondments','penalties','terminations','promotions','admin','leadership','academic','correspondence','service_docs'));

do $$
begin
  if not exists (select 1 from public.budget_rows) then
    insert into public.budget_rows (sheet,row_no,grp,sub,title,level,tkey,lkey,funded) values
  ('rep',6,'التخصصية','العلوم','كبير اخصائيين معامل','مدير عام','كبير اخصاييين معامل','',2),
  ('rep',8,'التخصصية','العلوم','اخصائى معامل اول ( أ )','الأول (أ)','اخصايي معامل','1|ا',7),
  ('rep',10,'التخصصية','العلوم','اخصائى معامل ثان ( أ )','الثاني (أ)','اخصايي معامل','2|ا',1),
  ('rep',12,'التخصصية','العلوم','اخصائى معامل ثان ( ب )','الثاني (ب)','اخصايي معامل','2|ب',3),
  ('rep',14,'التخصصية','العلوم','اخصائى معامل ثالث ( أ )','الثالث (أ)','اخصايي معامل','3|ا',7),
  ('rep',16,'التخصصية','العلوم','اخصائى معامل ثالث ( ج )','الثالث (ج)','اخصايي معامل','3|ج',2),
  ('rep',19,'التخصصية','الهندسة','كبير مهندسين','مدير عام','كبير مهندسين','',8),
  ('rep',21,'التخصصية','الهندسة','مهندس اول ( أ )','الأول (أ)','مهندس','1|ا',25),
  ('rep',23,'التخصصية','الهندسة','مهندس اول ( ب )','الأول (ب)','مهندس','1|ب',1),
  ('rep',25,'التخصصية','الهندسة','مهندس ثان ( أ )','الثاني (أ)','مهندس','2|ا',2),
  ('rep',27,'التخصصية','الهندسة','مهندس ثان ( ب )','الثاني (ب)','مهندس','2|ب',2),
  ('rep',29,'التخصصية','الهندسة','مهندس ثالث ( ب )','الثالث (ب)','مهندس','3|ب',1),
  ('rep',32,'التخصصية','الزراعة','كبير مهندسين زراعيين','مدير عام','كبير مهندسين زراعيين','',1),
  ('rep',34,'التخصصية','الزراعة','مهندس زراعى اول ( أ )','الأول (أ)','مهندس زراعي','1|ا',14),
  ('rep',36,'التخصصية','الزراعة','مهندس زراعى اول ( ب )','الأول (ب)','مهندس زراعي','1|ب',3),
  ('rep',38,'التخصصية','الزراعة','مهندس زراعى ثان ( أ )','الثاني (أ)','مهندس زراعي','2|ا',0),
  ('rep',40,'التخصصية','الزراعة','مهندس زراعى ثان ( ب )','الثاني (ب)','مهندس زراعي','2|ب',1),
  ('rep',42,'التخصصية','الزراعة','مهندس زراعى ثالث ( أ )','الثالث (أ)','مهندس زراعي','3|ا',0),
  ('rep',45,'التخصصية','التغذية والتدبير المنزلي','كبير اخصائيين تغذية','مدير عام','كبير اخصاييين تغذيه','',9),
  ('rep',47,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية اول ( أ )','الأول (أ)','اخصايي تغذيه','1|ا',30),
  ('rep',49,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية اول ( ب )','الأول (ب)','اخصايي تغذيه','1|ب',0),
  ('rep',51,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية ثان ( أ )','الثاني (أ)','اخصايي تغذيه','2|ا',0),
  ('rep',53,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية ثان ( ب )','الثاني (ب)','اخصايي تغذيه','2|ب',3),
  ('rep',55,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية ثالث ( أ )','الثالث (أ)','اخصايي تغذيه','3|ا',7),
  ('rep',57,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية ثالث ( ب )','الثالث (ب)','اخصايي تغذيه','3|ب',2),
  ('rep',59,'التخصصية','التغذية والتدبير المنزلي','اخصائى تغذية ثالث ( ج )','الثالث (ج)','اخصايي تغذيه','3|ج',2),
  ('rep',62,'التخصصية','التنمية الادارية','كبير اخصائيين شئون ادارية','مدير عام','كبير اخصاييين شيون اداريه','',4),
  ('rep',64,'التخصصية','التنمية الادارية','اخصائى تدريب اول ( أ )','الأول (أ)','اخصايي تدريب','1|ا',3),
  ('rep',65,'التخصصية','التنمية الادارية','اخصائى تنظيم وطرق عمل اول ( أ )','الأول (أ)','اخصايي تنظيم وطرق عمل','1|ا',1),
  ('rep',66,'التخصصية','التنمية الادارية','اخصائى تخطيط و متابعة  الخطه العمل اول ( أ )','الأول (أ)','اخصايي تخطيط و متابعه الخطه العمل','1|ا',0),
  ('rep',67,'التخصصية','التنمية الادارية','اخصائى ترتيب وظائف وتخطيط القوى العامله اول ( أ )','الأول (أ)','اخصايي ترتيب وظايف وتخطيط القوي العامله','1|ا',0),
  ('rep',68,'التخصصية','التنمية الادارية','اخصائى تطبيق نظم ولوائح وظيفيه اول ( أ )','الأول (أ)','اخصايي تطبيق نظم ولوايح وظيفيه','1|ا',0),
  ('rep',69,'التخصصية','التنمية الادارية','موجه اداري اول ( أ )','الأول (أ)','موجه اداري','1|ا',0),
  ('rep',70,'التخصصية','التنمية الادارية','اخصائى متابعه اول ( أ )','الأول (أ)','اخصايي متابعه','1|ا',0),
  ('rep',71,'التخصصية','التنمية الادارية','اخصائى شئون امانه مجلس الجامعه اول ( أ )','الأول (أ)','اخصايي شيون امانه مجلس الجامعه','1|ا',0),
  ('rep',72,'التخصصية','التنمية الادارية','باحث خدمه المواطنين اول ( أ )','الأول (أ)','باحث خدمه المواطنين','1|ا',0),
  ('rep',73,'التخصصية','التنمية الادارية','اخصائى رعايه عاملين اول ( أ )','الأول (أ)','اخصايي رعايه عاملين','1|ا',1),
  ('rep',74,'التخصصية','التنمية الادارية','اخصائى شئون ادارية اول ( أ )','الأول (أ)','اخصايي شيون اداريه','1|ا',103),
  ('rep',76,'التخصصية','التنمية الادارية','اخصائى تنظيم وطرق عمل اول ( ب )','الأول (ب)','اخصايي تنظيم وطرق عمل','1|ب',1),
  ('rep',77,'التخصصية','التنمية الادارية','اخصائى شئون ادارية اول ( ب )','الأول (ب)','اخصايي شيون اداريه','1|ب',20),
  ('rep',79,'التخصصية','التنمية الادارية','اخصائى رعاية العاملين ثان ( أ )','الثاني (أ)','اخصايي رعايه العاملين','2|ا',1),
  ('rep',80,'التخصصية','التنمية الادارية','اخصائى صحافة واعلام ثان ( أ )','الثاني (أ)','اخصايي صحافه واعلام','2|ا',1),
  ('rep',81,'التخصصية','التنمية الادارية','اخصائى تخطيط ومتابعه الخطه ثان (أ)','الثاني (أ)','اخصايي تخطيط ومتابعه الخطه','2|ا',0),
  ('rep',82,'التخصصية','التنمية الادارية','باحث خدمه مواطنين ثان (أ)','الثاني (أ)','باحث خدمه مواطنين','2|ا',0),
  ('rep',83,'التخصصية','التنمية الادارية','اخصائى تطبيق نظم ولوائح وظيفيه ثان (أ)','الثاني (أ)','اخصايي تطبيق نظم ولوايح وظيفيه','2|ا',0),
  ('rep',84,'التخصصية','التنمية الادارية','اخصائى تنظيم وطرق عمل ثان (أ)','الثاني (أ)','اخصايي تنظيم وطرق عمل','2|ا',0),
  ('rep',85,'التخصصية','التنمية الادارية','اخصائى شئون امانه مجلس الجامعه ثان (أ)','الثاني (أ)','اخصايي شيون امانه مجلس الجامعه','2|ا',0),
  ('rep',86,'التخصصية','التنمية الادارية','اخصائي ترتيب وظائف وتخطيط القوي العامله ثان (أ)','الثاني (أ)','اخصايي ترتيب وظايف وتخطيط القوي العامله','2|ا',0),
  ('rep',87,'التخصصية','التنمية الادارية','موجه ادارى ثان ( أ )','الثاني (أ)','موجه اداري','2|ا',0),
  ('rep',88,'التخصصية','التنمية الادارية','اخصائى متابعه ثان ( أ )','الثاني (أ)','اخصايي متابعه','2|ا',0),
  ('rep',89,'التخصصية','التنمية الادارية','اخصائى تدريب ثان ( أ )','الثاني (أ)','اخصايي تدريب','2|ا',0),
  ('rep',90,'التخصصية','التنمية الادارية','اخصائى شئون ادارية ثان ( أ )','الثاني (أ)','اخصايي شيون اداريه','2|ا',19),
  ('rep',92,'التخصصية','التنمية الادارية','اخصائى شئون ادارية ثان ( ب )','الثاني (ب)','اخصايي شيون اداريه','2|ب',17),
  ('rep',94,'التخصصية','التنمية الادارية','موجه اداري ثالث ( أ )','الثالث (أ)','موجه اداري','3|ا',0),
  ('rep',95,'التخصصية','التنمية الادارية','باحث خدمه مواطنين ثالث ( أ )','الثالث (أ)','باحث خدمه مواطنين','3|ا',0),
  ('rep',96,'التخصصية','التنمية الادارية','اخصائى تدريب ثالث ( أ )','الثالث (أ)','اخصايي تدريب','3|ا',0),
  ('rep',97,'التخصصية','التنمية الادارية','اخصائى ترتيب وظائف وتخطيط القوى العاملة ثالث ( أ )','الثالث (أ)','اخصايي ترتيب وظايف وتخطيط القوي العامله','3|ا',0),
  ('rep',98,'التخصصية','التنمية الادارية','اخصائى تنظيم وطرق عمل ثالث ( أ )','الثالث (أ)','اخصايي تنظيم وطرق عمل','3|ا',0),
  ('rep',99,'التخصصية','التنمية الادارية','اخصائى تطبيق نظم ولوائح وظيفية ثالث ( أ )','الثالث (أ)','اخصايي تطبيق نظم ولوايح وظيفيه','3|ا',0),
  ('rep',100,'التخصصية','التنمية الادارية','اخصائى شئون امانه مجلس الجامعه ثالث ( أ )','الثالث (أ)','اخصايي شيون امانه مجلس الجامعه','3|ا',0),
  ('rep',101,'التخصصية','التنمية الادارية','اخصائى متابعه ثالث ( أ )','الثالث (أ)','اخصايي متابعه','3|ا',0),
  ('rep',102,'التخصصية','التنمية الادارية','اخصائى تخطيط  ومتابعه الخطة ثالث ( أ )','الثالث (أ)','اخصايي تخطيط ومتابعه الخطه','3|ا',0),
  ('rep',103,'التخصصية','التنمية الادارية','اخصائى شئون ادارية ثالث ( أ )','الثالث (أ)','اخصايي شيون اداريه','3|ا',37),
  ('rep',104,'التخصصية','التنمية الادارية','اخصائى شئون عاملين ثالث ( أ )','الثالث (أ)','اخصايي شيون عاملين','3|ا',1),
  ('rep',106,'التخصصية','التنمية الادارية','اخصائى شئون ادارية ثالث ( ب )','الثالث (ب)','اخصايي شيون اداريه','3|ب',10),
  ('rep',108,'التخصصية','التنمية الادارية','اخصائى شئون ادارية ثالث ( ج )','الثالث (ج)','اخصايي شيون اداريه','3|ج',7),
  ('rep',111,'التخصصية','التمويل والمحاسبة','كبير اخصائيين شئون مالية','مدير عام','كبير اخصاييين شيون ماليه','',12),
  ('rep',113,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية اول ( أ )','الأول (أ)','اخصايي شيون ماليه','1|ا',216),
  ('rep',114,'التخصصية','التمويل والمحاسبة','اخصائى مشتريات ومخازن اول ( أ )','الأول (أ)','اخصايي مشتريات ومخازن','1|ا',2),
  ('rep',115,'التخصصية','التمويل والمحاسبة','موجه مالى اول ( أ )','الأول (أ)','موجه مالي','1|ا',1),
  ('rep',117,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية اول ( ب )','الأول (ب)','اخصايي شيون ماليه','1|ب',29),
  ('rep',119,'التخصصية','التمويل والمحاسبة','اخصائى مشتريات ومخازن ثان ( أ )','الثاني (أ)','اخصايي مشتريات ومخازن','2|ا',0),
  ('rep',120,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية ثان ( أ )','الثاني (أ)','اخصايي شيون ماليه','2|ا',33),
  ('rep',121,'التخصصية','التمويل والمحاسبة','موجه مالي ثان ( أ )','الثاني (أ)','موجه مالي','2|ا',0),
  ('rep',123,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية ثان ( ب )','الثاني (ب)','اخصايي شيون ماليه','2|ب',8),
  ('rep',125,'التخصصية','التمويل والمحاسبة','اخصائى مشتريات ومخازن ثالث ( أ )','الثالث (أ)','اخصايي مشتريات ومخازن','3|ا',0),
  ('rep',126,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية ثالث ( أ )','الثالث (أ)','اخصايي شيون ماليه','3|ا',55),
  ('rep',127,'التخصصية','التمويل والمحاسبة','موجه مالي ثالث ( أ )','الثالث (أ)','موجه مالي','3|ا',0),
  ('rep',129,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية ثالث ( ب )','الثالث (ب)','اخصايي شيون ماليه','3|ب',15),
  ('rep',131,'التخصصية','التمويل والمحاسبة','اخصائى شئون مالية ثالث ( ج )','الثالث (ج)','اخصايي شيون ماليه','3|ج',3),
  ('rep',134,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى احصاء اول ( أ )','الأول (أ)','اخصايي احصاء','1|ا',12),
  ('rep',135,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تحليل انظمه اول ( أ )','الأول (أ)','اخصايي تحليل انظمه','1|ا',10),
  ('rep',136,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تشغيل حاسب اول ( أ )','الأول (أ)','اخصايي تشغيل حاسب','1|ا',1),
  ('rep',137,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تصميم برامج اول ( أ )','الأول (أ)','اخصايي تصميم برامج','1|ا',8),
  ('rep',139,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تحليل انظمه اول ( ب )','الأول (ب)','اخصايي تحليل انظمه','1|ب',1),
  ('rep',141,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى احصاء ثان ( أ )','الثاني (أ)','اخصايي احصاء','2|ا',1),
  ('rep',142,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تحليل انظمه ثان ( أ )','الثاني (أ)','اخصايي تحليل انظمه','2|ا',1),
  ('rep',143,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تصميم برامج ثان ( أ )','الثاني (أ)','اخصايي تصميم برامج','2|ا',3),
  ('rep',145,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى احصاء ثان ( ب )','الثاني (ب)','اخصايي احصاء','2|ب',1),
  ('rep',146,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى حاسبات ومعلومات ثان ( ب )','الثاني (ب)','اخصايي حاسبات ومعلومات','2|ب',2),
  ('rep',148,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تحليل انظمه ثالث ( أ )','الثالث (أ)','اخصايي تحليل انظمه','3|ا',0),
  ('rep',149,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تصميم برامج ثالث (أ)','الثالث (أ)','اخصايي تصميم برامج','3|ا',0),
  ('rep',150,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى احصاء ثالث ( أ )','الثالث (أ)','اخصايي احصاء','3|ا',0),
  ('rep',152,'التخصصية','الاحصاء و الرياضيات و الحاسبات الالكترونيه','اخصائى تحليل انظمه ثالث ( ج)','الثالث (ج)','اخصايي تحليل انظمه','3|ج',0),
  ('rep',155,'التخصصية','الخدمات الاجتماعية','كبير اخصائيين رعاية شباب','مدير عام','كبير اخصاييين رعايه شباب','',68),
  ('rep',157,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اسر اول ( أ )','الأول (أ)','اخصايي نشاط اسر','1|ا',2),
  ('rep',158,'التخصصية','الخدمات الاجتماعية','اخصائى مدن جامعية اول ( أ )','الأول (أ)','اخصايي مدن جامعيه','1|ا',70),
  ('rep',159,'التخصصية','الخدمات الاجتماعية','اخصائى مدن جامعية اول ( أ )','الأول (أ)','اخصايي مدن جامعيه','1|ا',0),
  ('rep',160,'التخصصية','الخدمات الاجتماعية','اخصائى جواله وخدمه عامه اول ( أ )','الأول (أ)','اخصايي جواله وخدمه عامه','1|ا',0),
  ('rep',161,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعي اول ( أ )','الأول (أ)','اخصايي نشاط اجتماعي','1|ا',186),
  ('rep',162,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط رباضي ورحلات اول ( أ )','الأول (أ)','اخصايي نشاط رباضي ورحلات','1|ا',34),
  ('rep',163,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط علمى وتكنولوجى اول ( أ )','الأول (أ)','اخصايي نشاط علمي وتكنولوجي','1|ا',0),
  ('rep',164,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط ثقافي وفني اول ( أ )','الأول (أ)','اخصايي نشاط ثقافي وفني','1|ا',1),
  ('rep',166,'التخصصية','الخدمات الاجتماعية','اخصائى مدن جامعية اول ( ب )','الأول (ب)','اخصايي مدن جامعيه','1|ب',1),
  ('rep',167,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعي اول ( ب )','الأول (ب)','اخصايي نشاط اجتماعي','1|ب',22),
  ('rep',168,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط رباضي ورحلات اول ( ب )','الأول (ب)','اخصايي نشاط رباضي ورحلات','1|ب',4),
  ('rep',170,'التخصصية','الخدمات الاجتماعية','اخصائى اسر ثان ( أ )','الثاني (أ)','اخصايي اسر','2|ا',2),
  ('rep',171,'التخصصية','الخدمات الاجتماعية','اخصائى مدن جامعية ثان ( أ )','الثاني (أ)','اخصايي مدن جامعيه','2|ا',0),
  ('rep',172,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعي ثان ( أ )','الثاني (أ)','اخصايي نشاط اجتماعي','2|ا',17),
  ('rep',173,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط رباضي ورحلات ثان ( أ )','الثاني (أ)','اخصايي نشاط رباضي ورحلات','2|ا',6),
  ('rep',174,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط علمي وتكنولوجي ثان ( أ )','الثاني (أ)','اخصايي نشاط علمي وتكنولوجي','2|ا',0),
  ('rep',175,'التخصصية','الخدمات الاجتماعية','اخصائى جواله  وخدمه عامه ثان ( أ )','الثاني (أ)','اخصايي جواله وخدمه عامه','2|ا',0),
  ('rep',176,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط ثقافي وفني ثان ( أ )','الثاني (أ)','اخصايي نشاط ثقافي وفني','2|ا',1),
  ('rep',178,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعي ثان ( ب )','الثاني (ب)','اخصايي نشاط اجتماعي','2|ب',21),
  ('rep',179,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط رباضي ورحلات ثان ( ب )','الثاني (ب)','اخصايي نشاط رباضي ورحلات','2|ب',10),
  ('rep',181,'التخصصية','الخدمات الاجتماعية','اخصائى جواله وخدمه عامه ثالث ( أ )','الثالث (أ)','اخصايي جواله وخدمه عامه','3|ا',0),
  ('rep',182,'التخصصية','الخدمات الاجتماعية','اخصائى مدن جامعيه ثالث ( أ )','الثالث (أ)','اخصايي مدن جامعيه','3|ا',0),
  ('rep',183,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط رباضي ورحلات ثالث ( أ )','الثالث (أ)','اخصايي نشاط رباضي ورحلات','3|ا',3),
  ('rep',184,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعى ثالث ( أ )','الثالث (أ)','اخصايي نشاط اجتماعي','3|ا',14),
  ('rep',185,'التخصصية','الخدمات الاجتماعية','اخصائى شئون اسر ثالث ( أ )','الثالث (أ)','اخصايي شيون اسر','3|ا',0),
  ('rep',186,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط علمي وتكنولوجي ثالث ( أ )','الثالث (أ)','اخصايي نشاط علمي وتكنولوجي','3|ا',0),
  ('rep',187,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط ثقافي وفني ثالث ( أ )','الثالث (أ)','اخصايي نشاط ثقافي وفني','3|ا',0),
  ('rep',189,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط رباضي ورحلات ثالث ( ب )','الثالث (ب)','اخصايي نشاط رباضي ورحلات','3|ب',2),
  ('rep',190,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعي ثالث ( ب )','الثالث (ب)','اخصايي نشاط اجتماعي','3|ب',5),
  ('rep',192,'التخصصية','الخدمات الاجتماعية','اخصائى نشاط اجتماعي ثالث ( ج )','الثالث (ج)','اخصايي نشاط اجتماعي','3|ج',4),
  ('rep',195,'التخصصية','التعليم','كبير مدرسي مادة','مدير عام','كبير مدرسي ماده','',2),
  ('rep',196,'التخصصية','التعليم','كبير اخصائيين شئون تعليم وطلاب','مدير عام','كبير اخصاييين شيون تعليم وطلاب','',7),
  ('rep',198,'التخصصية','التعليم','مدرس مادة اول ( أ )','الأول (أ)','مدرس ماده','1|ا',6),
  ('rep',199,'التخصصية','التعليم','مدرس لغة اول ( أ )','الأول (أ)','مدرس لغه','1|ا',6),
  ('rep',200,'التخصصية','التعليم','اخصائى علاقات ثقافية اول ( أ )','الأول (أ)','اخصايي علاقات ثقافيه','1|ا',16),
  ('rep',201,'التخصصية','التعليم','اخصائى دراسات عليا وبحوث اول ( أ )','الأول (أ)','اخصايي دراسات عليا وبحوث','1|ا',3),
  ('rep',202,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب اول ( أ )','الأول (أ)','اخصايي شيون تعليم وطلاب','1|ا',130),
  ('rep',204,'التخصصية','التعليم','مدرس لغة اول ( ب )','الأول (ب)','مدرس لغه','1|ب',1),
  ('rep',205,'التخصصية','التعليم','مدرس مادة اول ( ب )','الأول (ب)','مدرس ماده','1|ب',1),
  ('rep',206,'التخصصية','التعليم','اخصائى علاقات ثقافيةاول ( ب )','الأول (ب)','اخصايي علاقات ثقافيهاول','1|ب',0),
  ('rep',207,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب اول ( ب )','الأول (ب)','اخصايي شيون تعليم وطلاب','1|ب',18),
  ('rep',209,'التخصصية','التعليم','مدرس لغه ثان ( أ )','الثاني (أ)','مدرس لغه','2|ا',0),
  ('rep',210,'التخصصية','التعليم','مدرس ماده ثان ( أ )','الثاني (أ)','مدرس ماده','2|ا',22),
  ('rep',211,'التخصصية','التعليم','اخصائى دراسات عليا وبحوث ثان ( أ )','الثاني (أ)','اخصايي دراسات عليا وبحوث','2|ا',1),
  ('rep',212,'التخصصية','التعليم','اخصائى علاقات ثقافية ثان ( أ )','الثاني (أ)','اخصايي علاقات ثقافيه','2|ا',2),
  ('rep',213,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب ثان ( أ )','الثاني (أ)','اخصايي شيون تعليم وطلاب','2|ا',12),
  ('rep',215,'التخصصية','التعليم','اخصائى علاقات ثقافية ثان ( ب )','الثاني (ب)','اخصايي علاقات ثقافيه','2|ب',1),
  ('rep',216,'التخصصية','التعليم','مدرس مادة ثان ( ب )','الثاني (ب)','مدرس ماده','2|ب',12),
  ('rep',217,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب ثان ( ب )','الثاني (ب)','اخصايي شيون تعليم وطلاب','2|ب',28),
  ('rep',219,'التخصصية','التعليم','مدرس لغه ثالث ( أ )','الثالث (أ)','مدرس لغه','3|ا',0),
  ('rep',220,'التخصصية','التعليم','مدرس مادة ثالث ( أ )','الثالث (أ)','مدرس ماده','3|ا',1),
  ('rep',221,'التخصصية','التعليم','اخصائى علاقات ثقافيه ثالث ( أ )','الثالث (أ)','اخصايي علاقات ثقافيه','3|ا',0),
  ('rep',222,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب ثالث ( أ )','الثالث (أ)','اخصايي شيون تعليم وطلاب','3|ا',37),
  ('rep',224,'التخصصية','التعليم','مدرس مادة ثالث ( ب )','الثالث (ب)','مدرس ماده','3|ب',6),
  ('rep',225,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب ثالث ( ب )','الثالث (ب)','اخصايي شيون تعليم وطلاب','3|ب',11),
  ('rep',226,'التخصصية','التعليم','اخصائىدراسات عليا وبحوث ثالث ( ب )','الثالث (ب)','اخصاييدراسات عليا وبحوث','3|ب',0),
  ('rep',228,'التخصصية','التعليم','اخصائى شئون تعليم وطلاب ثالث ( ج )','الثالث (ج)','اخصايي شيون تعليم وطلاب','3|ج',1),
  ('rep',231,'التخصصية','الوثائق والمكتبات','كبير اخصائيين مكتبات','مدير عام','كبير اخصاييين مكتبات','',21),
  ('rep',233,'التخصصية','الوثائق والمكتبات','اخصائى وثائق اول ( أ )','الأول (أ)','اخصايي وثايق','1|ا',0),
  ('rep',234,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات اول ( أ )','الأول (أ)','اخصايي مكتبات','1|ا',75),
  ('rep',236,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات اول ( ب )','الأول (ب)','اخصايي مكتبات','1|ب',4),
  ('rep',238,'التخصصية','الوثائق والمكتبات','اخصائى وثائق ثان ( أ )','الثاني (أ)','اخصايي وثايق','2|ا',0),
  ('rep',239,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات ثان ( أ )','الثاني (أ)','اخصايي مكتبات','2|ا',5),
  ('rep',241,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات ثان ( ب )','الثاني (ب)','اخصايي مكتبات','2|ب',2),
  ('rep',243,'التخصصية','الوثائق والمكتبات','اخصائى وثائق ثالث ( أ )','الثالث (أ)','اخصايي وثايق','3|ا',0),
  ('rep',244,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات ثالث ( أ )','الثالث (أ)','اخصايي مكتبات','3|ا',8),
  ('rep',246,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات ثالث ( ب )','الثالث (ب)','اخصايي مكتبات','3|ب',4),
  ('rep',248,'التخصصية','الوثائق والمكتبات','اخصائى مكتبات ثالث ( ج )','الثالث (ج)','اخصايي مكتبات','3|ج',2),
  ('rep',251,'التخصصية','الفنون','كبير اخصائيين فنون','مدير عام','كبير اخصاييين فنون','',2),
  ('rep',253,'التخصصية','الفنون','اخصائى نشاط فني اول ( أ )','الأول (أ)','اخصايي نشاط فني','1|ا',10),
  ('rep',254,'التخصصية','الفنون','مترجم اول ( أ )','الأول (أ)','مترجم','1|ا',1),
  ('rep',255,'التخصصية','الفنون','مصم ديكور اول ( أ )','الأول (أ)','مصم ديكور','1|ا',1),
  ('rep',257,'التخصصية','الفنون','اخصائى نشاط فني اول ( ب )','الأول (ب)','اخصايي نشاط فني','1|ب',2),
  ('rep',259,'التخصصية','الفنون','اخصائى فنون ثان ( أ )','الثاني (أ)','اخصايي فنون','2|ا',1),
  ('rep',260,'التخصصية','الفنون','مترجم ثان ( أ )','الثاني (أ)','مترجم','2|ا',0),
  ('rep',261,'التخصصية','الفنون','اخصائي متاحف ومعارض ثان ( أ )','الثاني (أ)','اخصايي متاحف ومعارض','2|ا',0),
  ('rep',262,'التخصصية','الفنون','مصمم ديكور ثان ( أ )','الثاني (أ)','مصمم ديكور','2|ا',0),
  ('rep',263,'التخصصية','الفنون','اخصائى نشاط فني ثان ( أ )','الثاني (أ)','اخصايي نشاط فني','2|ا',2),
  ('rep',265,'التخصصية','الفنون','مترجم ثان ( ب )','الثاني (ب)','مترجم','2|ب',1),
  ('rep',266,'التخصصية','الفنون','اخصائى متحف ومعارض ثان ( ب )','الثاني (ب)','اخصايي متحف ومعارض','2|ب',1),
  ('rep',267,'التخصصية','الفنون','اخصائى نشاط فني ثان ( ب )','الثاني (ب)','اخصايي نشاط فني','2|ب',3),
  ('rep',269,'التخصصية','الفنون','اخصائى متاحف ومعارض ثالث (أ)','الثالث (أ)','اخصايي متاحف ومعارض','3|ا',0),
  ('rep',270,'التخصصية','الفنون','مترجم ثالث ( أ )','الثالث (أ)','مترجم','3|ا',0),
  ('rep',271,'التخصصية','الفنون','مصمم ديكور ثالث ( أ )','الثالث (أ)','مصمم ديكور','3|ا',0),
  ('rep',272,'التخصصية','الفنون','اخصائى نشاط فني ثالث ( أ )','الثالث (أ)','اخصايي نشاط فني','3|ا',1),
  ('rep',274,'التخصصية','الفنون','مترجم ثالث ( ب )','الثالث (ب)','مترجم','3|ب',1),
  ('rep',275,'التخصصية','الفنون','اخصائى نشاط فنى ثالث ( ب )','الثالث (ب)','اخصايي نشاط فني','3|ب',1),
  ('rep',278,'التخصصية','الاعلام','كبير اخصائيين علاقات عامة','مدير عام','كبير اخصاييين علاقات عامه','',1),
  ('rep',280,'التخصصية','الاعلام','اخصائى علاقات عامة اول ( أ )','الأول (أ)','اخصايي علاقات عامه','1|ا',15),
  ('rep',281,'التخصصية','الاعلام','اخصائى نشر اول ( أ )','الأول (أ)','اخصايي نشر','1|ا',0),
  ('rep',283,'التخصصية','الاعلام','اخصائى علاقات عامة اول ( ب )','الأول (ب)','اخصايي علاقات عامه','1|ب',2),
  ('rep',285,'التخصصية','الاعلام','اخصائى علاقات عامة ثان ( أ )','الثاني (أ)','اخصايي علاقات عامه','2|ا',3),
  ('rep',286,'التخصصية','الاعلام','اخصائى نشر ثان ( أ )','الثاني (أ)','اخصايي نشر','2|ا',0),
  ('rep',288,'التخصصية','الاعلام','اخصائى علاقات عامة ثان ( ب )','الثاني (ب)','اخصايي علاقات عامه','2|ب',6),
  ('rep',290,'التخصصية','الاعلام','اخصائى علاقات عامة ثالث ( أ )','الثالث (أ)','اخصايي علاقات عامه','3|ا',1),
  ('rep',291,'التخصصية','الاعلام','اخصائى نشر ثالث ( أ )','الثالث (أ)','اخصايي نشر','3|ا',0),
  ('rep',293,'التخصصية','الاعلام','اخصائى علاقات عامة ثالث ( ب )','الثالث (ب)','اخصايي علاقات عامه','3|ب',1),
  ('rep',295,'التخصصية','الاعلام','اخصائى علاقات عامة ثالث ( ج )','الثالث (ج)','اخصايي علاقات عامه','3|ج',1),
  ('rep',298,'التخصصية','القانون','كبير محاميين','مدير عام','كبير محاميين','',4),
  ('rep',300,'التخصصية','الاداره القانونية','مدير ادارة تحقيقات تكراري','الأول','مدير اداره تحقيقات تكراري','',18),
  ('rep',302,'التخصصية','الاداره القانونية','محام ممتاز','الثان','محام ممتاز','',15),
  ('rep',304,'التخصصية','الاداره القانونية','محام','الثالث','محام','',3),
  ('rep',307,'التخصصية','الامن','كبيراخصائيين امن','مدير عام','كبيراخصاييين امن','',0),
  ('rep',309,'التخصصية','الامن','اخصائى امن اول ( أ )','الأول (أ)','اخصايي امن','1|ا',0),
  ('rep',311,'التخصصية','الامن','اخصائى امن اول ( ب )','الأول (ب)','اخصايي امن','1|ب',0),
  ('rep',313,'التخصصية','الامن','اخصائى امن ثان ( أ )','الثاني (أ)','اخصايي امن','2|ا',0),
  ('rep',315,'التخصصية','الامن','اخصائى امن ثان ( ب )','الثاني (ب)','اخصايي امن','2|ب',0),
  ('rep',317,'التخصصية','الامن','اخصائى امن ثالث ( أ )','الثالث (أ)','اخصايي امن','3|ا',0),
  ('rep',319,'التخصصية','الامن','اخصائى امن ثالث ( ب )','الثالث (ب)','اخصايي امن','3|ب',0),
  ('rep',321,'التخصصية','الامن','اخصائى امن ثالث ( ج )','الثالث (ج)','اخصايي امن','3|ج',0),
  ('rep',324,'التخصصية','المحاضرين','كبيراخصائيين محاضرين','مدير عام','كبيراخصاييين محاضرين','',0),
  ('rep',326,'التخصصية','المحاضرين','محاضر اول ( أ )','الأول (أ)','محاضر','1|ا',0),
  ('rep',328,'التخصصية','المحاضرين','محاضر اول ( ب )','الأول (ب)','محاضر','1|ب',0),
  ('rep',330,'التخصصية','المحاضرين','محاضر ثان ( أ )','الثاني (أ)','محاضر','2|ا',0),
  ('rep',332,'التخصصية','المحاضرين','محاضر ثان ( ب )','الثاني (ب)','محاضر','2|ب',0),
  ('rep',334,'التخصصية','المحاضرين','محاضرثالث ( أ )','الثالث (أ)','محاضرثالث','3|ا',0),
  ('rep',336,'التخصصية','المحاضرين','محاضر ثالث ( ب )','الثالث (ب)','محاضر','3|ب',0),
  ('rep',338,'التخصصية','المحاضرين','محاضر ثالث ( ج )','الثالث (ج)','محاضر','3|ج',0),
  ('rep',341,'التخصصية','الطب البشري','كبير اطباء بشريين','مدير عام','كبير اطباء بشريين','',20),
  ('rep',343,'التخصصية','الطب البشري','اخصائى طب بشرى اول','الأول (ب)','اخصايي طب بشري','1|ب',80),
  ('rep',344,'التخصصية','الطب البشري','طبيب بشرى اول','الأول (ب)','طبيب بشري','1|ب',36),
  ('rep',346,'التخصصية','الطب البشري','اخصائى طب بشرى ثان','الثاني (ب)','اخصايي طب بشري','2|ب',25),
  ('rep',347,'التخصصية','الطب البشري','طبيب بشرى ثان','الثاني (ب)','طبيب بشري','2|ب',86),
  ('rep',349,'التخصصية','الطب البشري','اخصائى طب بشرى ثالث','الثالث (ج)','اخصايي طب بشري','3|ج',64),
  ('rep',350,'التخصصية','الطب البشري','طبيب بشرى ثالث','الثالث (ج)','طبيب بشري','3|ج',74),
  ('rep',353,'التخصصية','طب الاسنان','كبير اطباء اسنان','مدير عام','كبير اطباء اسنان','',2),
  ('rep',355,'التخصصية','طب الاسنان','اخصائى اسنان اول','الأول (ب)','اخصايي اسنان','1|ب',1),
  ('rep',356,'التخصصية','طب الاسنان','طبيب اسنان اول','الأول (ب)','طبيب اسنان','1|ب',40),
  ('rep',358,'التخصصية','طب الاسنان','طبيب اسنان ثان','الثاني (ب)','طبيب اسنان','2|ب',13),
  ('rep',360,'التخصصية','طب الاسنان','اخصائى طب اسنان ثالث','الثالث (ج)','اخصايي طب اسنان','3|ج',23),
  ('rep',361,'التخصصية','طب الاسنان','طبيب اسنان ثالث','الثالث (ج)','طبيب اسنان','3|ج',59),
  ('rep',364,'التخصصية','الصيدلة','كبير صيادله','مدير عام','كبير صيادله','',2),
  ('rep',366,'التخصصية','الصيدلة','صيدلى اول','الأول (ب)','صيدلي','1|ب',81),
  ('rep',368,'التخصصية','الصيدلة','صيدلى ثان','الثاني (ب)','صيدلي','2|ب',17),
  ('rep',370,'التخصصية','الصيدلة','اخصائي صيدله ثالث','الثالث (ج)','اخصايي صيدله','3|ج',7),
  ('rep',371,'التخصصية','الصيدلة','صيدلى ثالث','الثالث (ج)','صيدلي','3|ج',36),
  ('rep',374,'التخصصية','التمريض العالي','كبير اخصائيين تمريض عالى','مدير عام','كبير اخصاييين تمريض عالي','',3),
  ('rep',376,'التخصصية','التمريض العالي','اخصائى تمريض عالى اول','الأول (ب)','اخصايي تمريض عالي','1|ب',16),
  ('rep',378,'التخصصية','التمريض العالي','اخصائى تمريض عالى ثان','الثاني (ب)','اخصايي تمريض عالي','2|ب',12),
  ('rep',380,'التخصصية','التمريض العالي','اخصائى تمريض عالى ثالث','الثالث (ج)','اخصايي تمريض عالي','3|ج',22),
  ('rep',383,'التخصصية','الطب البيطرى','كبير اطباء بيطري','مدير عام','كبير اطباء بيطري','',0),
  ('rep',385,'التخصصية','الطب البيطري','طبيب بيطرى اول','الأول (ب)','طبيب بيطري','1|ب',4),
  ('rep',387,'التخصصية','الطب البيطري','طبيب بيطرى ثان','الثاني (ب)','طبيب بيطري','2|ب',3),
  ('rep',389,'التخصصية','الطب البيطري','طبيب بيطرى ثالث','الثالث (ج)','طبيب بيطري','3|ج',2),
  ('rep',392,'التخصصية','العلاج الطبيعي','اخصائى علاج طبيعى اول','الأول (ب)','اخصايي علاج طبيعي','1|ب',3),
  ('rep',394,'التخصصية','العلاج الطبيعي','اخصائى علاج طبيعى ثان','الثاني (ب)','اخصايي علاج طبيعي','2|ب',4),
  ('rep',396,'التخصصية','العلاج الطبيعي','ممارس علاج طبيعى ثالث','الثالث (ج)','ممارس علاج طبيعي','3|ج',2),
  ('rep',397,'التخصصية','العلاج الطبيعي','اخصائى علاج طبيعى ثالث','الثالث (ج)','اخصايي علاج طبيعي','3|ج',30),
  ('rep',400,'التخصصية','تكنولوجيا العلوم الصحيه التطبيقيه','اخصائى تكنولوجى شعبه تمريض ثالث ( ب )','الثالث (ب)','اخصايي تكنولوجي شعبه تمريض','3|ب',1),
  ('rep',404,'الكتابية','الكتابية','كبير كتاب','مدير عام','كبير كتاب','',0),
  ('rep',406,'الكتابية','الكتابية','خطاط اول ( أ )','الأول (أ)','خطاط','1|ا',1),
  ('rep',407,'الكتابية','الكتابية','صراف اول ( أ )','الأول (أ)','صراف','1|ا',10),
  ('rep',408,'الكتابية','الكتابية','كاتب شئون مالية اول ( أ )','الأول (أ)','كاتب شيون ماليه','1|ا',7),
  ('rep',409,'الكتابية','الكتابية','كاتب شئون تعليم اول ( أ )','الأول (أ)','كاتب شيون تعليم','1|ا',4),
  ('rep',410,'الكتابية','الكتابية','كاتب شئون مالية وادارية اول ( أ )','الأول (أ)','كاتب شيون ماليه واداريه','1|ا',7),
  ('rep',411,'الكتابية','الكتابية','كاتب شئون ادارية اول ( أ )','الأول (أ)','كاتب شيون اداريه','1|ا',163),
  ('rep',412,'الكتابية','الكتابية','امين مخزن اول ( أ )','الأول (أ)','امين مخزن','1|ا',22),
  ('rep',413,'الكتابية','الكتابية','مشرف امن اول ( أ )','الأول (أ)','مشرف امن','1|ا',0),
  ('rep',415,'الكتابية','الكتابية','امين مخزن اول ( ب )','الأول (ب)','امين مخزن','1|ب',6),
  ('rep',416,'الكتابية','الكتابية','كاتب شئون ادارية اول ( ب )','الأول (ب)','كاتب شيون اداريه','1|ب',5),
  ('rep',417,'الكتابية','الكتابية','صراف اول ( ب )','الأول (ب)','صراف','1|ب',1),
  ('rep',418,'الكتابية','الكتابية','كاتب شئون تعليم اول ( ب )','الأول (ب)','كاتب شيون تعليم','1|ب',4),
  ('rep',420,'الكتابية','الكتابية','صراف ثان ( أ )','الثاني (أ)','صراف','2|ا',10),
  ('rep',421,'الكتابية','الكتابية','كاتب شئون ماليه ثان ( أ )','الثاني (أ)','كاتب شيون ماليه','2|ا',0),
  ('rep',422,'الكتابية','الكتابية','كاتب شئون تعليم ثان ( أ )','الثاني (أ)','كاتب شيون تعليم','2|ا',0),
  ('rep',423,'الكتابية','الكتابية','امين مخزن ثان ( أ )','الثاني (أ)','امين مخزن','2|ا',26),
  ('rep',424,'الكتابية','الكتابية','كاتب شئون ادارية ثان ( أ )','الثاني (أ)','كاتب شيون اداريه','2|ا',90),
  ('rep',425,'الكتابية','الكتابية','فتي ادارة وخدمات ثان ( أ )','الثاني (أ)','فتي اداره وخدمات','2|ا',1),
  ('rep',426,'الكتابية','الكتابية','مشرف امن ثان ( أ )','الثاني (أ)','مشرف امن','2|ا',0),
  ('rep',428,'الكتابية','الكتابية','صراف ثان ( ب )','الثاني (ب)','صراف','2|ب',3),
  ('rep',429,'الكتابية','الكتابية','امين مخزن ثان ( ب )','الثاني (ب)','امين مخزن','2|ب',5),
  ('rep',430,'الكتابية','الكتابية','كاتب شئون ادارية ثان ( ب )','الثاني (ب)','كاتب شيون اداريه','2|ب',65),
  ('rep',431,'الكتابية','الكتابية','كاتب شئون مالية ثان ( ب )','الثاني (ب)','كاتب شيون ماليه','2|ب',6),
  ('rep',432,'الكتابية','الكتابية','كاتب شئون تعليم ثان ( ب )','الثاني (ب)','كاتب شيون تعليم','2|ب',10),
  ('rep',434,'الكتابية','الكتابية','كاتب شئون ادارية ثالث ( أ )','الثالث (أ)','كاتب شيون اداريه','3|ا',13),
  ('rep',435,'الكتابية','الكتابية','صراف  ثالث ( أ )','الثالث (أ)','صراف','3|ا',0),
  ('rep',436,'الكتابية','الكتابية','امين مخزن  ثالث ( أ )','الثالث (أ)','امين مخزن','3|ا',0),
  ('rep',437,'الكتابية','الكتابية','كاتب شئون تعليم  ثالث ( أ )','الثالث (أ)','كاتب شيون تعليم','3|ا',0),
  ('rep',438,'الكتابية','الكتابية','كاتب شئون مالية ثالث ( أ )','الثالث (أ)','كاتب شيون ماليه','3|ا',2),
  ('rep',439,'الكتابية','الكتابية','مشرف امن  ثالث ( أ )','الثالث (أ)','مشرف امن','3|ا',0),
  ('rep',441,'الكتابية','الكتابية','كاتب شئون ادارية ثالث ( ب )','الثالث (ب)','كاتب شيون اداريه','3|ب',1),
  ('rep',442,'الكتابية','الكتابية','كاتب شئون تعليم ثالث ( ب )','الثالث (ب)','كاتب شيون تعليم','3|ب',11),
  ('rep',443,'الكتابية','الكتابية','كاتب شئون مالية ثالث ( ب )','الثالث (ب)','كاتب شيون ماليه','3|ب',4),
  ('rep',445,'الكتابية','الكتابية','كاتب شئون ادارية ثالث ( ج )','الثالث (ج)','كاتب شيون اداريه','3|ج',8),
  ('rep',446,'الكتابية','الكتابية','كاتب شئون تعليم ثالث ( ج )','الثالث (ج)','كاتب شيون تعليم','3|ج',1),
  ('rep',447,'الكتابية','الكتابية','كاتب شئون مالية ثالث ( ج )','الثالث (ج)','كاتب شيون ماليه','3|ج',32),
  ('rep',449,'الكتابية','الكتابية','كاتب شئون ادارية رابع ( أ )','الرابع (أ)','كاتب شيون اداريه','4|ا',9),
  ('rep',450,'الكتابية','الكتابية','امين مخزن رابع ( أ )','الرابع (أ)','امين مخزن','4|ا',0),
  ('rep',451,'الكتابية','الكتابية','كاتب شئون ماليه رابع ( أ )','الرابع (أ)','كاتب شيون ماليه','4|ا',0),
  ('rep',452,'الكتابية','الكتابية','كاتب شئون تعليم رابع ( أ )','الرابع (أ)','كاتب شيون تعليم','4|ا',1),
  ('rep',453,'الكتابية','الكتابية','مشرف امن رابع ( أ )','الرابع (أ)','مشرف امن','4|ا',0),
  ('rep',455,'الكتابية','الكتابية','كاتب شئون ادارية رابع ( ب )','الرابع (ب)','كاتب شيون اداريه','4|ب',2),
  ('rep',456,'الكتابية','الكتابية','كاتب شئون مالية رابع ( ب )','الرابع (ب)','كاتب شيون ماليه','4|ب',0),
  ('rep',459,'الفنية','الفنية ...','كبير فنيين','مدير عام','كبير فنيين','',0),
  ('rep',461,'الفنية','الفني معامل','فني معامل اول ( أ )','الأول (أ)','فني معامل','1|ا',26),
  ('rep',462,'الفنية','الفني معامل','امين معمل تبيرد وتكييف اول ( أ )','الأول (أ)','امين معمل تبيرد وتكييف','1|ا',2),
  ('rep',464,'الفنية','الفني معامل','فني معامل اول ( ب )','الأول (ب)','فني معامل','1|ب',9),
  ('rep',466,'الفنية','الفني معامل','فني معامل ثان ( ب )','الثاني (ب)','فني معامل','2|ب',1),
  ('rep',468,'الفنية','الفني معامل','فني معامل ثالث ( أ )','الثالث (أ)','فني معامل','3|ا',1),
  ('rep',470,'الفنية','الفني معامل','فني معامل ثالث ( ب )','الثالث (ب)','فني معامل','3|ب',0),
  ('rep',473,'الفنية','الفنون والعمارة','فني اعمال صحية اول ( أ )','الأول (أ)','فني اعمال صحيه','1|ا',2),
  ('rep',474,'الفنية','الفنون والعمارة','فني خطوط اول ( أ )','الأول (أ)','فني خطوط','1|ا',2),
  ('rep',475,'الفنية','الفنون والعمارة','فني صيانة اثاث اول ( أ )','الأول (أ)','فني صيانه اثاث','1|ا',3),
  ('rep',476,'الفنية','الفنون والعمارة','فني ديكور اول ( أ )','الأول (أ)','فني ديكور','1|ا',1),
  ('rep',477,'الفنية','الفنون والعمارة','فني زخرفة اول ( أ )','الأول (أ)','فني زخرفه','1|ا',6),
  ('rep',478,'الفنية','الفنون والعمارة','فني طباعة وتصوير اول ( أ )','الأول (أ)','فني طباعه وتصوير','1|ا',2),
  ('rep',479,'الفنية','الفنون والعمارة','فني عمارة اول ( أ )','الأول (أ)','فني عماره','1|ا',27),
  ('rep',480,'الفنية','الفنون والعمارة','فني نجارة اثاث اول ( أ )','الأول (أ)','فني نجاره اثاث','1|ا',2),
  ('rep',482,'الفنية','الفنون والعمارة','فني صيانة اثاث اول ( ب )','الأول (ب)','فني صيانه اثاث','1|ب',1),
  ('rep',483,'الفنية','الفنون والعمارة','فني خطوط اول ( ب )','الأول (ب)','فني خطوط','1|ب',1),
  ('rep',484,'الفنية','الفنون والعمارة','فني ديكور اول ( ب )','الأول (ب)','فني ديكور','1|ب',1),
  ('rep',485,'الفنية','الفنون والعمارة','فني طباعة وتصوير اول ( ب )','الأول (ب)','فني طباعه وتصوير','1|ب',3),
  ('rep',486,'الفنية','الفنون والعمارة','فني عمارة اول ( ب )','الأول (ب)','فني عماره','1|ب',2),
  ('rep',487,'الفنية','الفنون والعمارة','فني صيانة ثان ( ب )','الأول (ب)','فني صيانه','1|ب',3),
  ('rep',489,'الفنية','الفنون والعمارة','فني ديكور ثان ( أ )','الثاني (أ)','فني ديكور','2|ا',6),
  ('rep',490,'الفنية','الفنون والعمارة','فنى صيانه اثاث ثان ( أ )','الثاني (أ)','فني صيانه اثاث','2|ا',8),
  ('rep',491,'الفنية','الفنون والعمارة','فنى خطوط ثان ( أ )','الثاني (أ)','فني خطوط','2|ا',0),
  ('rep',492,'الفنية','الفنون والعمارة','فنى زخرفه ثان ( أ )','الثاني (أ)','فني زخرفه','2|ا',0),
  ('rep',493,'الفنية','الفنون والعمارة','فنى طباعه وتصوير ثان ( أ )','الثاني (أ)','فني طباعه وتصوير','2|ا',0),
  ('rep',494,'الفنية','الفنون والعمارة','فني عمارة ثان ( أ )','الثاني (أ)','فني عماره','2|ا',5),
  ('rep',496,'الفنية','الفنون والعمارة','فني صيانة اثاث ثان ( ب )','الثاني (ب)','فني صيانه اثاث','2|ب',1),
  ('rep',497,'الفنية','الفنون والعمارة','فني خطوط ثان ( ب )','الثاني (ب)','فني خطوط','2|ب',1),
  ('rep',498,'الفنية','الفنون والعمارة','فني طباعة وتصوير ثان ( ب )','الثاني (ب)','فني طباعه وتصوير','2|ب',1),
  ('rep',499,'الفنية','الفنون والعمارة','فني عمارة ثان ( ب )','الثاني (ب)','فني عماره','2|ب',7),
  ('rep',500,'الفنية','الفنون والعمارة','فني زخرفة ثان ( ب )','الثاني (ب)','فني زخرفه','2|ب',6),
  ('rep',502,'الفنية','الفنون والعمارة','فني خطوط ثالث ( أ )','الثالث (أ)','فني خطوط','3|ا',3),
  ('rep',503,'الفنية','الفنون والعمارة','فنى صيانه اثاث ثالث ( أ )','الثالث (أ)','فني صيانه اثاث','3|ا',0),
  ('rep',504,'الفنية','الفنون والعمارة','فني عمارة ثالث ( أ )','الثالث (أ)','فني عماره','3|ا',3),
  ('rep',505,'الفنية','الفنون والعمارة','فني زخرفة ثالث ( أ )','الثالث (أ)','فني زخرفه','3|ا',3),
  ('rep',507,'الفنية','الفنون والعمارة','فني عمارة ثالث ( ب )','الثالث (ب)','فني عماره','3|ب',2),
  ('rep',508,'الفنية','الفنون والعمارة','فني زخرفة ثالث ( ب )','الثالث (ب)','فني زخرفه','3|ب',1),
  ('rep',510,'الفنية','الفنون والعمارة','فني خطوط رابع ( أ )','الرابع (أ)','فني خطوط','4|ا',1),
  ('rep',511,'الفنية','الفنون والعمارة','فني عمارة رابع ( أ )','الرابع (أ)','فني عماره','4|ا',2),
  ('rep',513,'الفنية','الفنون والعمارة','فني طباعة رابع ( ب )','الرابع (ب)','فني طباعه','4|ب',1),
  ('rep',516,'الفنية','الهندسة المساعدة','فنى تركيبات الكترونية اول ( أ )','الأول (أ)','فني تركيبات الكترونيه','1|ا',1),
  ('rep',517,'الفنية','الهندسة المساعدة','فنى تشغيل وصيانة اجهزه ومعدات اول ( أ )','الأول (أ)','فني تشغيل وصيانه اجهزه ومعدات','1|ا',24),
  ('rep',518,'الفنية','الهندسة المساعدة','فنى تكييف وتبريد اول ( أ )','الأول (أ)','فني تكييف وتبريد','1|ا',2),
  ('rep',519,'الفنية','الهندسة المساعدة','فنى حداده اول ( أ )','الأول (أ)','فني حداده','1|ا',1),
  ('rep',520,'الفنية','الهندسة المساعدة','فنى سيارات اول ( أ )','الأول (أ)','فني سيارات','1|ا',3),
  ('rep',521,'الفنية','الهندسة المساعدة','فنى كهرباء اول ( أ )','الأول (أ)','فني كهرباء','1|ا',20),
  ('rep',522,'الفنية','الهندسة المساعدة','فنى لحام اول ( أ )','الأول (أ)','فني لحام','1|ا',2),
  ('rep',523,'الفنية','الهندسة المساعدة','فنى مخازن اول ( أ )','الأول (أ)','فني مخازن','1|ا',3),
  ('rep',524,'الفنية','الهندسة المساعدة','فنى منسوجات اول ( أ )','الأول (أ)','فني منسوجات','1|ا',2),
  ('rep',525,'الفنية','الهندسة المساعدة','فنى ميكانيكا اول ( أ )','الأول (أ)','فني ميكانيكا','1|ا',18),
  ('rep',526,'الفنية','الهندسة المساعدة','مدرس عملى اجهزة دقبقه اول ( أ )','الأول (أ)','مدرس عملي اجهزه دقبقه','1|ا',1),
  ('rep',527,'الفنية','الهندسة المساعدة','مدرس عملى كهرباء اول ( أ )','الأول (أ)','مدرس عملي كهرباء','1|ا',2),
  ('rep',529,'الفنية','الهندسة المساعدة','فنى تشغيل وصيانة اجهزه ومعدات اول ( ب )','الأول (ب)','فني تشغيل وصيانه اجهزه ومعدات','1|ب',5),
  ('rep',530,'الفنية','الهندسة المساعدة','فنى سيارات اول ( ب )','الأول (ب)','فني سيارات','1|ب',5),
  ('rep',531,'الفنية','الهندسة المساعدة','فنى مخازن اول ( ب )','الأول (ب)','فني مخازن','1|ب',8),
  ('rep',532,'الفنية','الهندسة المساعدة','فنى منسوجات اول ( ب )','الأول (ب)','فني منسوجات','1|ب',1),
  ('rep',533,'الفنية','الهندسة المساعدة','فنى ميكانيكا اول ( ب )','الأول (ب)','فني ميكانيكا','1|ب',1),
  ('rep',535,'الفنية','الهندسة المساعدة','فنى تشغل و صيانه اجهزه و معدات ثان ( أ )','الثاني (أ)','فني تشغل و صيانه اجهزه و معدات','2|ا',43),
  ('rep',536,'الفنية','الهندسة المساعدة','فنى سيارات ثان ( أ )','الثاني (أ)','فني سيارات','2|ا',3),
  ('rep',537,'الفنية','الهندسة المساعدة','فنى كهرباء ثان ( أ )','الثاني (أ)','فني كهرباء','2|ا',6),
  ('rep',538,'الفنية','الهندسة المساعدة','فنى مخازن ثان ( أ )','الثاني (أ)','فني مخازن','2|ا',31),
  ('rep',539,'الفنية','الهندسة المساعدة','فنى ميكانيكا ثان ( أ )','الثاني (أ)','فني ميكانيكا','2|ا',14),
  ('rep',541,'الفنية','الهندسة المساعدة','فنى تشغيل وصيانة اجهزه ومعدات ثان ( ب )','الثاني (ب)','فني تشغيل وصيانه اجهزه ومعدات','2|ب',36),
  ('rep',542,'الفنية','الهندسة المساعدة','فنى سيارات ثان ( ب )','الثاني (ب)','فني سيارات','2|ب',3),
  ('rep',543,'الفنية','الهندسة المساعدة','فنى كهرباء ثان ( ب )','الثاني (ب)','فني كهرباء','2|ب',2),
  ('rep',544,'الفنية','الهندسة المساعدة','فنى مخازن ثان ( ب )','الثاني (ب)','فني مخازن','2|ب',3),
  ('rep',545,'الفنية','الهندسة المساعدة','فنى منسوجات ثان ( ب )','الثاني (ب)','فني منسوجات','2|ب',2),
  ('rep',546,'الفنية','الهندسة المساعدة','فنى ميكانيكا ثان ( ب )','الثاني (ب)','فني ميكانيكا','2|ب',3),
  ('rep',548,'الفنية','الهندسة المساعدة','فنى تشغيل وصيانة اجهزه ومعدات ثالث ( أ )','الثالث (أ)','فني تشغيل وصيانه اجهزه ومعدات','3|ا',7),
  ('rep',549,'الفنية','الهندسة المساعدة','فنى خراطه ثالث ( أ )','الثالث (أ)','فني خراطه','3|ا',1),
  ('rep',550,'الفنية','الهندسة المساعدة','فنى مخازن ثالث ( أ )','الثالث (أ)','فني مخازن','3|ا',0),
  ('rep',551,'الفنية','الهندسة المساعدة','فنى سيارات ثالث ( أ )','الثالث (أ)','فني سيارات','3|ا',1),
  ('rep',552,'الفنية','الهندسة المساعدة','فنى كهرباء ثالث ( أ )','الثالث (أ)','فني كهرباء','3|ا',1),
  ('rep',553,'الفنية','الهندسة المساعدة','فنى منسوجات ثالث ( أ )','الثالث (أ)','فني منسوجات','3|ا',3),
  ('rep',554,'الفنية','الهندسة المساعدة','فنى ميكانيكا ثالث ( أ )','الثالث (أ)','فني ميكانيكا','3|ا',3),
  ('rep',555,'الفنية','الهندسة المساعدة','مدرب فنى ثالث ( أ )','الثالث (أ)','مدرب فني','3|ا',1),
  ('rep',557,'الفنية','الهندسة المساعدة','فنى تشغيل وصيانة اجهزه ومعدات ثالث ( ب )','الثالث (ب)','فني تشغيل وصيانه اجهزه ومعدات','3|ب',3),
  ('rep',558,'الفنية','الهندسة المساعدة','فنى سيارات ثالث ( ب )','الثالث (ب)','فني سيارات','3|ب',1),
  ('rep',559,'الفنية','الهندسة المساعدة','فنى مخازن ثالث ( ب )','الثالث (ب)','فني مخازن','3|ب',0),
  ('rep',561,'الفنية','الهندسة المساعدة','فنى كهرباء ثالث ( ج )','الثالث (ج)','فني كهرباء','3|ج',1),
  ('rep',562,'الفنية','الهندسة المساعدة','فنى منسوجات ثالث ( ج )','الثالث (ج)','فني منسوجات','3|ج',1),
  ('rep',563,'الفنية','الهندسة المساعدة','فنى ميكانيكا ثالث ( ج )','الثالث (ج)','فني ميكانيكا','3|ج',1),
  ('rep',565,'الفنية','الهندسة المساعدة','فنى تكييف وتبريد رابع ( أ )','الرابع (أ)','فني تكييف وتبريد','4|ا',1),
  ('rep',566,'الفنية','الهندسة المساعدة','فنى سيارات رابع ( أ )','الرابع (أ)','فني سيارات','4|ا',0),
  ('rep',567,'الفنية','الهندسة المساعدة','فنى ميكانبكا رابع ( أ )','الرابع (أ)','فني ميكانبكا','4|ا',1),
  ('rep',568,'الفنية','الهندسة المساعدة','فنى منسوجات رابع ( أ )','الرابع (أ)','فني منسوجات','4|ا',1),
  ('rep',569,'الفنية','الهندسة المساعدة','فني تشغيل وصيانة اجهزة ومعدات رابع ( أ )','الرابع (أ)','فني تشغيل وصيانه اجهزه ومعدات','4|ا',2),
  ('rep',572,'الفنية','الزراعة والتغذية','فنى تغذيه اول ( أ )','الأول (أ)','فني تغذيه','1|ا',3),
  ('rep',573,'الفنية','الزراعة والتغذية','فنى زراعه اول ( أ )','الأول (أ)','فني زراعه','1|ا',1),
  ('rep',575,'الفنية','الزراعة والتغذية','فنى تغذيه اول ( ب )','الأول (ب)','فني تغذيه','1|ب',19),
  ('rep',576,'الفنية','الزراعة والتغذية','فنى زراعه اول ( ب )','الأول (ب)','فني زراعه','1|ب',1),
  ('rep',578,'الفنية','الزراعة والتغذية','فنى تغذيه ثان ( أ )','الثاني (أ)','فني تغذيه','2|ا',17),
  ('rep',579,'الفنية','الزراعة والتغذية','فنى زراعه ثان ( أ )','الثاني (أ)','فني زراعه','2|ا',1),
  ('rep',581,'الفنية','الزراعة والتغذية','فنى تغذيه ثان ( ب )','الثاني (ب)','فني تغذيه','2|ب',10),
  ('rep',582,'الفنية','الزراعة والتغذية','فنى زراعه ثان ( ب )','الثاني (ب)','فني زراعه','2|ب',3),
  ('rep',584,'الفنية','الزراعة والتغذية','فنى تغذيه ثالث ( أ )','الثالث (أ)','فني تغذيه','3|ا',3),
  ('rep',585,'الفنية','الزراعة والتغذية','فنى زراعه ثالث ( أ )','الثالث (أ)','فني زراعه','3|ا',3),
  ('rep',587,'الفنية','الزراعة والتغذية','فنى تغذيه ثالث ( ب )','الثالث (ب)','فني تغذيه','3|ب',5),
  ('rep',588,'الفنية','الزراعة والتغذية','فنى زراعه ثالث ( ب )','الثالث (ب)','فني زراعه','3|ب',1),
  ('rep',590,'الفنية','الزراعة والتغذية','فنى تغذيه ثالث ( ج )','الثالث (ج)','فني تغذيه','3|ج',18),
  ('rep',591,'الفنية','الزراعة والتغذية','فنى زراعه ثالث ( ج )','الثالث (ج)','فني زراعه','3|ج',5),
  ('rep',593,'الفنية','الزراعة والتغذية','فنى تغذيه رابع ( أ )','الرابع (أ)','فني تغذيه','4|ا',8),
  ('rep',594,'الفنية','الزراعة والتغذية','فنى زراعه رابع ( أ )','الرابع (أ)','فني زراعه','4|ا',0),
  ('rep',596,'الفنية','الزراعة والتغذية','فنى تغذيه رابع ( ب )','الرابع (ب)','فني تغذيه','4|ب',0),
  ('rep',597,'الفنية','الزراعة والتغذية','فنى زراعه رابع ( ب )','الرابع (ب)','فني زراعه','4|ب',0),
  ('rep',600,'الفنية','التمريض والصحة العامه','كبير فنيين تمريض وصحه عامه','مدير عام','كبير فنيين تمريض وصحه عامه','',0),
  ('rep',602,'الفنية','النمريض والصحه والعامه','فنى اشعه اول (ب)','الأول (ب)','فني اشعه','1|ب',2),
  ('rep',603,'الفنية','النمريض والصحه والعامه','مرافب صحى اول (ب)','الأول (ب)','مرافب صحي','1|ب',0),
  ('rep',604,'الفنية','النمريض والصحه والعامه','فنى تحليل طبيه اول (ب)','الأول (ب)','فني تحليل طبيه','1|ب',0),
  ('rep',605,'الفنية','النمريض والصحه والعامه','فنى تسجيل طبى واحصاء اول','الأول (ب)','فني تسجيل طبي واحصاء','1|ب',1),
  ('rep',606,'الفنية','النمريض والصحه والعامه','فنى تمريض اول','الأول (ب)','فني تمريض','1|ب',123),
  ('rep',608,'الفنية','النمريض والصحه والعامه','مرافب صحى  ثان ( ب )','الثاني (ب)','مرافب صحي','2|ب',0),
  ('rep',609,'الفنية','النمريض والصحه والعامه','فنى تحليل طبيه  ثان','الثاني (ب)','فني تحليل طبيه','2|ب',0),
  ('rep',610,'الفنية','النمريض والصحه والعامه','فنى اشعه ثان ( ب )','الثاني (ب)','فني اشعه','2|ب',0),
  ('rep',611,'الفنية','النمريض والصحه والعامه','فنى تسجل طبى واحصاء ثان','الثاني (ب)','فني تسجل طبي واحصاء','2|ب',1),
  ('rep',612,'الفنية','النمريض والصحه والعامه','فنى تمريض ثان','الثاني (ب)','فني تمريض','2|ب',14),
  ('rep',614,'الفنية','النمريض والصحه والعامه','فنى اشعه ثالث ( ج )','الثالث (ج)','فني اشعه','3|ج',3),
  ('rep',615,'الفنية','النمريض والصحه والعامه','مراقب صحي ثالث ( ج )','الثالث (ج)','مراقب صحي','3|ج',0),
  ('rep',616,'الفنية','النمريض والصحه والعامه','فنى تحليل طبيه ثالث ( ج )','الثالث (ج)','فني تحليل طبيه','3|ج',0),
  ('rep',617,'الفنية','النمريض والصحه والعامه','فنى تسجل طبى واحصاء ثالث (ج)','الثالث (ج)','فني تسجل طبي واحصاء','3|ج',2),
  ('rep',618,'الفنية','النمريض والصحه والعامه','فنى تمريض ثالث (ج)','الثالث (ج)','فني تمريض','3|ج',36),
  ('rep',620,'الفنية','النمريض والصحه والعامه','فنى اشعه رابع ( ب )','الرابع (ب)','فني اشعه','4|ب',0),
  ('rep',621,'الفنية','النمريض والصحه والعامه','مراقب صحي رابع ( ب )','الرابع (ب)','مراقب صحي','4|ب',0),
  ('rep',622,'الفنية','النمريض والصحه والعامه','فنى تحليل طبيه رابع ( ب )','الرابع (ب)','فني تحليل طبيه','4|ب',0),
  ('rep',623,'الفنية','النمريض والصحه والعامه','فنى تسجل طبى واحصاء رابع ( ب )','الرابع (ب)','فني تسجل طبي واحصاء','4|ب',0),
  ('rep',624,'الفنية','النمريض والصحه والعامه','فنى تمريض رابع ( ب )','الرابع (ب)','فني تمريض','4|ب',6),
  ('rep',627,'الفنية','الهندسه المساعده','فنى صيانة الاجهزة الطبية اول','الأول (ب)','فني صيانه الاجهزه الطبيه','1|ب',3),
  ('rep',629,'الفنية','الهندسه المساعده','فنى صيانة الاجهزة الطبية ثان','الثاني (ب)','فني صيانه الاجهزه الطبيه','2|ب',1),
  ('rep',631,'الفنية','الهندسه المساعده','فنى صيانة الاجهزة الطبية ثالث (ج)','الثالث (ج)','فني صيانه الاجهزه الطبيه','3|ج',4),
  ('rep',633,'الفنية','الهندسية المساعدة','فنى صيانة الاجهزة الطبية رابع','الرابع (ب)','فني صيانه الاجهزه الطبيه','4|ب',8),
  ('rep',636,'الفنية','فني معمل','كبير فنيين معمل','مدير عام','كبير فنيين معمل','',0),
  ('rep',638,'الفنية','فني المعامل','فنى معامل اول','الأول (ب)','فني معامل','1|ب',12),
  ('rep',640,'الفنية','فني المعامل','فنى معامل ثان','الثاني (ب)','فني معامل','2|ب',1),
  ('rep',642,'الفنية','فني المعامل','فنى معامل ثالث','الثالث (ج)','فني معامل','3|ج',10),
  ('rep',644,'الفنية','فني المعامل','فنى معامل رابع','الرابع (ب)','فني معامل','4|ب',0),
  ('rep',647,'الفنية','الخدمات الاجتماعيه','فني اجتماعي اول (أ)','الأول (أ)','فني اجتماعي','1|ا',0),
  ('rep',648,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي اول (أ)','الأول (أ)','مدرب اجتماعي','1|ا',0),
  ('rep',650,'الفنية','الخدمات الاجتماعيه','فني اجتماعي اول ( ب )','الأول (ب)','فني اجتماعي','1|ب',0),
  ('rep',651,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي اول ( ب )','الأول (ب)','مدرب اجتماعي','1|ب',0),
  ('rep',653,'الفنية','الخدمات الاجتماعيه','فني اجتماعي ثان ( أ )','الثاني (أ)','فني اجتماعي','2|ا',0),
  ('rep',654,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي ثان ( أ )','الثاني (أ)','مدرب اجتماعي','2|ا',0),
  ('rep',656,'الفنية','الخدمات الاجتماعيه','فني اجتماعي ثان ( ب )','الثاني (ب)','فني اجتماعي','2|ب',0),
  ('rep',657,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي ثان ( ب )','الثاني (ب)','مدرب اجتماعي','2|ب',0),
  ('rep',659,'الفنية','الخدمات الاجتماعيه','فني اجتماعي ثالث ( أ )','الثالث (أ)','فني اجتماعي','3|ا',0),
  ('rep',660,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي ثالث ( أ )','الثالث (أ)','مدرب اجتماعي','3|ا',0),
  ('rep',662,'الفنية','الخدمات الاجتماعيه','فني اجتماعي ثالث ( ب )','الثالث (ب)','فني اجتماعي','3|ب',0),
  ('rep',663,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي ثالث ( ب )','الثالث (ب)','مدرب اجتماعي','3|ب',0),
  ('rep',665,'الفنية','الخدمات الاجتماعيه','فني اجتماعي ثالث ( ج )','الثالث (ج)','فني اجتماعي','3|ج',0),
  ('rep',666,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي ثالث ( ج )','الثالث (ج)','مدرب اجتماعي','3|ج',0),
  ('rep',668,'الفنية','الخدمات الاجتماعيه','فني اجتماعي رابع ( أ )','الرابع (أ)','فني اجتماعي','4|ا',0),
  ('rep',669,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي رابع ( أ )','الرابع (أ)','مدرب اجتماعي','4|ا',0),
  ('rep',671,'الفنية','الخدمات الاجتماعيه','فني اجتماعي رابع ( ب )','الرابع (ب)','فني اجتماعي','4|ب',0),
  ('rep',672,'الفنية','الخدمات الاجتماعيه','مدرب اجتماعي رابع ( ب )','الرابع (ب)','مدرب اجتماعي','4|ب',0),
  ('rep',675,'الفنية','المكتبيه لغير المؤهلين','كاتب اول ( أ )','الأول (أ)','كاتب','1|ا',0),
  ('rep',676,'الفنية','المكتبيه لغير المؤهلين','كاتب اول ( أ )','الأول (أ)','كاتب','1|ا',0),
  ('rep',678,'الفنية','المكتبيه لغير المؤهلين','كاتب  اول ( ب )','الأول (ب)','كاتب','1|ب',0),
  ('rep',679,'الفنية','المكتبيه لغير المؤهلين','كاتب اول ( ب )','الأول (ب)','كاتب','1|ب',0),
  ('rep',681,'الفنية','المكتبيه لغير المؤهلين','كاتب ثان ( أ )','الثاني (أ)','كاتب','2|ا',0),
  ('rep',682,'الفنية','المكتبيه لغير المؤهلين','كاتب ثان ( أ )','الثاني (أ)','كاتب','2|ا',0),
  ('rep',684,'الفنية','المكتبيه لغير المؤهلين','كاتب ثان ( ب )','الثاني (ب)','كاتب','2|ب',0),
  ('rep',685,'الفنية','المكتبيه لغير المؤهلين','كاتب ثان ( ب )','الثاني (ب)','كاتب','2|ب',0),
  ('rep',687,'الفنية','المكتبيه لغير المؤهلين','كاتب ثالث ( أ )','الثالث (أ)','كاتب','3|ا',0),
  ('rep',688,'الفنية','المكتبيه لغير المؤهلين','كاتب ثالث ( أ )','الثالث (أ)','كاتب','3|ا',0),
  ('rep',690,'الفنية','المكتبيه لغير المؤهلين','كاتب ثالث ( ب )','الثالث (ب)','كاتب','3|ب',0),
  ('rep',691,'الفنية','المكتبيه لغير المؤهلين','كاتب ثالث ( ب )','الثالث (ب)','كاتب','3|ب',0),
  ('rep',693,'الفنية','المكتبيه لغير المؤهلين','كاتب ثالث ( ج )','الثالث (ج)','كاتب','3|ج',0),
  ('rep',694,'الفنية','المكتبيه لغير المؤهلين','كاتب ثالث ( ج )','الثالث (ج)','كاتب','3|ج',0),
  ('rep',696,'الفنية','المكتبيه لغير المؤهلين','كاتب رابع ( أ )','الرابع (أ)','كاتب','4|ا',0),
  ('rep',697,'الفنية','المكتبيه لغير المؤهلين','كاتب رابع ( أ )','الرابع (أ)','كاتب','4|ا',0),
  ('rep',699,'الفنية','المكتبيه لغير المؤهلين','كاتب رابع ( ب )','الرابع (ب)','كاتب','4|ب',0),
  ('rep',700,'الفنية','المكتبيه لغير المؤهلين','كاتب رابع ( ب )','الرابع (ب)','كاتب','4|ب',0),
  ('rep',703,'الفنية','المكتبيه لغير المؤهلين','كاتب خامس( أ )','الخامس (أ)','كاتب','5|ا',0),
  ('rep',704,'الفنية','المكتبيه لغير المؤهلين','كاتب خامس ( أ )','الخامس (أ)','كاتب','5|ا',0),
  ('rep',706,'الفنية','المكتبيه لغير المؤهلين','كاتب خامس ( ب )','الخامس (ب)','كاتب','5|ب',0),
  ('rep',707,'الفنية','المكتبيه لغير المؤهلين','كاتب خامس ( ب )','الخامس (ب)','كاتب','5|ب',0),
  ('rep',710,'الحرفية والخدمة المعاونة','الحرفية ...','ملاحظ حرفيين','الأولى','ملاحظ حرفيين','',0),
  ('rep',712,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى استرجى ثانى ( أ )','الثاني (أ)','حرفي استرجي','2|ا',2),
  ('rep',713,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تجليد ثانى ( أ )','الثاني (أ)','حرفي تجليد','2|ا',0),
  ('rep',714,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سباك صحى ثانى ( أ )','الثاني (أ)','حرفي سباك صحي','2|ا',3),
  ('rep',715,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل بناء ثانى ( أ )','الثاني (أ)','حرفي عامل بناء','2|ا',1),
  ('rep',716,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل بياض  ثانى ( أ )','الثاني (أ)','حرفي عامل بياض','2|ا',2),
  ('rep',717,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل مبيض محاره ثانى ( أ )','الثاني (أ)','حرفي عامل مبيض محاره','2|ا',0),
  ('rep',718,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تنجيد ثانى ( أ )','الثاني (أ)','حرفي عامل تنجيد','2|ا',1),
  ('rep',719,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل حمام سباحة ثانى ( أ )','الثاني (أ)','حرفي عامل حمام سباحه','2|ا',0),
  ('rep',720,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ملاعب ثانى ( أ )','الثاني (أ)','حرفي عامل ملاعب','2|ا',0),
  ('rep',721,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مكوجى ثانى ( أ )','الثاني (أ)','حرفي مكوجي','2|ا',0),
  ('rep',722,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل طباعه ثانى ( أ )','الثاني (أ)','حرفي عامل طباعه','2|ا',3),
  ('rep',723,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى استرجى ثانى ( أ )','الثاني (أ)','حرفي استرجي','2|ا',0),
  ('rep',724,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تشكيل زجاج ثانى ( أ )','الثاني (أ)','حرفي تشكيل زجاج','2|ا',0),
  ('rep',725,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار ثانى  ( أ )','الثاني (أ)','حرفي نجار','2|ا',1),
  ('rep',726,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى ماكينه غسيل ثانى  ( أ )','الثاني (أ)','حرفي ماكينه غسيل','2|ا',0),
  ('rep',727,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار مسلح ثانى ( أ )','الثاني (أ)','حرفي نجار مسلح','2|ا',0),
  ('rep',728,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سروجي ثانى ( أ )','الثاني (أ)','حرفي سروجي','2|ا',0),
  ('rep',729,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صياغه وطباعه منسوجات ثانى ( أ )','الثاني (أ)','حرفي صياغه وطباعه منسوجات','2|ا',0),
  ('rep',730,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى حفر معادن ثانى ( أ )','الثاني (أ)','حرفي حفر معادن','2|ا',0),
  ('rep',731,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى فخار وخزف ثانى ( أ )','الثاني (أ)','حرفي فخار وخزف','2|ا',0),
  ('rep',732,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صب قوالب ثانى ( أ )','الثاني (أ)','حرفي صب قوالب','2|ا',0),
  ('rep',733,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى غطس ثانى ( أ )','الثاني (أ)','حرفي غطس','2|ا',0),
  ('rep',734,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خيام ثانى ( أ )','الثاني (أ)','حرفي عامل خيام','2|ا',0),
  ('rep',735,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تريكو ثانى ( أ )','الثاني (أ)','حرفي تريكو','2|ا',0),
  ('rep',736,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تصوير ثانى ( أ )','الثاني (أ)','حرفي تصوير','2|ا',0),
  ('rep',737,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تطعيم بالصدف ثانى ( أ )','الثاني (أ)','حرفي تطعيم بالصدف','2|ا',0),
  ('rep',738,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سجاد وكليم ثانى ( أ )','الثاني (أ)','حرفي سجاد وكليم','2|ا',0),
  ('rep',739,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار نماذج ثانى ( أ )','الثاني (أ)','حرفي نجار نماذج','2|ا',0),
  ('rep',740,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نحت احجار ثانى ( أ )','الثاني (أ)','حرفي نحت احجار','2|ا',0),
  ('rep',741,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خياطه ثانى ( أ )','الثاني (أ)','حرفي عامل خياطه','2|ا',0),
  ('rep',742,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار اثاث ثانى ( أ )','الثاني (أ)','حرفي نجار اثاث','2|ا',4),
  ('rep',743,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نقاش ثانى ( أ )','الثاني (أ)','حرفي نقاش','2|ا',2),
  ('rep',745,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سباك صحى ثانى  ( ب )','الثاني (ب)','حرفي سباك صحي','2|ب',1),
  ('rep',746,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ماكينه غسيل ثانى  ( ب )','الثاني (ب)','حرفي عامل ماكينه غسيل','2|ب',1),
  ('rep',748,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سباك صحى ثالث ( أ )','الثالث (أ)','حرفي سباك صحي','3|ا',11),
  ('rep',749,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل استرجى ثالث ( أ )','الثالث (أ)','حرفي عامل استرجي','3|ا',1),
  ('rep',750,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تجليد ثالث ( أ )','الثالث (أ)','حرفي عامل تجليد','3|ا',1),
  ('rep',751,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ماكينه غسيل ثالث ( أ )','الثالث (أ)','حرفي عامل ماكينه غسيل','3|ا',2),
  ('rep',752,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجار وعماره ثالث ( أ )','الثالث (أ)','حرفي عامل نجار وعماره','3|ا',5),
  ('rep',753,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجار اثاث ثالث ( أ )','الثالث (أ)','حرفي عامل نجار اثاث','3|ا',0),
  ('rep',754,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نقاش ثالث ( أ )','الثالث (أ)','حرفي عامل نقاش','3|ا',3),
  ('rep',755,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مبيض محارة ثالث ( أ )','الثالث (أ)','حرفي مبيض محاره','3|ا',0),
  ('rep',756,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل بياض ثالث ( أ )','الثالث (أ)','حرفي عامل بياض','3|ا',0),
  ('rep',757,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار مسلح ثالث ( أ )','الثالث (أ)','حرفي نجار مسلح','3|ا',0),
  ('rep',758,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سروجي ثالث ( أ )','الثالث (أ)','حرفي سروجي','3|ا',0),
  ('rep',759,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صياغه وطباعه منسوجات ثالث ( أ )','الثالث (أ)','حرفي صياغه وطباعه منسوجات','3|ا',0),
  ('rep',760,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى حفر معادن ثالث ( أ )','الثالث (أ)','حرفي حفر معادن','3|ا',0),
  ('rep',761,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى فخار وخزف ثالث ( أ )','الثالث (أ)','حرفي فخار وخزف','3|ا',0),
  ('rep',762,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صب قوالب ثالث ( أ )','الثالث (أ)','حرفي صب قوالب','3|ا',0),
  ('rep',763,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى غطس ثالث ( أ )','الثالث (أ)','حرفي غطس','3|ا',0),
  ('rep',764,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خيام ثالث ( أ )','الثالث (أ)','حرفي عامل خيام','3|ا',0),
  ('rep',765,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تريكو ثالث ( أ )','الثالث (أ)','حرفي تريكو','3|ا',0),
  ('rep',766,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تصوير ثالث ( أ )','الثالث (أ)','حرفي تصوير','3|ا',0),
  ('rep',767,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تطعيم بالصدف ثالث ( أ )','الثالث (أ)','حرفي تطعيم بالصدف','3|ا',0),
  ('rep',768,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سجاد وكليم ثالث ( أ )','الثالث (أ)','حرفي سجاد وكليم','3|ا',0),
  ('rep',769,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار نماذج ثالث ( أ )','الثالث (أ)','حرفي نجار نماذج','3|ا',0),
  ('rep',770,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مكوجي ثالث ( أ )','الثالث (أ)','حرفي مكوجي','3|ا',0),
  ('rep',771,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نحت احجار ثالث ( أ )','الثالث (أ)','حرفي نحت احجار','3|ا',0),
  ('rep',772,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خياطه ثالث ( أ )','الثالث (أ)','حرفي عامل خياطه','3|ا',0),
  ('rep',774,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سباك صحى ثالث ( ب )','الثالث (ب)','حرفي سباك صحي','3|ب',1),
  ('rep',775,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تشكيل زجاج ثالث ( ب )','الثالث (ب)','حرفي عامل تشكيل زجاج','3|ب',1),
  ('rep',776,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ملاعب ثالث ( ب )','الثالث (ب)','حرفي عامل ملاعب','3|ب',1),
  ('rep',777,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجار اثاث ثالث ( ب )','الثالث (ب)','حرفي عامل نجار اثاث','3|ب',1),
  ('rep',778,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نقاش ثالث ( ب )','الثالث (ب)','حرفي عامل نقاش','3|ب',0),
  ('rep',779,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجاره وعماره ثالث ( ب )','الثالث (ب)','حرفي عامل نجاره وعماره','3|ب',0),
  ('rep',780,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل استرجي ثالث ( ب )','الثالث (ب)','حرفي عامل استرجي','3|ب',0),
  ('rep',781,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تجليد ثالث ( ب )','الثالث (ب)','حرفي عامل تجليد','3|ب',0),
  ('rep',782,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نحت احجار ثالث ( ب )','الثالث (ب)','حرفي عامل نحت احجار','3|ب',0),
  ('rep',784,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سباك صحى ثالث ( ج )','الثالث (ج)','حرفي سباك صحي','3|ج',5),
  ('rep',785,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نقاش ثالث ( ج )','الثالث (ج)','حرفي نقاش','3|ج',0),
  ('rep',786,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار عماره ثالث ( ج )','الثالث (ج)','حرفي نجار عماره','3|ج',1),
  ('rep',788,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سباك صحى رابع ( أ )','الرابع (أ)','حرفي سباك صحي','4|ا',0),
  ('rep',789,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تشكيل زجاج رابع ( أ )','الرابع (أ)','حرفي عامل تشكيل زجاج','4|ا',0),
  ('rep',790,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ملاعب رابع ( أ )','الرابع (أ)','حرفي عامل ملاعب','4|ا',0),
  ('rep',791,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجار اثاث رابع ( أ )','الرابع (أ)','حرفي عامل نجار اثاث','4|ا',0),
  ('rep',792,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نقاش رابع ( أ )','الرابع (أ)','حرفي عامل نقاش','4|ا',0),
  ('rep',793,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجاره وعماره رابع ( أ )','الرابع (أ)','حرفي عامل نجاره وعماره','4|ا',0),
  ('rep',794,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تجليد رابع ( أ )','الرابع (أ)','حرفي عامل تجليد','4|ا',0),
  ('rep',795,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نحت احجار رابع ( أ )','الرابع (أ)','حرفي عامل نحت احجار','4|ا',0),
  ('rep',796,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مبيض محارة رابع ( أ )','الرابع (أ)','حرفي مبيض محاره','4|ا',0),
  ('rep',797,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل بياض رابع ( أ )','الرابع (أ)','حرفي عامل بياض','4|ا',0),
  ('rep',798,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار مسلح رابع ( أ )','الرابع (أ)','حرفي نجار مسلح','4|ا',0),
  ('rep',799,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سروجي ثالث ( أ )','الرابع (أ)','حرفي سروجي','4|ا',0),
  ('rep',800,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صياغه وطباعه منسوجات رابع ( أ )','الرابع (أ)','حرفي صياغه وطباعه منسوجات','4|ا',0),
  ('rep',801,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى حفر معادن رابع ( أ )','الرابع (أ)','حرفي حفر معادن','4|ا',0),
  ('rep',802,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى فخار وخزف رابع ( أ )','الرابع (أ)','حرفي فخار وخزف','4|ا',0),
  ('rep',803,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صب قوالب رابع ( أ )','الرابع (أ)','حرفي صب قوالب','4|ا',0),
  ('rep',804,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى غطس رابع ( أ )','الرابع (أ)','حرفي غطس','4|ا',0),
  ('rep',805,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خيام رابع ( أ )','الرابع (أ)','حرفي عامل خيام','4|ا',0),
  ('rep',806,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تريكو رابع ( أ )','الرابع (أ)','حرفي تريكو','4|ا',0),
  ('rep',807,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تصوير رابع ( أ )','الرابع (أ)','حرفي تصوير','4|ا',0),
  ('rep',808,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تطعيم بالصدف رابع ( أ )','الرابع (أ)','حرفي تطعيم بالصدف','4|ا',0),
  ('rep',809,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سجاد وكليم رابع ( أ )','الرابع (أ)','حرفي سجاد وكليم','4|ا',0),
  ('rep',810,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مكوجي رابع ( أ )','الرابع (أ)','حرفي مكوجي','4|ا',0),
  ('rep',811,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار نماذج رابع ( أ )','الرابع (أ)','حرفي نجار نماذج','4|ا',0),
  ('rep',812,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خياطه رابع ( أ )','الرابع (أ)','حرفي عامل خياطه','4|ا',0),
  ('rep',814,'الحرفية والخدمة المعاونة','الفنون والعمارة','سباك صحي خامس ( أ )','الخامس (أ)','سباك صحي','5|ا',0),
  ('rep',815,'الحرفية والخدمة المعاونة','الفنون والعمارة','حرفى نقاش خامس ( أ )','الخامس (أ)','حرفي نقاش','5|ا',0),
  ('rep',816,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تشكيل زجاج خامس ( أ )','الخامس (أ)','حرفي عامل تشكيل زجاج','5|ا',0),
  ('rep',817,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ملاعب خامس ( أ )','الخامس (أ)','حرفي عامل ملاعب','5|ا',0),
  ('rep',818,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجار اثاث خامس ( أ )','الخامس (أ)','حرفي عامل نجار اثاث','5|ا',0),
  ('rep',819,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجاره وعماره خامس ( أ )','الخامس (أ)','حرفي عامل نجاره وعماره','5|ا',0),
  ('rep',820,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تجليد خامس ( أ )','الخامس (أ)','حرفي عامل تجليد','5|ا',0),
  ('rep',821,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نحت احجار خامس ( أ )','الخامس (أ)','حرفي عامل نحت احجار','5|ا',0),
  ('rep',822,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مبيض محارة خامس ( أ )','الخامس (أ)','حرفي مبيض محاره','5|ا',0),
  ('rep',823,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل بياض خامس ( أ )','الخامس (أ)','حرفي عامل بياض','5|ا',0),
  ('rep',824,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار مسلح خامس ( أ )','الخامس (أ)','حرفي نجار مسلح','5|ا',0),
  ('rep',825,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سروجي ثالث ( أ )','الخامس (أ)','حرفي سروجي','5|ا',0),
  ('rep',826,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صياغه وطباعه منسوجات خامس ( أ )','الخامس (أ)','حرفي صياغه وطباعه منسوجات','5|ا',0),
  ('rep',827,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى حفر معادن خامس ( أ )','الخامس (أ)','حرفي حفر معادن','5|ا',0),
  ('rep',828,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى فخار وخزف خامس ( أ )','الخامس (أ)','حرفي فخار وخزف','5|ا',0),
  ('rep',829,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صب قوالب خامس ( أ )','الخامس (أ)','حرفي صب قوالب','5|ا',0),
  ('rep',830,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى غطس خامس ( أ )','الخامس (أ)','حرفي غطس','5|ا',0),
  ('rep',831,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خيام خامس ( أ )','الخامس (أ)','حرفي عامل خيام','5|ا',0),
  ('rep',832,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تريكو خامس ( أ )','الخامس (أ)','حرفي تريكو','5|ا',0),
  ('rep',833,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مكوجي خامس ( أ )','الخامس (أ)','حرفي مكوجي','5|ا',0),
  ('rep',834,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تصوير خامس ( أ )','الخامس (أ)','حرفي تصوير','5|ا',0),
  ('rep',835,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تطعيم بالصدف خامس ( أ )','الخامس (أ)','حرفي تطعيم بالصدف','5|ا',0),
  ('rep',836,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سجاد وكليم خامس ( أ )','الخامس (أ)','حرفي سجاد وكليم','5|ا',0),
  ('rep',837,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار نماذج خامس ( أ )','الخامس (أ)','حرفي نجار نماذج','5|ا',0),
  ('rep',838,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خياطه خامس ( أ )','الخامس (أ)','حرفي عامل خياطه','5|ا',0),
  ('rep',840,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مساعد سباك صحى سادس ( أ )','السادس (أ)','حرفي مساعد سباك صحي','6|ا',1),
  ('rep',841,'الحرفية والخدمة المعاونة','الفنون والعمارة','حرفى نقاش سادس ( أ )','السادس (أ)','حرفي نقاش','6|ا',0),
  ('rep',842,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تشكيل زجاج سادس ( أ )','السادس (أ)','حرفي عامل تشكيل زجاج','6|ا',0),
  ('rep',843,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل ملاعب سادس ( أ )','السادس (أ)','حرفي عامل ملاعب','6|ا',0),
  ('rep',844,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجار اثاث سادس ( أ )','السادس (أ)','حرفي عامل نجار اثاث','6|ا',0),
  ('rep',845,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نجاره وعماره سادس ( أ )','السادس (أ)','حرفي عامل نجاره وعماره','6|ا',0),
  ('rep',846,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل تجليد سادس ( أ )','السادس (أ)','حرفي عامل تجليد','6|ا',0),
  ('rep',847,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل نحت احجار سادس ( أ )','السادس (أ)','حرفي عامل نحت احجار','6|ا',0),
  ('rep',848,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مبيض محارة سادس ( أ )','السادس (أ)','حرفي مبيض محاره','6|ا',0),
  ('rep',849,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل بياض سادس ( أ )','السادس (أ)','حرفي عامل بياض','6|ا',0),
  ('rep',850,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار مسلح سادس ( أ )','السادس (أ)','حرفي نجار مسلح','6|ا',0),
  ('rep',851,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سروجي سادس ( أ )','السادس (أ)','حرفي سروجي','6|ا',0),
  ('rep',852,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صياغه وطباعه منسوجات سادس ( أ )','السادس (أ)','حرفي صياغه وطباعه منسوجات','6|ا',0),
  ('rep',853,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى حفر معادن سادس ( أ )','السادس (أ)','حرفي حفر معادن','6|ا',0),
  ('rep',854,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى فخار وخزف سادس ( أ )','السادس (أ)','حرفي فخار وخزف','6|ا',0),
  ('rep',855,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى صب قوالب سادس ( أ )','السادس (أ)','حرفي صب قوالب','6|ا',0),
  ('rep',856,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى مكوجي سادس ( أ )','السادس (أ)','حرفي مكوجي','6|ا',0),
  ('rep',857,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى غطس سادس ( أ )','السادس (أ)','حرفي غطس','6|ا',0),
  ('rep',858,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خيام سادس ( أ )','السادس (أ)','حرفي عامل خيام','6|ا',0),
  ('rep',859,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تريكو سادس ( أ )','السادس (أ)','حرفي تريكو','6|ا',0),
  ('rep',860,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تصوير سادس ( أ )','السادس (أ)','حرفي تصوير','6|ا',0),
  ('rep',861,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى تطعيم بالصدف سادس ( أ )','السادس (أ)','حرفي تطعيم بالصدف','6|ا',0),
  ('rep',862,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى سجاد وكليم سادس ( أ )','السادس (أ)','حرفي سجاد وكليم','6|ا',0),
  ('rep',863,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى نجار نماذج سادس ( أ )','السادس (أ)','حرفي نجار نماذج','6|ا',0),
  ('rep',864,'الحرفية والخدمة المعاونة','الفنون و العماره','حرفى عامل خياطه سادس ( أ )','السادس (أ)','حرفي عامل خياطه','6|ا',0),
  ('rep',866,'الحرفية والخدمة المعاونة','الفنون و العماره','مساعد سباك صحى سادس ( ب )','السادس (ب)','مساعد سباك صحي','6|ب',1),
  ('rep',869,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستانى ثانى ( أ )','الثاني (أ)','حرفي بستاني','2|ا',7),
  ('rep',870,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ ثانى ( أ )','الثاني (أ)','حرفي طباخ','2|ا',3),
  ('rep',871,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى عامل معمل ثانى ( أ )','الثاني (أ)','حرفي عامل معمل','2|ا',0),
  ('rep',872,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى خباز ثانى ( أ )','الثاني (أ)','حرفي خباز','2|ا',0),
  ('rep',874,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستانى ثانى ( ب )','الثاني (ب)','حرفي بستاني','2|ب',4),
  ('rep',875,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ ثانى ( ب )','الثاني (ب)','حرفي طباخ','2|ب',2),
  ('rep',877,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستاني ثالث ( أ )','الثالث (أ)','حرفي بستاني','3|ا',7),
  ('rep',878,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ ثالث ( أ )','الثالث (أ)','حرفي طباخ','3|ا',3),
  ('rep',879,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى عامل معمل ثالث ( أ )','الثالث (أ)','حرفي عامل معمل','3|ا',0),
  ('rep',880,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى خباز ثالث ( أ )','الثالث (أ)','حرفي خباز','3|ا',0),
  ('rep',882,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ ثالث ( ب )','الثالث (ب)','حرفي طباخ','3|ب',2),
  ('rep',884,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستانى ثالث ( ج )','الثالث (ج)','حرفي بستاني','3|ج',2),
  ('rep',886,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستانى رابع ( أ )','الرابع (أ)','حرفي بستاني','4|ا',2),
  ('rep',887,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ رابع ( أ )','الرابع (أ)','حرفي طباخ','4|ا',0),
  ('rep',888,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى عامل معمل رابع ( أ )','الرابع (أ)','حرفي عامل معمل','4|ا',0),
  ('rep',889,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى خباز رابع ( أ )','الرابع (أ)','حرفي خباز','4|ا',0),
  ('rep',891,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستاني خامس ( أ )','الخامس (أ)','حرفي بستاني','5|ا',0),
  ('rep',892,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ خامس ( أ )','الخامس (أ)','حرفي طباخ','5|ا',0),
  ('rep',893,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى عامل معمل خامس ( أ )','الخامس (أ)','حرفي عامل معمل','5|ا',0),
  ('rep',894,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى خباز خامس ( أ )','الخامس (أ)','حرفي خباز','5|ا',0),
  ('rep',896,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى بستاني سادس ( أ )','السادس (أ)','حرفي بستاني','6|ا',0),
  ('rep',897,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى طباخ سادس ( أ )','السادس (أ)','حرفي طباخ','6|ا',0),
  ('rep',898,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى عامل معمل سادس ( أ )','السادس (أ)','حرفي عامل معمل','6|ا',0),
  ('rep',899,'الحرفية والخدمة المعاونة','الزراعه و التغذيه','حرفى خباز سادس ( أ )','السادس (أ)','حرفي خباز','6|ا',0),
  ('rep',902,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى خراط ثانى ( أ )','الثاني (أ)','حرفي خراط','2|ا',1),
  ('rep',903,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى حداد ثانى ( أ )','الثاني (أ)','حرفي حداد','2|ا',0),
  ('rep',904,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى براد ثانى ( أ )','الثاني (أ)','حرفي براد','2|ا',0),
  ('rep',905,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى  فريزه  ثانى ( أ )','الثاني (أ)','حرفي فريزه','2|ا',0),
  ('rep',906,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى مصعد ثانى ( أ )','الثاني (أ)','حرفي مصعد','2|ا',0),
  ('rep',907,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل لحام ثانى ( أ )','الثاني (أ)','حرفي عامل لحام','2|ا',2),
  ('rep',908,'الحرفية والخدمة المعاونة','الورش و الالات','حرفي عامل صيانه اله كاتبه ثانى ( أ )','الثاني (أ)','حرفي عامل صيانه اله كاتبه','2|ا',0),
  ('rep',909,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل نسيج ثانى ( أ )','الثاني (أ)','حرفي عامل نسيج','2|ا',1),
  ('rep',910,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى كهربائى ثانى ( أ )','الثاني (أ)','حرفي كهربايي','2|ا',4),
  ('rep',911,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى سمكري ثانى ( أ )','الثاني (أ)','حرفي سمكري','2|ا',0),
  ('rep',912,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى ميكانيكى ثانى ( أ )','الثاني (أ)','حرفي ميكانيكي','2|ا',3),
  ('rep',914,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى براد ثالث ( أ )','الثالث (أ)','حرفي براد','3|ا',1),
  ('rep',915,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل لحام ثالث ( أ )','الثالث (أ)','حرفي عامل لحام','3|ا',1),
  ('rep',916,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل مصعد ثالث ( أ )','الثالث (أ)','حرفي عامل مصعد','3|ا',0),
  ('rep',917,'الحرفية والخدمة المعاونة','الورش و الالات','حرفي عامل صيانه اله كاتبه  ثالث ( أ )','الثالث (أ)','حرفي عامل صيانه اله كاتبه','3|ا',0),
  ('rep',918,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل فريزه ثالث ( أ )','الثالث (أ)','حرفي عامل فريزه','3|ا',1),
  ('rep',919,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل نسيج ثالث ( أ )','الثالث (أ)','حرفي عامل نسيج','3|ا',0),
  ('rep',920,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى كهرباء ثالث ( أ )','الثالث (أ)','حرفي كهرباء','3|ا',9),
  ('rep',921,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى ميكانيكى ثالث ( أ )','الثالث (أ)','حرفي ميكانيكي','3|ا',2),
  ('rep',923,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى كهرباء ثالث ( ب )','الثالث (ب)','حرفي كهرباء','3|ب',1),
  ('rep',924,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى لحام ثالث ( ب )','الثالث (ب)','حرفي لحام','3|ب',1),
  ('rep',925,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى خراط ثالث ( ب )','الثالث (ب)','حرفي خراط','3|ب',0),
  ('rep',926,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى حداد ثالث ( ب )','الثالث (ب)','حرفي حداد','3|ب',0),
  ('rep',927,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى براد ثالث ( ب )','الثالث (ب)','حرفي براد','3|ب',0),
  ('rep',928,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى  فريزه  ثالث ( ب )','الثالث (ب)','حرفي فريزه','3|ب',0),
  ('rep',929,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى مصعد ثالث ( ب )','الثالث (ب)','حرفي مصعد','3|ب',0),
  ('rep',930,'الحرفية والخدمة المعاونة','الورش و الالات','حرفي عامل صيانه اله كاتبه ثالث ( ب )','الثالث (ب)','حرفي عامل صيانه اله كاتبه','3|ب',0),
  ('rep',931,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل نسيج ثالث ( ب )','الثالث (ب)','حرفي عامل نسيج','3|ب',0),
  ('rep',932,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى سمكري ثالث ( ب )','الثالث (ب)','حرفي سمكري','3|ب',0),
  ('rep',933,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى ميكانيكى ثالث ( ب )','الثالث (ب)','حرفي ميكانيكي','3|ب',0),
  ('rep',935,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى كهربائى ثالث ( ج )','الثالث (ج)','حرفي كهربايي','3|ج',2),
  ('rep',937,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى خراط رابع ( أ )','الرابع (أ)','حرفي خراط','4|ا',0),
  ('rep',938,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى حداد رابع ( أ )','الرابع (أ)','حرفي حداد','4|ا',0),
  ('rep',939,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى براد رابع ( أ )','الرابع (أ)','حرفي براد','4|ا',0),
  ('rep',940,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى  فريزه  رابع ( أ )','الرابع (أ)','حرفي فريزه','4|ا',0),
  ('rep',941,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى مصعد رابع ( أ )','الرابع (أ)','حرفي مصعد','4|ا',0),
  ('rep',942,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل لحام رابع ( أ )','الرابع (أ)','حرفي عامل لحام','4|ا',0),
  ('rep',943,'الحرفية والخدمة المعاونة','الورش و الالات','حرفي عامل صيانه اله كاتبه رابع ( أ )','الرابع (أ)','حرفي عامل صيانه اله كاتبه','4|ا',0),
  ('rep',944,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل نسيج رابع ( أ )','الرابع (أ)','حرفي عامل نسيج','4|ا',0),
  ('rep',945,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى سمكري رابع ( أ )','الرابع (أ)','حرفي سمكري','4|ا',0),
  ('rep',946,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى ميكانيكى رابع ( أ )','الرابع (أ)','حرفي ميكانيكي','4|ا',0),
  ('rep',947,'الحرفية والخدمة المعاونة','الورش و الالات','كهربائى رابع ( أ )','الرابع (أ)','كهربايي','4|ا',0),
  ('rep',949,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى خراط خامس ( أ )','الخامس (أ)','حرفي خراط','5|ا',0),
  ('rep',950,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى حداد خامس ( أ )','الخامس (أ)','حرفي حداد','5|ا',0),
  ('rep',951,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى براد خامس ( أ )','الخامس (أ)','حرفي براد','5|ا',0),
  ('rep',952,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى  فريزه  خامس ( أ )','الخامس (أ)','حرفي فريزه','5|ا',0),
  ('rep',953,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى مصعد خامس ( أ )','الخامس (أ)','حرفي مصعد','5|ا',0),
  ('rep',954,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل لحام خامس ( أ )','الخامس (أ)','حرفي عامل لحام','5|ا',0),
  ('rep',955,'الحرفية والخدمة المعاونة','الورش و الالات','حرفي عامل صيانه اله كاتبه خامس ( أ )','الخامس (أ)','حرفي عامل صيانه اله كاتبه','5|ا',0),
  ('rep',956,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل نسيج خامس ( أ )','الخامس (أ)','حرفي عامل نسيج','5|ا',0),
  ('rep',957,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى سمكري خامس ( أ )','الخامس (أ)','حرفي سمكري','5|ا',0),
  ('rep',958,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى ميكانيكى خامس ( أ )','الخامس (أ)','حرفي ميكانيكي','5|ا',0),
  ('rep',959,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى كهرباء خامس ( أ )','الخامس (أ)','حرفي كهرباء','5|ا',0),
  ('rep',961,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى خراط سادس ( أ )','السادس (أ)','حرفي خراط','6|ا',0),
  ('rep',962,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى حداد سادس ( أ )','السادس (أ)','حرفي حداد','6|ا',0),
  ('rep',963,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى براد سادس ( أ )','السادس (أ)','حرفي براد','6|ا',0),
  ('rep',964,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى  فريزه  سادس ( أ )','السادس (أ)','حرفي فريزه','6|ا',0),
  ('rep',965,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى مصعد سادس ( أ )','السادس (أ)','حرفي مصعد','6|ا',0),
  ('rep',966,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل لحام سادس ( أ )','السادس (أ)','حرفي عامل لحام','6|ا',0),
  ('rep',967,'الحرفية والخدمة المعاونة','الورش و الالات','حرفي عامل صيانه اله كاتبه سادس ( أ )','السادس (أ)','حرفي عامل صيانه اله كاتبه','6|ا',0),
  ('rep',968,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى عامل نسيج سادس ( أ )','السادس (أ)','حرفي عامل نسيج','6|ا',0),
  ('rep',969,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى سمكري سادس ( أ )','السادس (أ)','حرفي سمكري','6|ا',0),
  ('rep',970,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى كهرباء سادس ( أ )','السادس (أ)','حرفي كهرباء','6|ا',0),
  ('rep',971,'الحرفية والخدمة المعاونة','الورش و الالات','حرفى ميكانيكا سيارات سادس ( أ )','السادس (أ)','حرفي ميكانيكا سيارات','6|ا',0),
  ('rep',974,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات ثانى ( أ )','الثاني (أ)','حرفي سايق سيارات','2|ا',13),
  ('rep',975,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى كهربائي  سيارات ثانى ( أ )','الثاني (أ)','حرفي كهربايي سيارات','2|ا',0),
  ('rep',976,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى عامل تليفون ثانى ( أ )','الثاني (أ)','حرفي عامل تليفون','2|ا',6),
  ('rep',977,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى ميكانيكى سيارات ثانى ( أ )','الثاني (أ)','حرفي ميكانيكي سيارات','2|ا',2),
  ('rep',978,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق موتسيكل ثانى ( أ )','الثاني (أ)','حرفي سايق موتسيكل','2|ا',0),
  ('rep',979,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق جرارات ثانى ( أ )','الثاني (أ)','حرفي سايق جرارات','2|ا',0),
  ('rep',981,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات ثانى ( ب )','الثاني (ب)','حرفي سايق سيارات','2|ب',4),
  ('rep',983,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات ثالث ( أ )','الثالث (أ)','حرفي سايق سيارات','3|ا',5),
  ('rep',984,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى عامل تليفون ثالث ( أ )','الثالث (أ)','حرفي عامل تليفون','3|ا',0),
  ('rep',985,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سمكري سيارات ثالث ( أ )','الثالث (أ)','حرفي سمكري سيارات','3|ا',2),
  ('rep',986,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى كهربائي سيارات ثالث ( أ )','الثالث (أ)','حرفي كهربايي سيارات','3|ا',2),
  ('rep',987,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى ميكانيكي سيارات ثالث ( أ )','الثالث (أ)','حرفي ميكانيكي سيارات','3|ا',6),
  ('rep',988,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق موتسيكل ثالث ( أ )','الثالث (أ)','حرفي سايق موتسيكل','3|ا',0),
  ('rep',989,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق جرارات ثالث ( أ )','الثالث (أ)','حرفي سايق جرارات','3|ا',0),
  ('rep',991,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات ثالث ( ج )','الثالث (ج)','حرفي سايق سيارات','3|ج',1),
  ('rep',993,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى عامل تليفون رابع ( أ )','الرابع (أ)','حرفي عامل تليفون','4|ا',0),
  ('rep',994,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى ميكانيكي سيارات رابع ( أ )','الرابع (أ)','حرفي ميكانيكي سيارات','4|ا',0),
  ('rep',995,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات رابع ( أ )','الرابع (أ)','حرفي سايق سيارات','4|ا',0),
  ('rep',996,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سمكري سيارات رابع ( أ )','الرابع (أ)','حرفي سمكري سيارات','4|ا',0),
  ('rep',997,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى كهربائي سيارات رابع ( أ )','الرابع (أ)','حرفي كهربايي سيارات','4|ا',0),
  ('rep',998,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق موتسيكل رابع ( أ )','الرابع (أ)','حرفي سايق موتسيكل','4|ا',0),
  ('rep',999,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق جرارات رابع ( أ )','الرابع (أ)','حرفي سايق جرارات','4|ا',0),
  ('rep',1001,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى ميكانيكي سيارات خامس ( أ )','الخامس (أ)','حرفي ميكانيكي سيارات','5|ا',0),
  ('rep',1002,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات خامس ( أ )','الخامس (أ)','حرفي سايق سيارات','5|ا',0),
  ('rep',1003,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى عامل تليفون خامس ( أ )','الخامس (أ)','حرفي عامل تليفون','5|ا',0),
  ('rep',1004,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سمكري سيارات خامس ( أ )','الخامس (أ)','حرفي سمكري سيارات','5|ا',0),
  ('rep',1005,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى كهربائي سيارات خامس ( أ )','الخامس (أ)','حرفي كهربايي سيارات','5|ا',0),
  ('rep',1006,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق موتسيكل خامس ( أ )','الخامس (أ)','حرفي سايق موتسيكل','5|ا',0),
  ('rep',1007,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق جرارات خامس ( أ )','الخامس (أ)','حرفي سايق جرارات','5|ا',0),
  ('rep',1009,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى ميكانيكي سيارات سادس ( أ )','السادس (أ)','حرفي ميكانيكي سيارات','6|ا',0),
  ('rep',1010,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق سيارات سادس ( أ )','السادس (أ)','حرفي سايق سيارات','6|ا',0),
  ('rep',1011,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى عامل تليفون سادس ( أ )','السادس (أ)','حرفي عامل تليفون','6|ا',0),
  ('rep',1012,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سمكري سيارات سادس ( أ )','السادس (أ)','حرفي سمكري سيارات','6|ا',0),
  ('rep',1013,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى كهربائي سيارات سادس ( أ )','السادس (أ)','حرفي كهربايي سيارات','6|ا',0),
  ('rep',1014,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق موتسيكل سادس ( أ )','السادس (أ)','حرفي سايق موتسيكل','6|ا',0),
  ('rep',1015,'الحرفية والخدمة المعاونة','الحركه والتقل','حرفى سائق جرارات سادس ( أ )','السادس (أ)','حرفي سايق جرارات','6|ا',0),
  ('rep',1018,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض ثانى ( أ )','الثاني (أ)','ممرض','2|ا',7),
  ('rep',1020,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض ثانى ( ب )','الثاني (ب)','ممرض','2|ب',4),
  ('rep',1022,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض ثالث ( أ )','الثالث (أ)','ممرض','3|ا',7),
  ('rep',1024,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض ثالث ( ب )','الثالث (ب)','ممرض','3|ب',2),
  ('rep',1026,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض ثالث ( ج )','الثالث (ج)','ممرض','3|ج',2),
  ('rep',1028,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض رابع ( أ )','الرابع (أ)','ممرض','4|ا',2),
  ('rep',1030,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض خامس ( أ )','الخامس (أ)','ممرض','5|ا',0),
  ('rep',1032,'الحرفية والخدمة المعاونة','تمريض وصحه عامه','ممرض سادس ( أ )','السادس (أ)','ممرض','6|ا',0),
  ('rep',1035,'الحرفية والخدمة المعاونة','الخدمات المعاونة','سفرجى ثالث ( أ )','الثالث (أ)','سفرجي','3|ا',2),
  ('rep',1036,'الحرفية والخدمة المعاونة','الخدمات المعاونة','عتال ثالث ( أ )','الثالث (أ)','عتال','3|ا',0),
  ('rep',1037,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه ثالث ( أ )','الثالث (أ)','معاون خدمه','3|ا',222),
  ('rep',1038,'الحرفية والخدمة المعاونة','الخدمات المعاونة','حارس امن ثالث ( أ )','الثالث (أ)','حارس امن','3|ا',0),
  ('rep',1040,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه ثالث ( ب )','الثالث (ب)','معاون خدمه','3|ب',8),
  ('rep',1042,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه ثالث ( ج )','الثالث (ج)','معاون خدمه','3|ج',149),
  ('rep',1044,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه رابع ( أ )','الرابع (أ)','معاون خدمه','4|ا',52),
  ('rep',1045,'الحرفية والخدمة المعاونة','الخدمات المعاونة','سفرجى رابع ( أ )','الرابع (أ)','سفرجي','4|ا',0),
  ('rep',1046,'الحرفية والخدمة المعاونة','الخدمات المعاونة','عتال رابع ( أ )','الرابع (أ)','عتال','4|ا',0),
  ('rep',1047,'الحرفية والخدمة المعاونة','الخدمات المعاونة','حارس امن رابع ( أ )','الرابع (أ)','حارس امن','4|ا',0),
  ('rep',1049,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه رابع ( ب )','الرابع (ب)','معاون خدمه','4|ب',25),
  ('rep',1051,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه خامس ( أ )','الخامس (أ)','معاون خدمه','5|ا',21),
  ('rep',1052,'الحرفية والخدمة المعاونة','الخدمات المعاونة','سفرجى خامس ( أ )','الخامس (أ)','سفرجي','5|ا',0),
  ('rep',1053,'الحرفية والخدمة المعاونة','الخدمات المعاونة','عتال خامس ( أ )','الخامس (أ)','عتال','5|ا',0),
  ('rep',1054,'الحرفية والخدمة المعاونة','الخدمات المعاونة','حارس امن خامس ( أ )','الخامس (أ)','حارس امن','5|ا',0),
  ('rep',1056,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه خامس ( ب )','الخامس (ب)','معاون خدمه','5|ب',18),
  ('rep',1058,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه سادس ( أ )','السادس (أ)','معاون خدمه','6|ا',6),
  ('rep',1059,'الحرفية والخدمة المعاونة','الخدمات المعاونة','عتال سادس ( أ )','السادس (أ)','عتال','6|ا',0),
  ('rep',1060,'الحرفية والخدمة المعاونة','الخدمات المعاونة','سفرجى سادس ( أ )','السادس (أ)','سفرجي','6|ا',0),
  ('rep',1061,'الحرفية والخدمة المعاونة','الخدمات المعاونة','حارس امن سادس ( أ )','السادس (أ)','حارس امن','6|ا',0),
  ('rep',1063,'الحرفية والخدمة المعاونة','الخدمات المعاونة','معاون خدمه سادس ( ب )','السادس (ب)','معاون خدمه','6|ب',4),
  ('lead',4,'التخصصصية','القيادية','امين الجامعة','الممتاز','امين الجامعه','',1),
  ('lead',6,'التخصصصية','القيادية','امين مساعد','العالي','امين مساعد','',5),
  ('lead',7,'التخصصصية','القيادية','رئيس الادارة المركزية للموارد البشرية','العالي','رييس الاداره المركزيه للموارد البشريه','',1),
  ('lead',9,'التخصصصية','القيادية','مدير عام الاداره العامه للحسابات والموازنه','مدير عام','مدير عام الاداره العامه للحسابات والموازنه','',1),
  ('lead',10,'التخصصصية','القيادية','مدير عام الادارة العامة للامن الجامعي','مدير عام','مدير عام الاداره العامه للامن الجامعي','',1),
  ('lead',11,'التخصصصية','القيادية','مدير عام الادارة العامة للتخطيط الاستراتيجي','مدير عام','مدير عام الاداره العامه للتخطيط الاستراتيجي','',1),
  ('lead',12,'التخصصصية','القيادية','مدير عام الاداره العامه لاستحقاقات والمزايا','مدير عام','مدير عام الاداره العامه لاستحقاقات والمزايا','',1),
  ('lead',13,'التخصصصية','القيادية','مدير عام الاداره العامه للاحتياجات','مدير عام','مدير عام الاداره العامه للاحتياجات','',1),
  ('lead',14,'التخصصصية','القيادية','مدير عام الاداره العامه للمكتبات','مدير عام','مدير عام الاداره العامه للمكتبات','',1),
  ('lead',15,'التخصصصية','القيادية','مدير عام الاداره العامه للعلاقات العامة والاعلام','مدير عام','مدير عام الاداره العامه للعلاقات العامه والاعلام','',1),
  ('lead',16,'التخصصصية','القيادية','مدير عام الاداره العامه للعلاقات الثقافيه','مدير عام','مدير عام الاداره العامه للعلاقات الثقافيه','',1),
  ('lead',17,'التخصصصية','القيادية','مدير عام الادارة العامة للتطوير المؤسسي','مدير عام','مدير عام الاداره العامه للتطوير الموسسي','',1),
  ('lead',18,'التخصصصية','القيادية','مدير عام الاداره العامه للصناديق الخاصه والوحدات ذات الطابع الخاص','مدير عام','مدير عام الاداره العامه للصناديق الخاصه والوحدات ذات الطابع الخاص','',1),
  ('lead',19,'التخصصصية','القيادية','مدير عام الادارة العامة للشئون الهندسية','مدير عام','مدير عام الاداره العامه للشيون الهندسيه','',1),
  ('lead',20,'التخصصصية','القيادية','مدير عام لاداره العامه للشئون القانونيه','مدير عام','مدير عام لاداره العامه للشيون القانونيه','',1),
  ('lead',21,'التخصصصية','القيادية','مدير عام الادارة العامة لرعاية الطلاب','مدير عام','مدير عام الاداره العامه لرعايه الطلاب','',1),
  ('lead',22,'التخصصصية','القيادية','مدير عام الاداره العامه للشئون الطبيه','مدير عام','مدير عام الاداره العامه للشيون الطبيه','',1),
  ('lead',23,'التخصصصية','القيادية','مدير عام الادارة العامة للشئون الادارية','مدير عام','مدير عام الاداره العامه للشيون الاداريه','',1),
  ('lead',24,'التخصصصية','القيادية','مدير عام الادارة العامة للمدن الجامعية','مدير عام','مدير عام الاداره العامه للمدن الجامعيه','',1),
  ('lead',25,'التخصصصية','القيادية','مدير عام الادارة العامة لادارة وتنمية المواهب','مدير عام','مدير عام الاداره العامه لاداره وتنميه المواهب','',1),
  ('lead',26,'التخصصصية','القيادية','مدير عام الادارة العامة لعمليات الموارد البشرية','مدير عام','مدير عام الاداره العامه لعمليات الموارد البشريه','',1),
  ('lead',27,'التخصصصية','القيادية','مدير عام الادارة العامة للمراجعة الداخلية والحوكمة','مدير عام','مدير عام الاداره العامه للمراجعه الداخليه والحوكمه','',1),
  ('lead',28,'التخصصصية','القيادية','مدير عام الادارة العامة لشئن التعليم والطلاب','مدير عام','مدير عام الاداره العامه لشين التعليم والطلاب','',1),
  ('lead',29,'التخصصصية','القيادية','مدير عام الاداره العامه لنظم المعلومات والتحول الرقمي','مدير عام','مدير عام الاداره العامه لنظم المعلومات والتحول الرقمي','',1),
  ('lead',30,'التخصصصية','القيادية','مدير عام الاداره العامه للدراسات العليا والبحوث','مدير عام','مدير عام الاداره العامه للدراسات العليا والبحوث','',1),
  ('lead',31,'التخصصصية','القيادية','امين كلية تكراري','مدير عام','امين كليه تكراري','',9),
  ('lead',34,'التخصصصية','الاستشارية','استشاري قطاع','الممتاز','استشاري قطاع','',0),
  ('lead',35,'التخصصصية','الاستشارية','مستشار ب','العالي','مستشار ب','',1),
  ('lead',36,'التخصصصية','الاستشارية','استشاري إدارة مركزية','العالي','استشاري اداره مركزيه','',1),
  ('lead',37,'التخصصصية','الاستشارية','استشاري إدارة عامة','مدير عام','استشاري اداره عامه','',9),
  ('lead',39,'التخصصصية','الإدارة الإشرافية','امين كلية','الأول (أ)','امين كليه','',1);
    insert into public.budget_pool (lkey, base) values
  ('1|ا',605),
  ('1|ب',54),
  ('2|ا',279),
  ('2|ب',584),
  ('3|ا',1591),
  ('3|ب',74),
  ('3|ج',267),
  ('4|ا',62),
  ('4|ب',60),
  ('5|ا',286),
  ('5|ب',0),
  ('6|ا',33),
  ('6|ب',0)
    on conflict do nothing;
  end if;
end $$;


-- =====================================================================
-- 08: الرسائل الداخلية (من شخص لشخص أو لقسم كامل)
-- =====================================================================
create table if not exists public.msg_threads (
  id          bigserial primary key,
  subject     text not null,
  to_user     uuid references public.profiles(id),   -- لشخص بعينه
  to_role     text,                                  -- أو لقسم (كل اللي عندهم الدور ده)
  employee_id bigint references public.employees(id),-- موظف الرسالة بخصوصه (اختياري)
  priority    text not null default 'عادي' check (priority in ('عادي','عاجل')),
  status      text not null default 'open' check (status in ('open','closed')),
  created_by  uuid not null default auth.uid() references public.profiles(id),
  created_at  timestamptz not null default now(),
  last_at     timestamptz not null default now(),
  last_by     uuid,
  check (to_user is not null or to_role is not null)
);
create table if not exists public.msg_posts (
  id         bigserial primary key,
  thread_id  bigint not null references public.msg_threads(id),
  body       text not null,
  by_user    uuid not null default auth.uid() references public.profiles(id),
  at         timestamptz not null default now()
);
create table if not exists public.msg_reads (
  thread_id bigint not null references public.msg_threads(id),
  user_id   uuid not null references public.profiles(id),
  read_at   timestamptz not null default now(),
  primary key (thread_id, user_id)
);
create index if not exists msg_threads_to_idx on public.msg_threads (to_user, to_role, last_at desc);
create index if not exists msg_posts_thread_idx on public.msg_posts (thread_id, at);

-- مين يشوف المحادثة: اللي بعتها، أو المرسل إليه، أو أي حد في القسم المرسل إليه، أو أي حد شارك فيها
create or replace function public.in_thread(tid bigint)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_active_user() and exists (select 1 from public.msg_threads t where t.id = tid and (
    t.created_by = auth.uid() or t.to_user = auth.uid()
    or (t.to_role is not null and exists (select 1 from public.profiles p where p.id = auth.uid() and t.to_role = any(p.roles)))
    or exists (select 1 from public.msg_posts m where m.thread_id = t.id and m.by_user = auth.uid())));
$$;
grant execute on function public.in_thread(bigint) to authenticated;

-- كل رد بيحدّث آخر نشاط للمحادثة
create or replace function public.tg_msg_post()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.msg_threads set last_at = now(), last_by = new.by_user,
    status = case when new.by_user <> created_by then status else 'open' end where id = new.thread_id;
  insert into public.msg_reads (thread_id, user_id, read_at) values (new.thread_id, new.by_user, now())
    on conflict (thread_id, user_id) do update set read_at = now();
  return new;
end $$;
drop trigger if exists msg_post_apply on public.msg_posts;
create trigger msg_post_apply after insert on public.msg_posts for each row execute function public.tg_msg_post();

alter table public.msg_threads enable row level security;
alter table public.msg_posts enable row level security;
alter table public.msg_reads enable row level security;
drop policy if exists mt_select on public.msg_threads;
create policy mt_select on public.msg_threads for select to authenticated using (public.in_thread(id));
drop policy if exists mt_insert on public.msg_threads;
create policy mt_insert on public.msg_threads for insert to authenticated with check (created_by = auth.uid() and public.is_active_user());
drop policy if exists mt_update on public.msg_threads;
create policy mt_update on public.msg_threads for update to authenticated using (public.in_thread(id)) with check (public.in_thread(id));
drop policy if exists mp_select on public.msg_posts;
create policy mp_select on public.msg_posts for select to authenticated using (public.in_thread(thread_id));
drop policy if exists mp_insert on public.msg_posts;
create policy mp_insert on public.msg_posts for insert to authenticated with check (by_user = auth.uid() and public.in_thread(thread_id));
drop policy if exists mr_all on public.msg_reads;
create policy mr_all on public.msg_reads for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on public.msg_threads, public.msg_posts, public.msg_reads from anon;
grant select, insert, update on public.msg_threads to authenticated;
grant select, insert on public.msg_posts to authenticated;
grant select, insert, update on public.msg_reads to authenticated;
grant usage, select on sequence public.msg_threads_id_seq, public.msg_posts_id_seq to authenticated;

-- محادثاتي مع علامة «جديد لم يُقرأ»
create or replace view public.v_my_threads with (security_invoker = on) as
  select t.*, (t.last_by is distinct from auth.uid() and (r.read_at is null or r.read_at < t.last_at)) as unread
  from public.msg_threads t left join public.msg_reads r on r.thread_id = t.id and r.user_id = auth.uid();
grant select on public.v_my_threads to authenticated;
revoke all on public.v_my_threads from anon;


-- =====================================================================
-- 09: ترقيم تلقائي للموظف الجديد + حساب استمارة 5 داخل قاعدة البيانات (أسرع بكتير)
-- =====================================================================
create sequence if not exists public.employees_id_seq;
select setval('public.employees_id_seq', greatest((select coalesce(max(id), 0) from public.employees), 1));
alter table public.employees alter column id set default nextval('public.employees_id_seq');
grant usage, select on sequence public.employees_id_seq to authenticated;

create or replace function public.b_nk(s text) returns text language sql immutable as $$
  select btrim(regexp_replace(regexp_replace(
    translate(regexp_replace(coalesce(s, ''), '[ً-ٟـ]', '', 'g'), 'أإآىةؤئ', 'ااايهوي'),
    '[()\-/،.:_]', ' ', 'g'), '\s+', ' ', 'g'));
$$;
create or replace function public.b_ord(w text) returns int language sql immutable as $$
  select case when w in ('اول','الاول','اولي','اولى') then 1 when w in ('ثان','ثاني','الثاني','ثانيه','ثانى') then 2
    when w in ('ثالث','الثالث','ثالثه') then 3 when w in ('رابع','الرابع','رابعه') then 4 when w in ('خامس','الخامس','خامسه') then 5
    when w in ('سادس','السادس','سادسه') then 6 end;
$$;
create or replace function public.b_tkey(s text) returns text language sql immutable as $$
  select coalesce(string_agg(w, ' ' order by i), '') from unnest(string_to_array(public.b_nk(s), ' ')) with ordinality as t(w, i)
  where public.b_ord(w) is null and w not in ('ا','ب','ج','أ');
$$;
create or replace function public.b_lkey(s text) returns text language sql immutable as $$
  select case when n is not null and l is not null then n || '|' || l else '' end from (
    select max(public.b_ord(w))::text n, max(case when w in ('ا','أ') then 'ا' when w in ('ب','ج') then w end) l
    from unnest(string_to_array(public.b_nk(s), ' ')) w) x;
$$;

-- المشغول لكل صف في تاريخ الحساب
create or replace function public.budget_calc(as_of date)
returns table (row_id bigint, occupied int) language sql stable security definer set search_path = public as $$
  with act as (
    select e.id, public.b_tkey(e.job_title) tk, public.b_lkey(e.job_level) lk from public.employees e
    where not e.archived and (e.appointment_date is null or e.appointment_date <= as_of)
      and (e.service_status = 'بالخدمة' or exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived and t.termination_date > as_of))),
  rep as (select min(id) id, tkey, lkey from public.budget_rows where sheet = 'rep' group by tkey, lkey)
  select r.id, count(a.id)::int from rep r join act a on a.tk = r.tkey and a.lk = r.lkey group by r.id
  union all
  select b.id, (select count(*)::int from public.posts p where not p.archived and public.b_nk(p.title) = b.tkey) from public.budget_rows b where b.sheet = 'lead';
$$;
-- العاملون اللي مالهمش صف مطابق في الاستمارة
create or replace function public.budget_unmatched(as_of date)
returns table (id bigint, full_name text, national_id text, job_title text, job_level text, job_group text, work_entity text)
language sql stable security definer set search_path = public as $$
  select e.id, e.full_name, e.national_id, e.job_title, e.job_level, e.job_group, e.work_entity from public.employees e
  where not e.archived and (e.appointment_date is null or e.appointment_date <= as_of)
    and (e.service_status = 'بالخدمة' or exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived and t.termination_date > as_of))
    and not exists (select 1 from public.budget_rows b where b.sheet = 'rep' and b.tkey = public.b_tkey(e.job_title) and b.lkey = public.b_lkey(e.job_level))
  order by e.job_title;
$$;
create or replace function public.budget_active_count(as_of date) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.employees e where not e.archived and (e.appointment_date is null or e.appointment_date <= as_of)
    and (e.service_status = 'بالخدمة' or exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived and t.termination_date > as_of));
$$;
revoke all on function public.budget_calc(date), public.budget_unmatched(date), public.budget_active_count(date) from anon, public;
grant execute on function public.budget_calc(date), public.budget_unmatched(date), public.budget_active_count(date) to authenticated;

-- تحديث ذاكرة واجهة البيانات عشان الجداول الجديدة تظهر فورًا
notify pgrst, 'reload schema';


-- =====================================================================
-- 10: تنظيف «_x000D_» + جودة البيانات + لوحة الإحصائيات (محسوبة داخل قاعدة البيانات)
-- =====================================================================
alter table public.employees disable trigger user;
update public.employees set legacy = replace(legacy::text, '_x000D_', '')::jsonb where legacy::text like '%x000D%';
alter table public.employees enable trigger user;

create or replace function public.nid_birth(n text) returns date language plpgsql immutable as $$
begin
  if n !~ '^[23][0-9]{13}$' then return null; end if;
  return make_date((case when left(n,1)='2' then 1900 else 2000 end) + substr(n,2,2)::int, substr(n,4,2)::int, substr(n,6,2)::int);
exception when others then return null;
end $$;

create or replace view public.v_data_quality with (security_invoker = on) as
with e as (select * from public.employees where not archived),
dup as (select national_id from e where national_id is not null group by national_id having count(*) > 1),
term as (select distinct employee_id from public.terminations where not archived)
select 'nid_missing' code, 'بدون رقم قومي' label, id, full_name, national_id, work_entity, ''::text detail from e where national_id is null or national_id = ''
union all select 'nid_invalid', 'رقم قومي غير صحيح (مش 14 رقم)', id, full_name, national_id, work_entity, national_id from e where national_id is not null and national_id <> '' and national_id !~ '^[23][0-9]{13}$'
union all select 'nid_dup', 'رقم قومي مكرر', e.id, full_name, e.national_id, work_entity, e.national_id from e join dup using (national_id)
union all select 'nid_baddate', 'رقم قومي فيه تاريخ ميلاد مستحيل', id, full_name, national_id, work_entity, national_id from e where national_id ~ '^[23][0-9]{13}$' and public.nid_birth(national_id) is null
union all select 'nid_birth', 'تاريخ الميلاد مختلف عن الرقم القومي', id, full_name, national_id, work_entity, birth_date::text from e
  where national_id ~ '^[23][0-9]{13}$' and birth_date is not null
    and public.nid_birth(national_id) is not null and birth_date <> public.nid_birth(national_id)
union all select 'nid_gender', 'النوع مختلف عن الرقم القومي', id, full_name, national_id, work_entity, gender from e
  where national_id ~ '^[23][0-9]{13}$' and gender is not null and gender <> case when substr(national_id,13,1)::int % 2 = 1 then 'ذكر' else 'انثى' end
union all select 'no_birth', 'بدون تاريخ ميلاد', id, full_name, national_id, work_entity, '' from e where birth_date is null
union all select 'no_gender', 'بدون نوع (ذكر/أنثى)', id, full_name, national_id, work_entity, '' from e where gender is null
union all select 'no_appt', 'بدون تاريخ تعيين', id, full_name, national_id, work_entity, '' from e where appointment_date is null and service_status = 'بالخدمة'
union all select 'no_title', 'بدون مسمى وظيفي', id, full_name, national_id, work_entity, '' from e where coalesce(job_title,'') = '' and service_status = 'بالخدمة'
union all select 'no_level', 'بدون مستوى وظيفي', id, full_name, national_id, work_entity, '' from e where coalesce(job_level,'') = '' and service_status = 'بالخدمة'
union all select 'no_grade_date', 'بدون تاريخ المستوى', id, full_name, national_id, work_entity, '' from e where grade_date is null and service_status = 'بالخدمة'
union all select 'no_entity', 'بدون جهة عمل', id, full_name, national_id, work_entity, '' from e where coalesce(work_entity,'') = '' and service_status = 'بالخدمة'
union all select 'no_funding', 'بدون نوع تعيين', id, full_name, national_id, work_entity, '' from e where funding is null and service_status = 'بالخدمة'
union all select 'no_group', 'بدون مجموعة وظيفية', id, full_name, national_id, work_entity, '' from e where coalesce(job_group,'') = '' and service_status = 'بالخدمة'
union all select 'over60', 'تجاوز الستين ولسه بالخدمة', id, full_name, national_id, work_entity, birth_date::text from e where service_status = 'بالخدمة' and birth_date <= (current_date - interval '60 years')
union all select 'appt_young', 'تاريخ التعيين قبل سن 18', id, full_name, national_id, work_entity, appointment_date::text from e where appointment_date < birth_date + interval '18 years'
union all select 'term_no_rec', 'منتهية خدمته بدون قرار إنهاء خدمة', id, full_name, national_id, work_entity, '' from e where service_status = 'منتهية خدمته' and id not in (select employee_id from term)
union all select 'leave_noend', 'إجازة بدون تاريخ نهاية', l.employee_id, e.full_name, e.national_id, e.work_entity, l.leave_type from public.leaves l join e on e.id = l.employee_id where not l.archived and l.end_date is null
union all select 'sec_noend', 'ندب بدون تاريخ نهاية', s.employee_id, e.full_name, e.national_id, e.work_entity, s.secondment_type from public.secondments s join e on e.id = s.employee_id where not s.archived and s.end_date is null;
grant select on public.v_data_quality to authenticated;
revoke all on public.v_data_quality from anon;

create or replace function public.dq_summary()
returns table (code text, label text, cnt int) language sql stable security invoker set search_path = public as $$
  select code, label, count(*)::int from public.v_data_quality group by code, label order by 3 desc;
$$;
grant execute on function public.dq_summary() to authenticated;

-- لوحة الإحصائيات: كل الأرقام في نداء واحد
create or replace function public.stats_dashboard()
returns jsonb language sql stable security invoker set search_path = public as $$
with e as (select * from public.employees where not archived and service_status = 'بالخدمة'),
g as (select (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(nullif(work_entity,''),'غير محدد') k, count(*) n from e group by 1 order by 2 desc limit 15) x) entity,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(nullif(job_group,''),'غير محدد') k, count(*) n from e group by 1) x) jgroup,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(nullif(job_level,''),'غير محدد') k, count(*) n from e group by 1 order by 2 desc limit 16) x) level,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(funding,'غير محدد') k, count(*) n from e group by 1) x) funding,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(gender,'غير محدد') k, count(*) n from e group by 1) x) gender,
  (select jsonb_agg(jsonb_build_array(k, n) order by o) from (select case when a < 30 then 'أقل من 30' when a < 40 then '30 - 39' when a < 50 then '40 - 49' when a < 55 then '50 - 54' when a < 60 then '55 - 59' else '60 فأكثر' end k,
      min(a) o, count(*) n from (select extract(year from age(birth_date))::int a from e where birth_date is not null) y group by 1) x) ages,
  (select jsonb_agg(jsonb_build_array(k::text, n) order by k) from (select extract(year from birth_date + interval '60 years')::int k, count(*) n from e
      where birth_date + interval '60 years' between current_date and current_date + interval '6 years' group by 1) x) retire,
  (select jsonb_agg(jsonb_build_array(k::text, n) order by k) from (select extract(year from appointment_date)::int k, count(*) n from public.employees where not archived and appointment_date >= current_date - interval '15 years' group by 1) x) hires,
  (select jsonb_agg(jsonb_build_array(k::text, n) order by k) from (select extract(year from termination_date)::int k, count(*) n from public.terminations where not archived and termination_date >= current_date - interval '10 years' group by 1) x) terms,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(termination_type,'غير محدد') k, count(*) n from public.terminations where not archived group by 1) x) term_types,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(leave_type,'غير محدد') k, count(*) n from public.leaves where not archived and start_date <= current_date and end_date >= current_date group by 1) x) leaves_now,
  (select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(penalty_type,'غير محدد') k, count(*) n from public.penalties where not archived group by 1) x) penalties,
  (select count(*) from e) active, (select count(*) from public.employees where not archived and service_status <> 'بالخدمة') ended,
  (select count(*) from public.leaves where not archived and start_date <= current_date and end_date >= current_date) on_leave,
  (select count(*) from public.secondments where not archived and start_date <= current_date and end_date >= current_date) seconded,
  (select count(*) from e where birth_date + interval '60 years' <= current_date + interval '1 year') retire_12m)
select to_jsonb(g) from g;
$$;
grant execute on function public.stats_dashboard() to authenticated;
notify pgrst, 'reload schema';

select 'تم' as النتيجة,
  (select count(*) from public.topics) as موضوعات_الصادر_والوارد,
  (select count(*) from public.posts) as القيادات_والإشرافية,
  (select count(*) from public.budget_rows) as صفوف_استمارة_5,
  (select count(*) from public.msg_threads) as الرسائل;
