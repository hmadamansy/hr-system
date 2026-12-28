-- 174: فحص بعد تشغيل 172 و173. بيقرا بس وما بيغيّرش حاجة. كل السطور لازم تبقى ✓
with f(n) as (values ('session_ok'),('can_set'),('bulk_undo'),('daily_refresh'),('home_tasks'),('month_report'),('tg_topic_no')),
c(k, ok) as (
  select 'دالة ' || n, exists (select 1 from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = n) from f
  union all select 'جدول ' || t, to_regclass('public.' || t) is not null from unnest(array['bulk_batches','acad_post_terms','nid_import_log','pw_force','sys_daily']) t
  union all select 'RLS شغال على كل الجداول', not exists (select 1 from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity)
  union all select 'الزائر من غير دخول مالوش أي جدول', not exists (select 1 from information_schema.role_table_grants where grantee = 'anon' and table_schema = 'public')
  union all select 'الزائر ما بيشغلش غير دالة التحقق من المستند', not exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.prokind = 'f' and p.proname <> 'verify_doc'
      and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e') and p.prorettype <> 'trigger'::regtype and has_function_privilege('anon', p.oid, 'execute'))
  union all select 'المستخدم ما يقدرش يفضّي جدول', not exists (select 1 from information_schema.role_table_grants where grantee = 'authenticated' and table_schema = 'public' and privilege_type = 'TRUNCATE')
  union all select 'سجل التدقيق على النقل والبيرول', (select count(*) from pg_trigger where tgname in ('audit_transfers', 'audit_payroll_wages')) = 2
  union all select 'النسخة المحفوظة للرجوع', (select count(*) from hr_undo.ddl where f = 172) > 100)
select k as البند, case when ok then '✓' else '✗ راجعه' end as النتيجة from c order by ok, k;
