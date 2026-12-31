-- 178: فتح مرفقات القرارات لمن يعدّل البيانات + قائمة الكليات الجديدة
-- السبب: صاحب صلاحية «تعديل بيانات» كان بيشوف القرار في الشاشة، لكن فتح الملف نفسه مرفوض.
-- وكمان: رفع سكان القرار من شاشة المناصب الأكاديمية (في مجلد acad بس). مفيش صلاحية مسح ملفات. وتشغيله أكتر من مرة مالوش ضرر.
begin;
drop policy if exists fac_decisions_select_edit on storage.objects;
create policy fac_decisions_select_edit on storage.objects for select to authenticated
  using (bucket_id = 'fac_decisions' and (select public.has_role('edit_faculty')));
drop policy if exists decisions_files_select_edit on storage.objects;
create policy decisions_files_select_edit on storage.objects for select to authenticated
  using (bucket_id = 'decisions' and (select public.has_role('edit_person')));
-- سكان قرارات المناصب الأكاديمية: رفع + شوف + أرشفة المرفوع من نفس الشاشة
drop policy if exists fac_decisions_acad_ins on storage.objects;
create policy fac_decisions_acad_ins on storage.objects for insert to authenticated
  with check (bucket_id = 'fac_decisions' and (storage.foldername(name))[1] = 'acad' and ((select public.has_role('academic')) or (select public.has_role('edit_faculty'))));
drop policy if exists fac_scans_acad_sel on public.fac_scans;
create policy fac_scans_acad_sel on public.fac_scans for select to authenticated
  using (category = 'المناصب الأكاديمية' and (select public.has_role('academic')));
drop policy if exists fac_scans_acad_ins on public.fac_scans;
create policy fac_scans_acad_ins on public.fac_scans for insert to authenticated
  with check (category = 'المناصب الأكاديمية' and file_path like 'acad/%' and ((select public.has_role('academic')) or (select public.has_role('edit_faculty'))));
drop policy if exists fac_scans_acad_upd on public.fac_scans;
create policy fac_scans_acad_upd on public.fac_scans for update to authenticated
  using (category = 'المناصب الأكاديمية' and file_path like 'acad/%' and ((select public.has_role('academic')) or (select public.has_role('edit_faculty'))))
  with check (category = 'المناصب الأكاديمية' and file_path like 'acad/%' and ((select public.has_role('academic')) or (select public.has_role('edit_faculty'))));
drop policy if exists fac_decisions_acad_sel on storage.objects;
create policy fac_decisions_acad_sel on storage.objects for select to authenticated
  using (bucket_id = 'fac_decisions' and (select public.has_role('academic')) and exists (select 1 from public.fac_scans s where s.file_path = objects.name and s.category = 'المناصب الأكاديمية'));
create index if not exists fac_scans_file_path_i on public.fac_scans (file_path);
-- إضافة كلية جديدة للقائمة: مسموحة لمسؤولي هيئة التدريس والمناصب على المفتاح ده بس، مش باقي الإعدادات
drop policy if exists app_settings_col_ins on public.app_settings;
create policy app_settings_col_ins on public.app_settings for insert to authenticated
  with check (key = 'fac.extra_colleges' and ((select public.has_role('faculty')) or (select public.has_role('edit_faculty')) or (select public.has_role('admin_fac')) or (select public.has_role('academic'))));
drop policy if exists app_settings_col_upd on public.app_settings;
create policy app_settings_col_upd on public.app_settings for update to authenticated
  using (key = 'fac.extra_colleges' and ((select public.has_role('faculty')) or (select public.has_role('edit_faculty')) or (select public.has_role('admin_fac')) or (select public.has_role('academic'))))
  with check (key = 'fac.extra_colleges' and ((select public.has_role('faculty')) or (select public.has_role('edit_faculty')) or (select public.has_role('admin_fac')) or (select public.has_role('academic'))));
commit;
notify pgrst, 'reload schema';
select 'تمام: ملف 178 اشتغل ✓' as النتيجة;
