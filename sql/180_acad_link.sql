-- 180: ربط المنصب الأكاديمي بسجل عضو هيئة التدريس نفسه (مش بالاسم بس). بيتشغل مرة واحدة، ولو اتكرر مفيش ضرر.
begin;
alter table public.academic_posts add column if not exists person_id bigint references public.fac_people(id) on delete set null;
create index if not exists academic_posts_person_i on public.academic_posts (person_id) where person_id is not null;
commit;
notify pgrst, 'reload schema';
select 'تمام: ملف 180 اشتغل ✓' as النتيجة;
