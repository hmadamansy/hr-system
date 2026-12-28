-- 172: إغلاق ثغرات الصلاحيات + تصحيح التزامن التلقائي. آمن تشغّله أكتر من مرة. للرجوع: 175_rollback_172.sql
-- بيحفظ نسخة من كل دالة وصلاحية قبل ما يغيّرها، والرجوع بيرجّعها زي ما كانت بالظبط.
begin;
set local search_path = public, extensions;
create schema if not exists hr_undo;
revoke all on schema hr_undo from public;
create table if not exists hr_undo.ddl (f int not null, seq bigserial, name text not null, ddl text not null, primary key (f, name));

-- 1) نسخة احتياطية من التعريفات الحالية
insert into hr_undo.ddl (f, name, ddl)
select 172, 'fn:' || p.oid::regprocedure, pg_get_functiondef(p.oid) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public' and p.proname in ('is_active_user', 'has_role', 'is_admin', 'doc_stamp', 'req_see', 'req_can_see', 'req_can_edit', 'budget_calc', 'budget_unmatched', 'budget_active_count', 'transfer_do', 'apply_due_transfers', 'refresh_service_status', 'refresh_current_posts', 'tg_period_conflict', 'tg_audit', 'pw_changed', 'tg_fac_termination_sync', 'tg_fac_promotion_sync') on conflict do nothing;
insert into hr_undo.ddl (f, name, ddl)
select 172, format('pol:%s.%s.%s', schemaname, tablename, policyname),
       format('alter policy %I on %I.%I', policyname, schemaname, tablename) || coalesce(' using (' || qual || ')', '') || coalesce(' with check (' || with_check || ')', '')
  from pg_policies where schemaname in ('public', 'storage') on conflict do nothing;

-- 2) كلمة المرور الإلزامية: بصمة الكلمة القديمة عشان العلامة ما تتشالش من غير تغيير فعلي
create table if not exists public.pw_force (user_id uuid primary key, h text, at timestamptz not null default now());
alter table public.pw_force enable row level security;
revoke all on public.pw_force from public, anon, authenticated;
insert into public.pw_force (user_id, h) select p.id, md5(u.encrypted_password) from public.profiles p join auth.users u on u.id = p.id where p.must_change_pw on conflict do nothing;
create or replace function public.tg_pw_force() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if new.must_change_pw and (tg_op = 'INSERT' or not coalesce(old.must_change_pw, false)) then
    insert into public.pw_force (user_id, h) select u.id, md5(u.encrypted_password) from auth.users u where u.id = new.id
    on conflict (user_id) do update set h = excluded.h, at = now();
  end if;
  return new;
end $f$;
drop trigger if exists pw_force on public.profiles;
create trigger pw_force after insert or update of must_change_pw on public.profiles for each row execute function public.tg_pw_force();

-- 3) اللي مفعّل التحقق بخطوتين: قاعدة البيانات نفسها ما تردش عليه غير بعد الرمز
create or replace function public.session_ok() returns boolean language sql stable security definer set search_path to '' as $f$
  select coalesce(auth.jwt()->>'aal', '') = 'aal2' or not exists (select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status = 'verified');
$f$;
create or replace function public.has_any_role() returns boolean language sql stable security definer set search_path to 'public' as $f$
  select public.is_active_user() and exists (select 1 from public.profiles p where p.id = auth.uid() and coalesce(cardinality(p.roles), 0) > 0);
$f$;
create or replace function public.budget_ok() returns boolean language sql stable security definer set search_path to 'public' as $f$
  select auth.uid() is null or public.has_role('admin_hr') or public.has_role('viewer') or public.has_role('hr_stats') or public.has_role('promotions');
$f$;
-- مين يغيّر أي إعداد
create or replace function public.can_set(k text) returns boolean language sql stable security definer set search_path to 'public' as $f$
  select public.has_role('admin')
      or (public.has_role('admin_hr') and k not like 'docs.%' and k not like 'mfa.%' and k not like 'law.%' and k <> 'lock_days')
      or (k like 'docs.%' and (public.has_role('service_docs') or public.has_role('admin_docs')))
      or (k like 'lead.%' and public.has_role('leadership'))
      or (k like 'fac.%' and (public.has_role('faculty') or public.has_role('admin_fac')))
      or (k like 'role.%' and (public.has_role('admin_fac') or public.has_role('admin_docs')));
$f$;
-- إنهاء خدمة هيئة التدريس: ساري لو مش مؤرشف ولا مسحوب ولا رجع للخدمة، وتاريخه جه
create or replace function public.fac_term_on(t jsonb) returns boolean language sql stable set search_path to 'public' as $f$
  select not coalesce((t->>'archived')::boolean, false) and t->>'withdrawn_date' is null and t->>'reinstated_date' is null and coalesce((t->>'termination_date')::date, current_date) <= current_date;
$f$;
create or replace function public.fac_ended(pid bigint) returns boolean language sql stable security definer set search_path to 'public' as $f$
  select exists (select 1 from public.fac_terminations t where t.person_id = pid and public.fac_term_on(to_jsonb(t)));
$f$;

-- 4) الدوال المصححة
create or replace function public.is_active_user()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.active and not coalesce(p.must_change_pw, false)) and (select public.session_ok());
$function$;

create or replace function public.has_role(r text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.active and not coalesce(p.must_change_pw, false)
      and (r = any(p.roles) or 'admin' = any(p.roles))
  ) and (select public.session_ok());
$function$;

create or replace function public.is_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.active and not coalesce(p.must_change_pw, false) and 'admin' = any(p.roles)) and (select public.session_ok());
$function$;

create or replace function public.doc_stamp(p_kind text, p_ref text, p_title text, p_subject text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare c text; nm text;
begin
  if not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  -- المستند الموثق بيصدر من موظف له دور تنفيذي؛ حساب الجهة بيطلع إيصال طلبه بس، وحساب الاطلاع ما بيصدرش
  if not exists (select 1 from public.profiles p where p.id = auth.uid() and exists (select 1 from unnest(p.roles) r where r not in ('viewer', 'entity', 'faculty_view')))
     and not (p_kind = 'إيصال استلام طلب' and public.has_role('entity')) then raise exception 'حسابك مش مصرّح له بإصدار مستند موثّق'; end if;
  select display_name into nm from public.profiles where id = auth.uid();
  loop
    c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
    exit when not exists (select 1 from public.doc_verifications where code = c);
  end loop;
  insert into public.doc_verifications (code, kind, ref, title, subject, issued_by_name) values (c, left(p_kind, 60), left(p_ref, 80), left(p_title, 200), left(p_subject, 200), nm);
  return c;
end $function$;

create or replace function public.req_see(tcode text, ent text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select public.has_role('admin') or public.has_role('admin_hr') or public.has_role('viewer')
      or exists (select 1 from public.req_types t where t.code = tcode and (public.has_role(t.review_role)
                   or exists (select 1 from public.req_section_managers m where m.section = t.section and m.user_id = auth.uid())))
      or (public.has_role('entity') and ent = any(public.my_entities()));
$function$;

create or replace function public.req_can_see(rid bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.requests r join public.req_types t on t.code = r.type_code
     where r.id = rid and (
       public.has_role('admin') or public.has_role('admin_hr') or public.has_role('viewer') or public.has_role(t.review_role)
       or exists (select 1 from public.req_section_managers m where m.section = t.section and m.user_id = auth.uid())
       or (public.has_role('entity') and r.entity = any(public.my_entities()))));
$function$;

create or replace function public.req_can_edit(rid bigint)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.requests r join public.req_types t on t.code = r.type_code
     where r.id = rid and r.status in ('draft','returned') and (
       public.has_role('admin') or public.has_role('admin_hr') or public.has_role(t.review_role)
       or (public.has_role('entity') and r.entity = any(public.my_entities()))));
$function$;

create or replace function public.budget_calc(as_of date)
 RETURNS TABLE(row_id bigint, occupied integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with act as (
    select e.id, public.b_tkey(e.job_title) tk, public.b_lkey(e.job_level) lk from public.employees e
    where (select public.budget_ok()) and coalesce(to_jsonb(e)->>'is_faculty','false') <> 'true' and not e.archived and (e.appointment_date is null or e.appointment_date <= as_of)
      and (e.service_status = 'بالخدمة' or exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived and t.termination_date > as_of))
    and e.id not in (select public.external_ids(as_of))),
  rep as (select min(id) id, tkey, lkey from public.budget_rows where sheet = 'rep' group by tkey, lkey)
  select r.id, count(a.id)::int from rep r join act a on a.tk = r.tkey and a.lk = r.lkey group by r.id
  union all
  select b.id, (select count(*)::int from public.posts p where not p.archived and public.b_nk(p.title) = b.tkey) from public.budget_rows b where b.sheet = 'lead' and (select public.budget_ok());
$function$;

create or replace function public.budget_unmatched(as_of date)
 RETURNS TABLE(id bigint, full_name text, national_id text, job_title text, job_level text, job_group text, work_entity text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select e.id, e.full_name, e.national_id, e.job_title, e.job_level, e.job_group, e.work_entity from public.employees e
  where (select public.budget_ok()) and coalesce(to_jsonb(e)->>'is_faculty','false') <> 'true' and not e.archived and (e.appointment_date is null or e.appointment_date <= as_of)
    and (e.service_status = 'بالخدمة' or exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived and t.termination_date > as_of))
    and e.id not in (select public.external_ids(as_of))
    and not exists (select 1 from public.budget_rows b where b.sheet = 'rep' and b.tkey = public.b_tkey(e.job_title) and b.lkey = public.b_lkey(e.job_level))
  order by e.job_title;
$function$;

create or replace function public.budget_active_count(as_of date)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select count(*)::int from public.employees e where (select public.budget_ok()) and coalesce(to_jsonb(e)->>'is_faculty','false') <> 'true' and not e.archived and (e.appointment_date is null or e.appointment_date <= as_of)
    and (e.service_status = 'بالخدمة' or exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived and t.termination_date > as_of))
    and e.id not in (select public.external_ids(as_of));
$function$;

create or replace function public.transfer_do(tid bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare t transfers%rowtype; dest text; term bigint;
begin
  select * into t from transfers where id = tid;
  if t.transfer_type = 'خارجي' then
    if not t.archived and t.effective_date <= current_date and t.termination_id is null then
      insert into terminations (employee_id, termination_type, termination_date, decision_number, decision_date, authority, notes)
      values (t.employee_id, 'النقل لجهة أخرى', t.effective_date, t.decision_number, t.decision_date, t.authority, 'نقل خارج الجامعة إلى ' || t.to_entity)
      returning id into term;
      update transfers set termination_id = term where id = tid;
    elsif not t.archived and t.termination_id is not null then
      update terminations set archived = false where id = t.termination_id and archived;   -- استرجاع حركة كانت محذوفة
    elsif t.archived and t.termination_id is not null then
      update terminations set archived = true where id = t.termination_id;
    end if;
    return;
  end if;
  select to_entity into dest from transfers where employee_id = t.employee_id and not archived and update_current
    and transfer_type = 'داخلي' and effective_date <= current_date order by effective_date desc, id desc limit 1;
  if dest is not null then
    update employees set work_entity = dest where id = t.employee_id and work_entity is distinct from dest;
  elsif t.archived and t.update_current then
    update employees set work_entity = t.from_entity where id = t.employee_id and work_entity = t.to_entity;
  end if;
end $function$;

create or replace function public.apply_due_transfers()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record;
begin
  if auth.uid() is not null and not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  for r in select id from transfers where not applied and not archived and effective_date <= current_date order by effective_date, id loop
    perform transfer_do(r.id);
    update transfers set applied = true where id = r.id;
  end loop;
end $function$;

create or replace function public.refresh_service_status()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare n integer;
begin
  if auth.uid() is not null and not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  update public.employees e set service_status = 'منتهية خدمته'
   where e.service_status <> 'منتهية خدمته'
     and exists (select 1 from public.terminations t where t.employee_id = e.id and not t.archived
                  and t.reinstated_date is null and t.termination_date <= current_date);
  get diagnostics n = row_count;
  return n;
end $function$;

create or replace function public.refresh_current_posts()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare n integer := 0; v bigint;
begin
  if auth.uid() is not null and not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  for v in select distinct employee_id from public.posts where employee_id is not null
           union select id from public.employees where current_post is not null loop
    perform public.post_sync_emp(v); n := n + 1;
  end loop;
  return n;
end $function$;

create or replace function public.tg_period_conflict()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare msg text; r record; t record;
begin
  if auth.uid() is null or new.archived or new.conflict_ok or new.start_date is null or new.employee_id is null or coalesce(new.stage, '') = 'مسحوب' then return new; end if;
  if tg_op = 'UPDATE' and new.employee_id = old.employee_id and not (old.archived and not new.archived) and coalesce(old.stage, '') <> 'مسحوب' and new.start_date is not distinct from old.start_date
     and (new.end_date is not distinct from old.end_date or old.end_date is null or (new.end_date is not null and new.end_date <= old.end_date)) then return new; end if;
  for r in
    select 'إجازة' k, l.leave_type typ, l.start_date s, coalesce(l.return_date - 1, l.end_date) e from public.leaves l
     where l.employee_id = new.employee_id and not l.archived and coalesce(l.stage, '') <> 'مسحوب' and not (tg_table_name = 'leaves' and l.id = new.id)
       and daterange(l.start_date, greatest(l.start_date, coalesce(least(l.return_date - 1, l.end_date), l.return_date - 1, l.end_date, 'infinity'::date)), '[]')
           && daterange(new.start_date, greatest(new.start_date, coalesce(new.end_date, 'infinity'::date)), '[]')
    union all
    select 'ندب', s.secondment_type, s.start_date, coalesce(s.return_date - 1, s.end_date) from public.secondments s
     where s.employee_id = new.employee_id and not s.archived and coalesce(s.stage, '') <> 'مسحوب' and not (tg_table_name = 'secondments' and s.id = new.id)
       and daterange(s.start_date, greatest(s.start_date, coalesce(least(s.return_date - 1, s.end_date), s.return_date - 1, s.end_date, 'infinity'::date)), '[]')
           && daterange(new.start_date, greatest(new.start_date, coalesce(new.end_date, 'infinity'::date)), '[]')
    limit 3 loop
    msg := coalesce(msg || '، ', '') || format('%s (%s) من %s إلى %s', r.k, coalesce(r.typ, '-'), to_char(r.s, 'DD/MM/YYYY'), coalesce(to_char(r.e, 'DD/MM/YYYY'), 'مفتوح'));
  end loop;
  select termination_date, termination_type into t from public.terminations
   where employee_id = new.employee_id and not archived and reinstated_date is null and termination_date < new.start_date
   order by termination_date limit 1;
  if t.termination_date is not null then
    msg := coalesce(msg || '، ', '') || format('الموظف منتهية خدمته (%s) من %s', coalesce(t.termination_type, '-'), to_char(t.termination_date, 'DD/MM/YYYY'));
  end if;
  if msg is not null then raise exception 'تعارض: %', msg using errcode = 'P0001', hint = 'conflict'; end if;
  return new;
end $function$;

create or replace function public.tg_audit()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_name text;
  v_old jsonb := case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end;
  v_new jsonb := case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end;
begin
  select display_name into v_name from public.profiles where id = auth.uid();
  insert into public.audit_log (user_id, user_name, table_name, record_id, action, old_data, new_data)
  values (
    auth.uid(), v_name, tg_table_name,
    coalesce(v_new->>'id', v_old->>'id', v_new->>'decision_id' || ':' || (v_new->>'employee_id'),
             v_old->>'decision_id' || ':' || (v_old->>'employee_id'),
             v_new->>'employee_id', v_old->>'employee_id', '-'),
    case tg_op when 'INSERT' then 'إضافة' when 'UPDATE' then 'تعديل' else 'حذف' end,
    v_old, v_new);
  return coalesce(new, old);
end $function$;

create or replace function public.pw_changed() returns void language plpgsql security definer set search_path to 'public' as $f$
declare h text; cur text;
begin
  select f.h into h from public.pw_force f where f.user_id = auth.uid();
  select md5(u.encrypted_password) into cur from auth.users u where u.id = auth.uid();
  if h is not null and h = cur then raise exception 'لازم تغيّر كلمة المرور الأول'; end if;
  update public.profiles set must_change_pw = false where id = auth.uid();
  delete from public.pw_force where user_id = auth.uid();
end $f$;

create or replace function public.tg_fac_termination_sync() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare pid bigint := coalesce(new.person_id, old.person_id);
begin
  if public.fac_ended(pid) then
    update public.fac_people set status = 'منتهية خدمته', updated_at = now() where id = pid and coalesce(status, 'بالخدمة') = 'بالخدمة';
  elsif tg_op <> 'INSERT' and public.fac_term_on(to_jsonb(old)) then     -- كان منتهي بالقرار ده، والقرار اتلغى أو اتأجل
    update public.fac_people set status = 'بالخدمة', updated_at = now() where id = pid and status = 'منتهية خدمته';
  end if;
  return coalesce(new, old);
end $f$;

create or replace function public.tg_fac_promotion_sync() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare j jsonb := to_jsonb(new); o jsonb := case when tg_op = 'UPDATE' then to_jsonb(old) end; was boolean := false; dead boolean; prev record;
begin
  dead := new.archived or j->>'withdrawn_date' is not null;
  if o is not null then was := exists (select 1 from public.fac_people p where p.id = new.person_id and p.rank is not distinct from old.to_rank and p.rank_date is not distinct from old.effective_date) and not old.archived; end if;
  if was and (dead or new.effective_date > current_date) then
    -- الترقية المطبقة اتلغت: يرجع لوظيفته قبلها. تاريخها من آخر ترقية متسجلة ليها، ولو مش متسجل يفضل فاضي (مفيش تاريخ مخترع)
    select r.to_rank, r.effective_date into prev from public.fac_promotions r where r.person_id = new.person_id and r.id <> new.id and not r.archived
       and to_jsonb(r)->>'withdrawn_date' is null and r.effective_date <= current_date order by r.effective_date desc, r.id desc limit 1;
    update public.fac_people set rank = coalesce(nullif(new.from_rank, ''), prev.to_rank, rank), updated_at = now(),
           rank_date = case when prev.to_rank is not null and (nullif(new.from_rank, '') is null or prev.to_rank = new.from_rank) then prev.effective_date end where id = new.person_id;
  elsif not dead and new.effective_date <= current_date then
    update public.fac_people set rank = new.to_rank, rank_date = new.effective_date, updated_at = now()
     where id = new.person_id and (was or rank_date is null or rank_date <= new.effective_date);
  end if;
  return new;
end $f$;

-- 5) سياسات الجداول
alter policy app_settings_update on public.app_settings using (public.can_set(key)) with check (public.can_set(key));
alter policy app_settings_write on public.app_settings with check (public.can_set(key));
alter policy employees_select on public.employees using ((select public.has_any_role()) and ((not (select public.entity_only())) or work_entity = any ((select public.my_entities())::text[])));
alter policy fac_leave_fix_log_admin on public.fac_leave_fix_log using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy topic_actions_fac_ins on public.topic_actions with check (by_user = (select auth.uid()) and (select public.has_role('fac_correspondence'))
  and exists (select 1 from public.topics t where t.id = topic_actions.topic_id and t.category = 'أعضاء هيئة التدريس'));
-- إرفاق مستند وقت القرار كان بيترفض دايمًا (الشرط كان بيقارن اسم نوع الطلب بدل مسار الملف)
alter policy req_files_insert on storage.objects with check (bucket_id = 'requests' and (public.req_can_edit(public.req_path_id(name))
  or exists (select 1 from public.requests r join public.req_types t on t.code = r.type_code
              where r.id = public.req_path_id(objects.name) and r.status = 'decision' and (public.has_role('admin') or public.has_role('admin_hr') or public.has_role(t.review_role)))));
drop policy if exists pw_delete on public.payroll_wages;
create policy pw_delete on public.payroll_wages for delete to authenticated using ((select public.has_role('admin')) or (select public.has_role('admin_hr')));

-- 6) سرعة: فحص الدور يتحسب مرة لكل طلب مش مرة لكل صف (نفس الصلاحيات بالظبط)
do $w$
declare p record; q text; c text; rx text := '(?<!SELECT )(?<![a-z_.])((?:public\.)?(?:has_role|can_read|fac_scr)\(''[a-z_]+''::text\)|(?:public\.)?(?:fac_any|fac_read|fac_write|is_active_user|is_admin|entity_only)\(\))';
begin
  for p in select * from pg_policies where schemaname = 'public' loop
    q := regexp_replace(p.qual, rx, '( SELECT \1)', 'g'); c := regexp_replace(p.with_check, rx, '( SELECT \1)', 'g');
    if q is distinct from p.qual or c is distinct from p.with_check then
      execute format('alter policy %I on %I.%I', p.policyname, p.schemaname, p.tablename) || coalesce(' using (' || q || ')', '') || coalesce(' with check (' || c || ')', '');
    end if;
  end loop;
end $w$;

-- 7) سجل التدقيق على النقل والبيرول
drop trigger if exists audit_transfers on public.transfers;
create trigger audit_transfers after insert or update or delete on public.transfers for each row execute function public.tg_audit();
drop trigger if exists zz_activity on public.transfers;
create trigger zz_activity after insert or update or delete on public.transfers for each row execute function public.act_trg('hr');
drop trigger if exists audit_payroll_wages on public.payroll_wages;
create trigger audit_payroll_wages after insert or update or delete on public.payroll_wages for each row execute function public.tg_audit();

-- 8) صلاحيات زيادة مالهاش لازمة
revoke truncate, trigger, references on all tables in schema public from anon, authenticated;
do $m$ begin if current_setting('server_version_num')::int >= 170000 then execute 'revoke maintain on all tables in schema public from anon, authenticated'; end if; end $m$;
revoke execute on function public.transfer_do(bigint), public.transfer_apply(), public.post_sync_emp(bigint), public.tg_pw_force(), public.fac_ended(bigint), public.fac_term_on(jsonb) from public, anon, authenticated;
revoke execute on function public.session_ok(), public.has_any_role(), public.budget_ok(), public.can_set(text) from public, anon;
grant execute on function public.session_ok(), public.has_any_role(), public.budget_ok(), public.can_set(text) to authenticated;
commit;
select 'تمام: ملف 172 اشتغل ✓' as النتيجة, (select count(*) from hr_undo.ddl where f = 172) as تعريفات_محفوظة_للرجوع;
