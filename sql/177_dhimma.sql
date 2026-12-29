-- 177: إقرارات الذمة المالية: تسجيل تاريخ تقديم الإقرار + المنتهية خدمتهم. لازم 172 الأول. آمن تشغّله أكتر من مرة.
-- ما بيغيّرش أي بيانات موجودة. للرجوع: drop function public.dhimma_ended(date,date); drop table public.dhimma_decl;
begin;
set local search_path = public, extensions;
do $c$ begin if to_regprocedure('public.session_ok()') is null then raise exception 'شغّل 172_security.sql الأول'; end if; end $c$;

create table if not exists public.dhimma_decl (
  id bigserial primary key, kind text not null check (kind in ('emp', 'fac')), person_id bigint not null,
  decl_type text not null, decl_date date not null check (decl_date >= date '1975-11-01'),
  batch uuid, created_by uuid default auth.uid(), created_at timestamptz not null default now(), unique (kind, person_id, decl_type, decl_date));
-- «مطالبة» = اتبعتله مطالبة بالإقرار (مش إقرار، ومش داخلة في حساب المواعيد)
alter table public.dhimma_decl drop constraint if exists dhimma_decl_decl_type_check;
alter table public.dhimma_decl add constraint dhimma_decl_decl_type_check check (decl_type in ('بداية خدمة', 'دوري', 'نهاية خدمة', 'مطالبة'));
create index if not exists dhimma_decl_batch_idx on public.dhimma_decl (batch);
alter table public.dhimma_decl enable row level security;
drop policy if exists dd_sel on public.dhimma_decl; drop policy if exists dd_ins on public.dhimma_decl; drop policy if exists dd_del on public.dhimma_decl;
create policy dd_sel on public.dhimma_decl for select to authenticated using ((select public.has_role('service_docs')) or (select public.has_role('admin_docs')) or (select public.has_role('viewer')) or (select public.has_role('admin')));
create policy dd_ins on public.dhimma_decl for insert to authenticated with check (created_by = (select auth.uid()) and decl_date <= current_date + 1 and ((select public.has_role('service_docs')) or (select public.has_role('admin_docs')) or (select public.has_role('admin'))));
create policy dd_del on public.dhimma_decl for delete to authenticated using ((select public.has_role('service_docs')) or (select public.has_role('admin_docs')) or (select public.has_role('admin')));
drop trigger if exists audit_dhimma_decl on public.dhimma_decl;
create trigger audit_dhimma_decl after insert or update or delete on public.dhimma_decl for each row execute function public.tg_audit();

-- اللي انتهت خدمتهم في فترة (من غير الوفاة والقرارات المسحوبة والملغية واللي رجعوا)
create or replace function public.dhimma_ended(p_from date, p_to date) returns table (kind text, person_id bigint, name text, nid text, ent text, sub text, job text, hire date, end_date date, reason text)
language plpgsql stable security definer set search_path = public as $f$
begin
  if not (has_role('service_docs') or has_role('admin_docs') or has_role('viewer') or has_role('admin')) then raise exception 'مش من صلاحياتك' using errcode = '42501'; end if;
  return query
  select distinct on (1, 2) x.* from (
    select 'emp'::text, e.id::bigint, e.full_name::text, e.national_id::text, e.work_entity::text, ''::text, e.job_title::text, e.appointment_date::date, t.termination_date::date, t.termination_type::text
      from terminations t join employees e on e.id = t.employee_id
     where not coalesce(t.archived, false) and not coalesce(e.archived, false) and to_jsonb(t)->>'withdrawn_date' is null and t.reinstated_date is null and t.termination_date between p_from and p_to
       and coalesce(t.termination_type, '') !~ 'وفا[ةه]' and e.id not in (select external_ids())
    union all
    select 'fac', p.id::bigint, concat_ws(' ', nullif(to_jsonb(p)->>'title_prefix', ''), p.name), p.nid::text, p.college::text, coalesce(p.dept, '')::text, p.rank::text, p.hire_date::date, t.termination_date::date, t.termination_type::text
      from fac_terminations t join fac_people p on p.id = t.person_id
     where not coalesce(t.archived, false) and not coalesce(p.archived, false) and to_jsonb(t)->>'withdrawn_date' is null and to_jsonb(t)->>'reinstated_date' is null and t.termination_date between p_from and p_to
       and coalesce(t.termination_type, '') !~ 'وفا[ةه]') x order by 1, 2, 9 desc;
end $f$;
revoke all on public.dhimma_decl from anon; revoke update, truncate, trigger, references on public.dhimma_decl from authenticated;
grant select, insert, delete on public.dhimma_decl to authenticated; grant usage on sequence public.dhimma_decl_id_seq to authenticated;
revoke execute on function public.dhimma_ended(date, date) from public, anon; grant execute on function public.dhimma_ended(date, date) to authenticated;
commit;
notify pgrst, 'reload schema';
select 'تمام: ملف 177 اشتغل ✓' as النتيجة;
