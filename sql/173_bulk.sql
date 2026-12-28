-- 173: العمليات الجماعية بالتراجع + ترقيم الصادر والوارد + التحديث اليومي + «مهام النهارده» + التقرير الشهري.
-- لازم 172 الأول. آمن تشغّله أكتر من مرة. للرجوع: 176_rollback_173.sql
begin;
set local search_path = public, extensions;
do $c$ begin if to_regprocedure('public.session_ok()') is null then raise exception 'شغّل 172_security.sql الأول'; end if; end $c$;

-- 1) جداول ناقصة كان التطبيق بيكتب فيها ومش موجودة
create table if not exists public.acad_post_terms (
  id bigserial primary key, post_id bigint not null references public.academic_posts(id),
  old_start date, old_end date, new_start date, new_end date, years int, dec_no text, dec_date date, notes text,
  at timestamptz not null default now(), by_user uuid default auth.uid());
create index if not exists acad_post_terms_post_idx on public.acad_post_terms (post_id);
alter table public.acad_post_terms enable row level security;
drop policy if exists apt_sel on public.acad_post_terms; drop policy if exists apt_ins on public.acad_post_terms; drop policy if exists apt_upd on public.acad_post_terms;
create policy apt_sel on public.acad_post_terms for select to authenticated using ((select public.can_read('academic')) or (select public.fac_any()));
create policy apt_ins on public.acad_post_terms for insert to authenticated with check ((select public.has_role('academic')) or (select public.fac_write()));
create policy apt_upd on public.acad_post_terms for update to authenticated using ((select public.has_role('academic')) or (select public.fac_write())) with check ((select public.has_role('academic')) or (select public.fac_write()));
create table if not exists public.nid_import_log (
  id bigserial primary key, old_nid text, new_nid text, name text, reverted boolean not null default false, photo_moved boolean not null default false,
  at timestamptz not null default now(), by_user uuid default auth.uid());
alter table public.nid_import_log enable row level security;
drop policy if exists nil_admin on public.nid_import_log;
create policy nil_admin on public.nid_import_log for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- 2) سجل العمليات الجماعية
create table if not exists public.bulk_batches (
  id bigserial primary key, area text not null default 'hr' check (area in ('hr', 'fac')), kind text not null, label text not null, n int not null default 0,
  items jsonb not null check (jsonb_typeof(items) = 'array'), by_user uuid not null default auth.uid(), by_name text default public.act_uname(), at timestamptz not null default now(),
  undone_at timestamptz, undone_by uuid, undone_name text, undo_note text);
alter table public.bulk_batches enable row level security;
drop policy if exists bb_sel on public.bulk_batches; drop policy if exists bb_ins on public.bulk_batches;
create policy bb_sel on public.bulk_batches for select to authenticated using (
  (select public.is_active_user()) and (by_user = (select auth.uid()) or (select public.has_role('admin')) or (area = 'hr' and (select public.has_role('admin_hr'))) or (area = 'fac' and (select public.has_role('admin_fac')))));
create policy bb_ins on public.bulk_batches for insert to authenticated with check ((select public.has_any_role()) and by_user = (select auth.uid()) and undone_at is null);

create or replace function public.bulk_mark(p_id bigint, p_note text) returns void language plpgsql security definer set search_path to 'public' as $f$
begin
  if not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  update public.bulk_batches b set undone_at = now(), undone_by = auth.uid(), undone_name = public.act_uname(), undo_note = nullif(left(p_note, 300), '')
   where b.id = p_id and (b.by_user = auth.uid() or public.has_role('admin') or (b.area = 'hr' and public.has_role('admin_hr')) or (b.area = 'fac' and public.has_role('admin_fac')));
end $f$;

-- التراجع بيشتغل بصلاحيات المستخدم نفسه، وبيرجّع بس السجل اللي لسه على القيمة اللي العملية كتبتها
create or replace function public.bulk_undo(p_id bigint, p_from int default 0, p_n int default 200) returns jsonb language plpgsql set search_path to 'public' as $f$
declare b record; it jsonb; k text; cols text; hit int; done int := 0; skipped jsonb := '[]'; why text; r jsonb; tot int;
  ok_t text[] := array['employees','fac_people','fac_leaves','payroll_wages','salary_entries','leaves','secondments','penalties','promotions','terminations','posts','academic_posts',
                       'fac_terminations','fac_promotions','fac_penalties','fac_wages','fac_vacancies','decisions','topics'];
begin
  select * into b from public.bulk_batches where id = p_id;
  if not found then raise exception 'العملية مش موجودة أو مش من صلاحياتك'; end if;
  if b.undone_at is not null then raise exception 'العملية دي اتراجع عنها قبل كده'; end if;
  tot := jsonb_array_length(b.items);
  for it in select e.value from jsonb_array_elements(b.items) with ordinality e(value, i) where e.i > p_from and e.i <= p_from + p_n order by e.i loop
    why := null; k := coalesce(it->>'k', 'id');
    begin
      if not (it->>'t') = any (ok_t) or k not in ('id', 'employee_id', 'person_id') then raise exception 'جدول غير مسموح'; end if;
      if it->>'op' = 'upd' then
        select string_agg(format('%I', a.attname), ', ') into cols from pg_attribute a
         where a.attrelid = format('public.%I', it->>'t')::regclass and a.attnum > 0 and not a.attisdropped and a.attgenerated = '' and a.attname not in ('id', k) and (it->'before') ? a.attname::text;
        if cols is null or coalesce(it->'after', '{}') = '{}' then raise exception 'بيانات العملية ناقصة'; end if;
        execute format('update public.%I x set (%s) = row(%s) from (select (jsonb_populate_record(null::public.%I, $1)).*) v where x.%I = %L and to_jsonb(x) @> $2',
          it->>'t', cols, (select string_agg('v.' || c, ', ') from unnest(string_to_array(cols, ', ')) c), it->>'t', k, it->>'id') using it->'before', it->'after';
        get diagnostics hit = row_count;
        if hit = 0 then
          execute format('select to_jsonb(x) from public.%I x where x.%I = %L', it->>'t', k, it->>'id') into r;
          if r is null then why := 'السجل مش موجود أو مش من صلاحياتك';
          elsif r @> (it->'before') then hit := 1;                  -- رجع في محاولة سابقة
          elsif r @> (it->'after') then why := 'مش من صلاحياتك تعدّله';
          else why := 'اتعدّل بعد العملية، فسبناه زي ما هو'; end if;
        end if;
      elsif it->>'op' = 'ins' then
        execute format('update public.%I x set archived = true where x.id = %L and not x.archived', it->>'t', it->>'id'); get diagnostics hit = row_count;
        if hit = 0 then why := 'متأرشف بالفعل أو مش من صلاحياتك'; end if;
      elsif it->>'op' = 'del' and it->>'t' in ('payroll_wages', 'fac_wages') and coalesce(it->'after', '{}') <> '{}' then
        execute format('delete from public.%I x where x.%I = %L and to_jsonb(x) @> $1', it->>'t', k, it->>'id') using it->'after'; get diagnostics hit = row_count;
        if hit = 0 then why := 'اتعدّل أو اتمسح بعد العملية'; end if;
      elsif it->>'op' = 'batch' and it->>'t' = 'salary_entries' and coalesce(it->>'batch', '') <> '' then
        delete from public.salary_entries s where s.batch = it->>'batch'; get diagnostics hit = row_count;
        if hit = 0 then why := 'مفيش حركات بالدفعة دي'; end if; done := done + greatest(hit - 1, 0);
      else raise exception 'نوع العملية مش معروف'; end if;
      if why is null then done := done + 1; end if;
    exception when others then why := sqlerrm; end;
    if why is not null then skipped := skipped || jsonb_build_object('t', it->>'t', 'id', it->>'id', 'nm', it->>'nm', 'why', why); end if;
  end loop;
  if p_from + p_n >= tot then
    perform public.bulk_mark(p_id, case when jsonb_array_length(skipped) > 0 then 'سجلات ما رجعتش في آخر جزء: ' || jsonb_array_length(skipped) end);
  end if;
  return jsonb_build_object('done', done, 'skipped', skipped);
end $f$;

-- 3) ترقيم الصادر والوارد من قاعدة البيانات: رقمين لنفس اللحظة ما يتكرروش
create or replace function public.tg_topic_no() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare c text := coalesce(new.category, 'الموارد البشرية'); y int := extract(year from coalesce(new.reg_date, current_date));
begin
  if coalesce(btrim(new.reg_no), '') <> '' then return new; end if;
  perform pg_advisory_xact_lock(hashtext('topic_no|' || new.direction || '|' || c || '|' || y));
  select coalesce(max(btrim(t.reg_no)::bigint), 0) + 1 into new.reg_no from public.topics t
   where t.direction = new.direction and coalesce(t.category, 'الموارد البشرية') = c and t.reg_date >= make_date(y, 1, 1) and t.reg_date <= make_date(y, 12, 31) and btrim(t.reg_no) ~ '^[0-9]{1,9}$';
  return new;
end $f$;
drop trigger if exists topic_no on public.topics;
create trigger topic_no before insert on public.topics for each row execute function public.tg_topic_no();

-- 4) تحديث الحالات مرة واحدة في اليوم (أول واحد يدخل)
create table if not exists public.sys_daily (day date primary key, at timestamptz not null default now(), err text);
alter table public.sys_daily enable row level security;
revoke all on public.sys_daily from public, anon, authenticated;
create or replace function public.fac_due_refresh() returns int language plpgsql security definer set search_path to 'public' as $f$
declare n int; m int;
begin
  update public.fac_people p set status = 'منتهية خدمته', updated_at = now() where not p.archived and coalesce(p.status, 'بالخدمة') = 'بالخدمة'
     and p.id in (select t.person_id from public.fac_terminations t where not t.archived and t.termination_date <= current_date and public.fac_term_on(to_jsonb(t)));
  get diagnostics n = row_count;
  -- ترقيات اتسجلت بتاريخ مستقبلي وجه وقتها
  update public.fac_people p set rank = r.to_rank, rank_date = r.effective_date, updated_at = now()
    from (select distinct on (x.person_id) x.person_id, x.to_rank, x.effective_date from public.fac_promotions x where not x.archived and to_jsonb(x)->>'withdrawn_date' is null
             and x.effective_date between current_date - 60 and current_date order by x.person_id, x.effective_date desc, x.id desc) r
   where p.id = r.person_id and not p.archived and (p.rank_date is null or p.rank_date < r.effective_date);
  get diagnostics m = row_count; return n + m;
end $f$;
create or replace function public.daily_refresh() returns boolean language plpgsql security definer set search_path to 'public' as $f$
declare e text := '';
begin
  if auth.uid() is not null and not public.is_active_user() then return false; end if;
  insert into public.sys_daily (day) values (current_date) on conflict do nothing;
  if not found then return false; end if;
  begin perform public.refresh_service_status(); exception when others then e := e || 'الخدمة: ' || sqlerrm || '. '; end;
  begin perform public.apply_due_transfers(); exception when others then e := e || 'النقل: ' || sqlerrm || '. '; end;
  begin perform public.fac_due_refresh(); exception when others then e := e || 'التدريس: ' || sqlerrm || '. '; end;
  begin perform public.refresh_current_posts(); exception when others then e := e || 'الوظائف: ' || sqlerrm || '. '; end;
  update public.sys_daily set err = nullif(e, '') where day = current_date;
  delete from public.sys_daily where day < current_date - 60;
  return true;
end $f$;

-- 5) عدّاد داخلي (للدوال اللي تحت بس): لو جدول أو عمود ناقص بيرجع فاضي بدل ما التقرير كله يقف
create or replace function public.sys_n(q text) returns int language plpgsql stable security definer set search_path to 'public' as $f$
declare n int; begin execute q into n; return n; exception when others then return null; end $f$;
revoke all on function public.sys_n(text) from public, anon, authenticated;

create or replace function public.home_tasks() returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare t jsonb := '[]'; c jsonb := '{}'; op text := $q$ and coalesce(stage, '') not in ('تم التجديد', 'منتهٍ', 'عاد للعمل', 'مسحوب') $q$; x record;
  red text := '#b42318'; amb text := '#b54708'; gry text := '#475467'; blu text := '#175cd3';
  fl text := $q$ from public.fac_leaves l join public.fac_people p on p.id = l.person_id and not p.archived and coalesce(p.status, 'بالخدمة') = 'بالخدمة' where not l.archived and l.withdrawn_date is null and l.return_date is null $q$;
begin
  if not public.is_active_user() or public.entity_only() then return jsonb_build_object('tasks', t, 'cards', c); end if;
  for x in
    select * from (values
      (public.can_read('leaves'), 'إجازات خلصت ومتسجلش عودة أو تجديد', 'select count(*) from public.leaves where not archived and end_date < current_date and return_date is null' || op, '#/leaves?t=list&f=late', red),
      (public.can_read('secondments'), 'ندب خلص ومتسجلش عودة أو تجديد', 'select count(*) from public.secondments where not archived and end_date < current_date and return_date is null' || op, '#/secondments?t=list&f=late', red),
      (public.fac_scr('fac_leaves') or public.fac_read(), 'إجازات / إعارات / ندب هيئة التدريس خلصت ومتسجلش رجوع أو تجديد', 'select count(*)' || fl || $q$ and l.end_date < current_date
          and not exists (select 1 from public.fac_leaves m where m.id <> l.id and not m.archived and m.withdrawn_date is null and m.person_id = l.person_id and m.kind = l.kind and m.start_date between l.end_date and l.end_date + 40) $q$, '#/fac?t=leaves&st=overdue', red),
      (public.fac_scr('fac_req') or public.fac_read(), 'طلبات إلكترونية (تدريس) متأخرة عن مدتها', $q$ select count(*) from public.fac_requests where status in ('review', 'returned', 'approval', 'approved') and due_date < current_date $q$, '#/fac?t=req&s=late', red),
      (public.can_read('leaves'), 'إجازات بتخلص خلال 30 يوم', 'select count(*) from public.leaves where not archived and end_date between current_date and current_date + 30 and return_date is null' || op, '#/leaves?t=list&f=soon', amb),
      (public.can_read('secondments'), 'ندب بيخلص خلال 30 يوم', 'select count(*) from public.secondments where not archived and end_date between current_date and current_date + 30 and return_date is null' || op, '#/secondments?t=list&f=soon', amb),
      (public.can_read('terminations'), 'هيبلغوا سن المعاش خلال 90 يوم أو عدّوه', $q$ select count(*) from public.employees e where not archived and service_status = 'بالخدمة' and coalesce(to_jsonb(e)->>'is_faculty', 'false') <> 'true'
          and birth_date <= current_date + 90 - interval '60 years' and id not in (select public.external_ids(current_date)) $q$, '#/terminations?t=alerts', amb),
      (public.fac_scr('fac_leaves') or public.fac_read(), 'إجازات / إعارات / ندب هيئة التدريس بتخلص خلال 30 يوم', 'select count(*)' || fl || ' and l.end_date between current_date and current_date + 30', '#/fac?t=leaves', amb),
      (public.fac_scr('fac_terminations') or public.fac_read(), 'أعضاء هيئة تدريس يبلغوا سن المعاش خلال 90 يوم', $q$ select count(*) from public.fac_people where not archived and coalesce(status, 'بالخدمة') = 'بالخدمة' and rank_kind = 'عادي' and pension_date between current_date and current_date + 90 $q$, '#/fac?t=term', amb),
      (public.fac_scr('fac_req') or public.fac_read(), 'طلبات إلكترونية (تدريس) مستنية موافقة', $q$ select count(*) from public.fac_requests where status = 'approval' $q$, '#/fac?t=req', blu),
      (public.has_any_role(), 'طلبات الجهات مستنية إجراء منك', 'select count(*) from public.req_my_queue()', '#/req', blu),
      (public.can_read('leadership'), 'وظائف قيادية وإشرافية متسجلة من غير ما تتربط بموظف', 'select count(*) from public.posts where not archived and employee_id is null', '#/lead', gry),
      (public.fac_scr('fac_dq') or public.fac_read(), 'أعضاء هيئة تدريس من غير كلية محددة', $q$ select count(*) from public.fac_people where not archived and coalesce(status, 'بالخدمة') = 'بالخدمة' and coalesce(college, '') = '' $q$, '#/fac?t=dq', gry)
    ) v(ok, l, q, h, col) where v.ok loop
    t := t || jsonb_build_object('l', x.l, 'n', coalesce(public.sys_n(x.q), 0), 'h', x.h, 'c', x.col);
  end loop;
  c := jsonb_strip_nulls(jsonb_build_object(
    'penalties', case when public.can_read('penalties') then public.sys_n($q$ select count(*) from public.penalties where not archived and status = 'ساري' $q$) end,
    'terminations', case when public.can_read('terminations') then public.sys_n('select count(*) from public.terminations where not archived') end,
    'posts60', case when public.can_read('leadership') then public.sys_n('select count(*) from public.posts where not archived and left_date is null and end_date <= current_date + 60') end));
  return jsonb_build_object('tasks', t, 'cards', c, 'backup_at', case when public.is_admin() then (select max(at) from public.backup_log) end);
end $f$;

-- 6) التقرير الشهري الجاهز للعرض
create or replace function public.month_report(p_from date, p_to date) returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare g jsonb; w text := format('between %L and %L', p_from, p_to); ts text := format('>= %L and at < %L', p_from, p_to + 1); st text := $q$ and coalesce(stage, '') <> 'مسحوب' $q$; pt jsonb := '[]'; j jsonb;
  own text := $q$ select count(*) from public.employees e where not archived and coalesce(to_jsonb(e)->>'is_faculty', 'false') <> 'true' and id not in (select public.external_ids(current_date)) $q$;
  fac text := $q$ select count(*) from public.fac_people p where not archived and coalesce(status, 'بالخدمة') = 'بالخدمة' $q$; opn text := $q$ and coalesce(stage, '') not in ('تم التجديد', 'منتهٍ', 'عاد للعمل', 'مسحوب') $q$;
begin
  if not (public.has_role('admin_hr') or public.has_role('viewer') or public.has_role('hr_monthly')) then raise exception 'غير مصرّح'; end if;
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 400 then raise exception 'المدة مش صحيحة'; end if;
  g := jsonb_build_array(
    jsonb_build_object('t', 'العاملون الإداريون', 'rows', jsonb_build_array(
      jsonb_build_array('تعيينات جديدة', public.sys_n(own || ' and appointment_date ' || w)),
      jsonb_build_array('إنهاء خدمة', public.sys_n($q$ select count(*) from public.terminations where not archived and reinstated_date is null and termination_date $q$ || w)),
      jsonb_build_array('إجازات بدأت', public.sys_n('select count(*) from public.leaves where not archived and start_date ' || w || st)),
      jsonb_build_array('عودة من إجازة', public.sys_n('select count(*) from public.leaves where not archived and return_date ' || w || st)),
      jsonb_build_array('ندب للخارج بدأ', public.sys_n($q$ select count(*) from public.secondments where not archived and direction = 'من الجامعة إلى جهة أخرى' and start_date $q$ || w || st)),
      jsonb_build_array('ندب للجامعة بدأ', public.sys_n($q$ select count(*) from public.secondments where not archived and direction = 'إلى الجامعة' and start_date $q$ || w || st)),
      jsonb_build_array('حركات نقل', public.sys_n('select count(*) from public.transfers where not archived and effective_date ' || w)),
      jsonb_build_array('ترقيات', public.sys_n('select count(*) from public.promotions where not archived and effective_date ' || w)),
      jsonb_build_array('جزاءات صدرت', public.sys_n('select count(*) from public.penalties where not archived and decision_date ' || w)),
      jsonb_build_array('جزاءات اتمحت', public.sys_n('select count(*) from public.penalties where not archived and erasure_date ' || w)))),
    jsonb_build_object('t', 'أعضاء هيئة التدريس ومعاونوهم', 'rows', jsonb_build_array(
      jsonb_build_array('إجازات وإعارات وانتدابات بدأت', public.sys_n('select count(*) from public.fac_leaves where not archived and withdrawn_date is null and start_date ' || w)),
      jsonb_build_array('عودة للعمل', public.sys_n('select count(*) from public.fac_leaves where not archived and withdrawn_date is null and return_date ' || w)),
      jsonb_build_array('ترقيات', public.sys_n($q$ select count(*) from public.fac_promotions x where not archived and to_jsonb(x)->>'withdrawn_date' is null and effective_date $q$ || w)),
      jsonb_build_array('إنهاء خدمة', public.sys_n($q$ select count(*) from public.fac_terminations x where not archived and to_jsonb(x)->>'withdrawn_date' is null and to_jsonb(x)->>'reinstated_date' is null and termination_date $q$ || w)),
      jsonb_build_array('جزاءات', public.sys_n('select count(*) from public.fac_penalties where not archived and decision_date ' || w)))),
    jsonb_build_object('t', 'أعمال الإدارة', 'rows', jsonb_build_array(
      jsonb_build_array('موضوعات واردة', public.sys_n($q$ select count(*) from public.topics where not archived and direction = 'وارد' and reg_date $q$ || w)),
      jsonb_build_array('موضوعات صادرة', public.sys_n($q$ select count(*) from public.topics where not archived and direction = 'صادر' and reg_date $q$ || w)),
      jsonb_build_array('مستندات خدمة صدرت', public.sys_n('select count(*) from public.service_docs_log where created_at ' || replace(ts, ' at ', ' created_at '))))));
  begin execute 'select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(nullif(termination_type, ''''), ''غير محدد'') k, count(*) n from public.terminations where not archived and reinstated_date is null and termination_date ' || w || ' group by 1) x' into j;
    pt := pt || jsonb_build_object('t', 'إنهاء خدمة الإداريين حسب السبب', 'rows', coalesce(j, '[]')); exception when others then null; end;
  begin execute 'select jsonb_agg(jsonb_build_array(k, n) order by n desc) from (select coalesce(nullif(leave_type, ''''), ''غير محدد'') k, count(*) n from public.leaves where not archived and start_date ' || w || st || ' group by 1 order by 2 desc limit 12) x' into j;
    pt := pt || jsonb_build_object('t', 'إجازات الإداريين اللي بدأت حسب النوع', 'rows', coalesce(j, '[]')); exception when others then null; end;
  return jsonb_build_object('groups', g, 'parts', pt,
    'now', jsonb_build_array(jsonb_build_array('أعضاء هيئة التدريس ومعاونوهم بالخدمة', public.sys_n(fac)), jsonb_build_array('منهم متفرغون', public.sys_n(fac || $q$ and rank_kind = 'متفرغ' $q$)),
      jsonb_build_array('أعضاء في إجازة أو إعارة أو انتداب الآن', public.sys_n(fac || $q$ and id in (select person_id from public.fac_leaves where not archived and withdrawn_date is null and start_date <= current_date and (end_date is null or end_date >= current_date) and (return_date is null or return_date > current_date)) $q$))),
    'notes', jsonb_build_array(
      jsonb_build_array('إجازات انتهت ولم يُسجَّل رجوع أو تجديد', coalesce(public.sys_n('select count(*) from public.leaves where not archived and end_date < current_date and return_date is null' || opn), 0)),
      jsonb_build_array('ندب انتهى ولم يُسجَّل رجوع أو تجديد', coalesce(public.sys_n('select count(*) from public.secondments where not archived and end_date < current_date and return_date is null' || opn), 0)),
      jsonb_build_array('يبلغون سن المعاش خلال 90 يومًا', coalesce(public.sys_n(own || $q$ and service_status = 'بالخدمة' and birth_date between current_date - interval '60 years' and current_date + 90 - interval '60 years' $q$), 0)),
      jsonb_build_array('وظائف قيادية وإشرافية تنتهي مدتها خلال 60 يومًا', coalesce(public.sys_n('select count(*) from public.posts where not archived and left_date is null and end_date between current_date and current_date + 60'), 0)),
      jsonb_build_array('وظائف قيادية وإشرافية انتهت مدتها ولم تُجدَّد', coalesce(public.sys_n('select count(*) from public.posts where not archived and left_date is null and end_date < current_date'), 0)),
      jsonb_build_array('موضوعات مفتوحة بقالها أكثر من 7 أيام بدون إجراء', coalesce(public.sys_n($q$ select count(*) from public.topics where not archived and status in ('new', 'ref', 'pres', 'ret', 'rep') and last_action_at < now() - interval '7 days' $q$), 0))));
end $f$;

grant select, insert, update on public.acad_post_terms, public.nid_import_log to authenticated;
grant select, insert on public.bulk_batches to authenticated;
revoke all on public.acad_post_terms, public.nid_import_log, public.bulk_batches from anon;
revoke update, delete, truncate, trigger, references on public.bulk_batches from authenticated;
revoke delete, truncate, trigger, references on public.acad_post_terms, public.nid_import_log from authenticated;
grant usage on sequence public.acad_post_terms_id_seq, public.nid_import_log_id_seq, public.bulk_batches_id_seq to authenticated;
revoke execute on function public.bulk_mark(bigint, text), public.bulk_undo(bigint, int, int), public.daily_refresh(), public.home_tasks(), public.month_report(date, date), public.fac_due_refresh(), public.tg_topic_no() from public, anon, authenticated;
grant execute on function public.bulk_mark(bigint, text), public.bulk_undo(bigint, int, int), public.daily_refresh(), public.home_tasks(), public.month_report(date, date) to authenticated;
commit;
notify pgrst, 'reload schema';
select 'تمام: ملف 173 اشتغل ✓' as النتيجة;
