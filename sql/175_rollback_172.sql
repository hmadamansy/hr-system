-- 175: الرجوع عن 172 (بيرجّع كل دالة وصلاحية زي ما كانت قبله). لو شغّلت 173، شغّل 176 الأول.
begin;
set local search_path = public, extensions;
do $r$ declare x record; begin
  if to_regclass('hr_undo.ddl') is null or not exists (select 1 from hr_undo.ddl where f = 172) then raise exception 'ملف 172 ما اتشغلش، فمفيش حاجة ترجع'; end if;
  for x in select * from hr_undo.ddl where f = 172 and name like 'fn:%' order by seq loop execute x.ddl; end loop;
  for x in select * from hr_undo.ddl where f = 172 and name like 'pol:%' order by seq loop
    if exists (select 1 from pg_policies where format('pol:%s.%s.%s', schemaname, tablename, policyname) = x.name) then execute x.ddl; end if;
  end loop;
end $r$;
drop policy if exists pw_delete on public.payroll_wages;
drop trigger if exists audit_transfers on public.transfers;
drop trigger if exists zz_activity on public.transfers;
drop trigger if exists audit_payroll_wages on public.payroll_wages;
drop trigger if exists pw_force on public.profiles;
drop function if exists public.tg_pw_force(), public.can_set(text), public.budget_ok(), public.has_any_role(), public.session_ok(), public.fac_ended(bigint), public.fac_term_on(jsonb);
drop table if exists public.pw_force;
grant truncate, trigger, references on all tables in schema public to authenticated;
grant execute on function public.transfer_do(bigint), public.transfer_apply(), public.post_sync_emp(bigint) to authenticated;
delete from hr_undo.ddl where f = 172;
commit;
select 'رجعنا عن 172 ✓' as النتيجة;
