-- 176: الرجوع عن 173. الجداول اللي فيها بيانات (سجل العمليات وتجديدات المناصب) ما بتتمسحش.
begin;
drop trigger if exists topic_no on public.topics;
drop function if exists public.tg_topic_no(), public.bulk_undo(bigint, int, int), public.bulk_mark(bigint, text), public.daily_refresh(), public.fac_due_refresh(), public.home_tasks(), public.month_report(date, date), public.sys_n(text);
drop table if exists public.sys_daily;
drop policy if exists bb_ins on public.bulk_batches;
-- السياسات اللي معتمدة على دوال 172 بتتبدل بدوال أصلية عشان 175 يقدر يشتغل بعد كده
alter policy bb_sel on public.bulk_batches using (public.has_role('admin'));
commit;
notify pgrst, 'reload schema';
select 'رجعنا عن 173 ✓' as النتيجة;
