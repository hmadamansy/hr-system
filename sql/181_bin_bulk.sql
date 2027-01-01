-- 181: العمليات الجماعية لمدير النظام بس، وسلة المحذوفات: كل مستخدم يشوف اللي هو حذفه أو أضافه، ومدير النظام يشوف الكل.
-- بيتشغل مرة واحدة، ولو اتكرر مفيش ضرر. ما بيغيّرش أي بيانات موظفين.
begin;

-- 1) العمليات الجماعية: كل واحد بيسجّل عمليته (عشان تظهر لمدير النظام)، والعرض والتراجع لمدير النظام بس
drop policy if exists bb_sel on public.bulk_batches;
create policy bb_sel on public.bulk_batches for select to authenticated using (
  (select public.is_admin()) or ((select public.is_active_user()) and by_user = (select auth.uid()) and at > now() - interval '1 minute'));   -- الدقيقة عشان التسجيل نفسه يرجّع رقمه

create or replace function public.bulk_mark(p_id bigint, p_note text) returns void language plpgsql security definer set search_path to 'public' as $f$
begin
  if not public.is_admin() then raise exception 'التراجع عن العمليات الجماعية من صلاحيات مدير النظام بس'; end if;
  update public.bulk_batches b set undone_at = now(), undone_by = auth.uid(), undone_name = public.act_uname(), undo_note = nullif(left(p_note, 300), '') where b.id = p_id;
end $f$;

create or replace function public.bulk_undo(p_id bigint, p_from int default 0, p_n int default 200) returns jsonb language plpgsql set search_path to 'public' as $f$
declare b record; it jsonb; k text; cols text; hit int; done int := 0; skipped jsonb := '[]'; why text; r jsonb; tot int;
  ok_t text[] := array['employees','fac_people','fac_leaves','payroll_wages','salary_entries','leaves','secondments','penalties','promotions','terminations','posts','academic_posts',
                       'fac_terminations','fac_promotions','fac_penalties','fac_wages','fac_vacancies','decisions','topics'];
begin
  if not public.is_admin() then raise exception 'التراجع عن العمليات الجماعية من صلاحيات مدير النظام بس'; end if;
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

-- 2) مين أضاف ومين حذف
create table if not exists public.bin_log (
  tbl text not null, rid bigint not null, made_by uuid, del_by uuid, del_name text, del_at timestamptz, primary key (tbl, rid));
alter table public.bin_log enable row level security;   -- من غير سياسات: القراءة من الدالة bin_list بس
revoke all on public.bin_log from public, anon, authenticated;

create or replace function public.tg_bin() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if tg_op = 'INSERT' then
    if auth.uid() is not null then insert into bin_log (tbl, rid, made_by) values (tg_table_name, new.id, auth.uid()) on conflict (tbl, rid) do update set made_by = excluded.made_by; end if;
  elsif new.archived and not coalesce(old.archived, false) then
    insert into bin_log (tbl, rid, del_by, del_name, del_at) values (tg_table_name, new.id, auth.uid(), case when auth.uid() is not null then public.act_uname() end, now())
      on conflict (tbl, rid) do update set del_by = excluded.del_by, del_name = excluded.del_name, del_at = excluded.del_at;
  else
    update bin_log set del_by = null, del_name = null, del_at = null where tbl = tg_table_name and rid = new.id;
  end if;
  return null;
end $f$;

-- الاسترجاع: اللي حذف أو أضاف السجل، أو مدير النظام. (اللي قاعدة البيانات بترجّعه لوحدها ما بيتمنعش)
create or replace function public.tg_bin_guard() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if auth.uid() is null or pg_trigger_depth() > 1 or public.is_admin() or to_jsonb(old)->>'created_by' = auth.uid()::text
     or exists (select 1 from bin_log b where b.tbl = tg_table_name and b.rid = old.id and auth.uid() in (b.made_by, b.del_by)) then return new; end if;
  raise exception 'السجل ده حذفه مستخدم تاني. الاسترجاع من مدير النظام.';
end $f$;

do $d$ declare t text; begin
  foreach t in array array['leaves','secondments','penalties','promotions','terminations','posts','employees','academic_posts','decisions','fac_people','fac_leaves','fac_penalties','fac_terminations','fac_promotions','fac_scans'] loop
    execute format('drop trigger if exists zz_bin_i on public.%I; drop trigger if exists zz_bin_u on public.%I; drop trigger if exists aa_bin_guard on public.%I', t, t, t);
    execute format('create trigger zz_bin_i after insert on public.%I for each row execute function public.tg_bin()', t);
    execute format('create trigger zz_bin_u after update of archived on public.%I for each row when (old.archived is distinct from new.archived) execute function public.tg_bin()', t);
    execute format('create trigger aa_bin_guard before update of archived on public.%I for each row when (old.archived and not new.archived) execute function public.tg_bin_guard()', t);
  end loop;
end $d$;

-- اللي اتحذف قبل كده: أصحابه من سجل النشاط
insert into public.bin_log (tbl, rid, made_by)
  select distinct on (a.tbl, a.record_id) a.tbl, a.record_id::bigint, a.user_id from public.activity_log a
   where a.action = 'إضافة' and a.user_id is not null and a.record_id ~ '^[0-9]{1,18}$' and a.tbl = any (array['leaves','secondments','penalties','promotions','terminations','posts','employees','academic_posts','decisions','fac_people','fac_leaves','fac_penalties','fac_terminations','fac_promotions','fac_scans']) order by a.tbl, a.record_id, a.id
  on conflict (tbl, rid) do update set made_by = coalesce(bin_log.made_by, excluded.made_by);
insert into public.bin_log (tbl, rid, del_by, del_name, del_at)
  select distinct on (a.tbl, a.record_id) a.tbl, a.record_id::bigint, a.user_id, a.user_name, a.at from public.activity_log a
   where a.action = 'حذف (أرشفة)' and a.user_id is not null and a.record_id ~ '^[0-9]{1,18}$' and a.tbl = any (array['leaves','secondments','penalties','promotions','terminations','posts','employees','academic_posts','decisions','fac_people','fac_leaves','fac_penalties','fac_terminations','fac_promotions','fac_scans']) order by a.tbl, a.record_id, a.id desc
  on conflict (tbl, rid) do update set del_by = excluded.del_by, del_name = excluded.del_name, del_at = excluded.del_at where bin_log.del_at is null;

create or replace function public.bin_list(p_tbl text) returns table (id bigint, del_name text, del_at timestamptz) language plpgsql stable security definer set search_path to 'public' as $f$
begin
  if not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  if not p_tbl = any (array['leaves','secondments','penalties','promotions','terminations','posts','employees','academic_posts','decisions','fac_people','fac_leaves','fac_penalties','fac_terminations','fac_promotions','fac_scans']) then raise exception 'جدول غير مسموح'; end if;
  return query execute format($q$ select x.id::bigint, b.del_name, b.del_at from public.%I x left join public.bin_log b on b.tbl = %L and b.rid = x.id
     where x.archived and ($1 or $2 in (b.made_by, b.del_by) or to_jsonb(x)->>'created_by' = $2::text)
     order by coalesce(b.del_at, (to_jsonb(x)->>'updated_at')::timestamptz) desc nulls last, x.id desc limit 300 $q$, p_tbl, p_tbl) using public.is_admin(), auth.uid();
end $f$;
revoke execute on function public.bin_list(text), public.tg_bin(), public.tg_bin_guard(), public.bulk_mark(bigint, text), public.bulk_undo(bigint, int, int) from public, anon, authenticated;
grant execute on function public.bin_list(text), public.bulk_mark(bigint, text), public.bulk_undo(bigint, int, int) to authenticated;
commit;
notify pgrst, 'reload schema';
select 'تمام: ملف 181 اشتغل ✓' as النتيجة;
