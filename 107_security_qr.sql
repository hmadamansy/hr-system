-- =====================================================================
-- 107: تأمين الحسابات (تغيير كلمة المرور الإجباري + التحقق بخطوتين) + QR التحقق من المستندات
-- آمن لو اتشغل أكتر من مرة. مفيش فيه حذف لأي بيانات.
-- يتشغل بعد 106، مرة واحدة في Supabase -> SQL Editor -> الصق الملف كله -> Run
-- =====================================================================

-- 1) تغيير كلمة المرور الإجباري
alter table public.profiles add column if not exists must_change_pw boolean not null default false;

create or replace function public.pw_changed() returns void language sql security definer set search_path = public as $$
  update public.profiles set must_change_pw = false where id = auth.uid();
$$;
grant execute on function public.pw_changed() to authenticated;

-- مدير النظام يفرض تغيير كلمة المرور على مستخدم (أو على الكل ما عدا نفسه)
create or replace function public.admin_force_pw(p_nid text default null) returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if not public.has_role('admin') then raise exception 'للمدير فقط'; end if;
  update public.profiles set must_change_pw = true
   where (p_nid is not null and national_id = p_nid) or (p_nid is null and id <> auth.uid());
  get diagnostics n = row_count; return n;
end $$;
grant execute on function public.admin_force_pw(text) to authenticated;

-- 2) التحقق بخطوتين (TOTP): بيانات الحالة وإعادة الضبط لمدير النظام
create or replace function public.mfa_status() returns table (user_id uuid, enrolled boolean) language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role('admin') then raise exception 'للمدير فقط'; end if;
  return query select p.id, exists (select 1 from auth.mfa_factors f where f.user_id = p.id and f.status = 'verified') from public.profiles p;
exception when undefined_table then
  return query select p.id, false from public.profiles p;
end $$;
grant execute on function public.mfa_status() to authenticated;

create or replace function public.admin_reset_mfa(p_nid text) returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if not public.has_role('admin') then raise exception 'للمدير فقط'; end if;
  delete from auth.mfa_factors where user_id = (select id from public.profiles where national_id = p_nid);
  get diagnostics n = row_count; return n;
end $$;
grant execute on function public.admin_reset_mfa(text) to authenticated;

-- 3) QR التحقق من المستندات
create table if not exists public.doc_verifications (
  id bigserial primary key,
  code text not null unique,
  kind text not null,                -- قرار / مذكرة / إفادة / بيان حالة / كارنيه …
  ref text,                          -- رقم المستند أو القرار
  title text,
  subject text,                      -- صاحب الشأن (بيظهر مقنّع في صفحة التحقق)
  issued_by uuid default auth.uid(), issued_by_name text,
  issued_at timestamptz not null default now(),
  revoked boolean not null default false, revoked_at timestamptz, revoked_reason text);
create index if not exists doc_verifications_issued_idx on public.doc_verifications (issued_at desc);
alter table public.doc_verifications enable row level security;
drop policy if exists doc_verifications_sel on public.doc_verifications;
create policy doc_verifications_sel on public.doc_verifications for select to authenticated using (public.has_role('admin') or issued_by = auth.uid());
revoke all on public.doc_verifications from anon;
grant select on public.doc_verifications to authenticated;

-- تسجيل مستند صادر: بيرجع كود التحقق (عشوائي، مش بيتخمّن)
create or replace function public.doc_stamp(p_kind text, p_ref text, p_title text, p_subject text) returns text
language plpgsql security definer set search_path = public as $$
declare c text; nm text;
begin
  if not public.is_active_user() then raise exception 'غير مصرّح'; end if;
  select display_name into nm from public.profiles where id = auth.uid();
  loop
    c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
    exit when not exists (select 1 from public.doc_verifications where code = c);
  end loop;
  insert into public.doc_verifications (code, kind, ref, title, subject, issued_by_name) values (c, left(p_kind, 60), left(p_ref, 80), left(p_title, 200), left(p_subject, 200), nm);
  return c;
end $$;
grant execute on function public.doc_stamp(text, text, text, text) to authenticated;

-- التحقق العلني (من غير تسجيل دخول): بيرجع أقل قدر من البيانات، والاسم مقنّع
create or replace function public.verify_doc(p_code text) returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.doc_verifications; masked text;
begin
  select * into r from public.doc_verifications where code = upper(trim(p_code));
  if not found then return jsonb_build_object('found', false); end if;
  select string_agg(case when i = 1 then w else left(w, 1) || repeat('*', 2) end, ' ') into masked
    from (select w, row_number() over () as i from regexp_split_to_table(coalesce(r.subject, ''), '\s+') as w where w <> '') x;
  return jsonb_build_object('found', true, 'valid', not r.revoked, 'kind', r.kind, 'ref', r.ref, 'title', r.title, 'subject', masked,
    'issued_at', r.issued_at, 'revoked_at', r.revoked_at, 'revoked_reason', r.revoked_reason);
end $$;
grant execute on function public.verify_doc(text) to anon, authenticated;

-- إلغاء مستند (مثلًا لو صدر بالخطأ): مدير النظام فقط
create or replace function public.doc_revoke(p_code text, p_reason text, p_undo boolean default false) returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role('admin') then raise exception 'للمدير فقط'; end if;
  update public.doc_verifications set revoked = not p_undo, revoked_at = case when p_undo then null else now() end, revoked_reason = case when p_undo then null else left(p_reason, 300) end where code = upper(trim(p_code));
end $$;
grant execute on function public.doc_revoke(text, text, boolean) to authenticated;
grant usage, select on sequence public.doc_verifications_id_seq to authenticated;

-- QR الكارنيه: كود ثابت لكل شخص (من غير ما يتولّد كود جديد كل طباعة)، والصفحة العامة بتعرض حالته الحالية من البيانات نفسها
alter table public.doc_verifications add column if not exists person_table text;
alter table public.doc_verifications add column if not exists person_id bigint;
create unique index if not exists doc_verifications_card_uq on public.doc_verifications (person_table, person_id) where person_table is not null;

create or replace function public.card_stamp(p_table text, p_ids bigint[]) returns table (pid bigint, code text)
language plpgsql security definer set search_path = public as $$
declare i bigint; c text; nm text; nme text;
begin
  if not (public.has_role('admin') or public.has_role('hr_cards') or public.has_role('fac_cards')) then raise exception 'غير مصرّح'; end if;
  if p_table not in ('employees', 'fac_people') then raise exception 'جدول غير مسموح'; end if;
  nme := (select display_name from public.profiles where id = auth.uid());
  foreach i in array p_ids loop
    select d.code into c from public.doc_verifications d where d.person_table = p_table and d.person_id = i;
    if c is null then
      if p_table = 'employees' then select full_name into nm from public.employees where id = i; else select name into nm from public.fac_people where id = i; end if;
      continue when nm is null;
      loop
        c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
        exit when not exists (select 1 from public.doc_verifications d where d.code = c);
      end loop;
      insert into public.doc_verifications (code, kind, ref, title, subject, issued_by_name, person_table, person_id) values (c, 'كارنيه', null, 'بطاقة تعريف', nm, nme, p_table, i);
    end if;
    pid := i; code := c; return next;
  end loop;
end $$;
grant execute on function public.card_stamp(text, bigint[]) to authenticated;
revoke execute on function public.card_stamp(text, bigint[]) from public, anon;

-- التحقق العلني: الكارنيه بيتحقق من الحالة الحالية (ساري لو لسه بالخدمة)
create or replace function public.verify_doc(p_code text) returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.doc_verifications; masked text; nm text; st text; ent text; live boolean := true;
begin
  select * into r from public.doc_verifications where code = upper(trim(p_code));
  if not found then return jsonb_build_object('found', false); end if;
  nm := r.subject;
  if r.person_table = 'employees' then
    select full_name, service_status, work_entity into nm, st, ent from public.employees where id = r.person_id; live := coalesce(st, 'بالخدمة') = 'بالخدمة';
  elsif r.person_table = 'fac_people' then
    select name, status, college into nm, st, ent from public.fac_people where id = r.person_id; live := coalesce(st, 'بالخدمة') = 'بالخدمة';
  end if;
  select string_agg(case when i = 1 then w else left(w, 1) || repeat('*', 2) end, ' ') into masked
    from (select w, row_number() over () as i from regexp_split_to_table(coalesce(nm, ''), '\s+') as w where w <> '') x;
  return jsonb_build_object('found', true, 'valid', (not r.revoked) and live, 'kind', r.kind, 'ref', r.ref, 'title', r.title, 'subject', masked,
    'issued_at', r.issued_at, 'revoked_at', r.revoked_at, 'revoked_reason', case when r.revoked then r.revoked_reason when not live then 'صاحب البطاقة لم يعد بالخدمة' end,
    'entity', case when r.person_table is not null then ent end, 'dynamic', r.person_table is not null);
end $$;
grant execute on function public.verify_doc(text) to anon, authenticated;

-- الدوال دي لمستخدمي النظام بس (مش للزوار)
revoke execute on function public.pw_changed() from public, anon;
revoke execute on function public.admin_force_pw(text) from public, anon;
revoke execute on function public.mfa_status() from public, anon;
revoke execute on function public.admin_reset_mfa(text) from public, anon;
revoke execute on function public.doc_stamp(text, text, text, text) from public, anon;
revoke execute on function public.doc_revoke(text, text, boolean) from public, anon;
