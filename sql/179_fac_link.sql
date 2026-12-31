-- 179: ربط شاشات هيئة التدريس ببعضها: الاستبقاء والتحويل لمتفرغ، واللقب العلمي، والدرجة المالية مع الترقية
-- وكمان: السماح بتسجيل معيّن جديد لسه رقمه القومي ناقص، وإنهاء خدمة تاريخه لسه ناقص.
-- الملف ما بيغيّرش بيانات أي عضو متسجل، وتشغيله أكتر من مرة مالوش ضرر. محتاج 172 و173 و177 قبله.
begin;
alter table public.fac_people alter column nid drop not null;
alter table public.fac_terminations alter column termination_date drop not null;
alter table public.fac_terminations add column if not exists keep_until date, add column if not exists after_kind text;
alter table public.fac_promotions add column if not exists promo_kind text;
comment on column public.fac_terminations.keep_until is 'مستبقى بالوظيفة حتى (الترك الفعلي من اليوم التالي)';
comment on column public.fac_terminations.after_kind is 'متفرغ = بيتحول لمتفرغ ويفضل بالخدمة';
comment on column public.fac_promotions.promo_kind is 'لقب علمي = لقب من غير درجة مالية. فاضي = ترقية بدرجة';

-- 1) بلوغ المعاش مع التحويل لمتفرغ مش بيخلّي العضو «منتهية خدمته». وأي إنهاء تاني زي ما هو
create or replace function public.fac_term_on(t jsonb) returns boolean language sql stable set search_path to 'public' as $f$
  select not coalesce((t->>'archived')::boolean, false) and t->>'withdrawn_date' is null and t->>'reinstated_date' is null and coalesce(t->>'after_kind', '') <> 'متفرغ'
     and coalesce((t->>'keep_until')::date + 1, (t->>'termination_date')::date, current_date) <= current_date;
$f$;
create or replace function public.fac_emer_on(t jsonb) returns boolean language sql stable set search_path to 'public' as $f$
  select not coalesce((t->>'archived')::boolean, false) and t->>'withdrawn_date' is null and t->>'reinstated_date' is null and coalesce(t->>'after_kind', '') = 'متفرغ'
     and coalesce((t->>'keep_until')::date + 1, (t->>'termination_date')::date) <= current_date;
$f$;
revoke execute on function public.fac_emer_on(jsonb) from public, anon, authenticated;

create or replace function public.tg_fac_termination_sync() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare pid bigint := coalesce(new.person_id, old.person_id); was boolean := tg_op <> 'INSERT' and coalesce(public.fac_emer_on(to_jsonb(old)), false); now_on boolean := tg_op <> 'DELETE' and coalesce(public.fac_emer_on(to_jsonb(new)), false);
begin
  if public.fac_ended(pid) then
    update public.fac_people set status = 'منتهية خدمته', updated_at = now() where id = pid and coalesce(status, 'بالخدمة') = 'بالخدمة';
  elsif tg_op <> 'INSERT' and public.fac_term_on(to_jsonb(old)) then     -- كان منتهي بالقرار ده، والقرار اتلغى أو اتأجل
    update public.fac_people set status = 'بالخدمة', updated_at = now() where id = pid and status = 'منتهية خدمته';
  end if;
  if now_on and not was then
    update public.fac_people set rank_kind = 'متفرغ', updated_at = now() where id = pid and rank_kind is distinct from 'متفرغ';
  elsif was and not now_on then
    update public.fac_people set rank_kind = 'عادي', updated_at = now() where id = pid and rank_kind = 'متفرغ';
  end if;
  return coalesce(new, old);
end $f$;

-- 2) الترقية بتحدّث الوظيفة والأقدمية والدرجة المالية واللقب مع بعض. واللقب العلمي بيغيّر الوظيفة وتاريخ اللقب بس، والدرجة بتفضل
create or replace function public.fac_rank_prefix(r text, cur text) returns text language sql immutable set search_path to 'public' as $f$
  select case when coalesce(cur, '') in ('', 'د', 'د.', 'أ.د', 'أ.د.', 'أ.م.د', 'أ.م.د.', 'أ.م', 'م.م', 'م.م.', 'م', 'م.') then case r when 'أستاذ' then 'أ.د' when 'أستاذ مساعد' then 'أ.م.د' when 'مدرس' then 'د' else cur end else cur end;
$f$;
revoke execute on function public.fac_rank_prefix(text, text) from public, anon, authenticated;
create or replace function public.tg_fac_promotion_sync() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare j jsonb := to_jsonb(new); o jsonb := case when tg_op = 'UPDATE' then to_jsonb(old) end; was boolean := false; dead boolean; ttl boolean := coalesce(j->>'promo_kind', '') = 'لقب علمي'; prev record;
begin
  dead := new.archived or j->>'withdrawn_date' is not null;
  if ttl then
    if o is not null then was := not old.archived and o->>'withdrawn_date' is null and exists (select 1 from public.fac_people p where p.id = new.person_id and p.rank is not distinct from old.to_rank and p.rank_kind = 'لقب علمي' and p.title_date is not distinct from old.effective_date); end if;
    if was and (dead or new.effective_date > current_date) then
      update public.fac_people set rank = coalesce(nullif(grade, ''), nullif(new.from_rank, ''), rank), rank_kind = 'عادي', title_date = null, title_prefix = public.fac_rank_prefix(coalesce(nullif(grade, ''), nullif(new.from_rank, ''), rank), title_prefix), updated_at = now() where id = new.person_id;
    elsif not dead and new.effective_date <= current_date then
      update public.fac_people set grade = coalesce(nullif(grade, ''), nullif(rank, new.to_rank), nullif(new.from_rank, '')), rank = new.to_rank, rank_kind = 'لقب علمي', title_date = new.effective_date, title_prefix = public.fac_rank_prefix(new.to_rank, title_prefix), updated_at = now()
       where id = new.person_id and rank_kind is distinct from 'متفرغ' and (was or title_date is null or title_date <= new.effective_date or rank_kind is distinct from 'لقب علمي') and not (rank = new.to_rank and rank_kind = 'عادي');
    end if;
    return new;
  end if;
  if o is not null then was := exists (select 1 from public.fac_people p where p.id = new.person_id and p.rank is not distinct from old.to_rank and p.rank_date is not distinct from old.effective_date) and not old.archived; end if;
  if was and (dead or new.effective_date > current_date) then
    -- الترقية المطبقة اتلغت: يرجع لوظيفته قبلها. تاريخها من آخر ترقية متسجلة ليها، ولو مش متسجل يفضل فاضي (مفيش تاريخ مخترع)
    select r.to_rank, r.effective_date into prev from public.fac_promotions r where r.person_id = new.person_id and r.id <> new.id and not r.archived and coalesce(r.promo_kind, '') <> 'لقب علمي'
       and to_jsonb(r)->>'withdrawn_date' is null and r.effective_date <= current_date order by r.effective_date desc, r.id desc limit 1;
    update public.fac_people set rank = coalesce(nullif(new.from_rank, ''), prev.to_rank, rank), grade = coalesce(nullif(new.from_rank, ''), prev.to_rank, grade), title_prefix = public.fac_rank_prefix(coalesce(nullif(new.from_rank, ''), prev.to_rank, rank), title_prefix), updated_at = now(),
           rank_date = case when prev.to_rank is not null and (nullif(new.from_rank, '') is null or prev.to_rank = new.from_rank) then prev.effective_date end where id = new.person_id;
  elsif not dead and new.effective_date <= current_date then
    update public.fac_people set rank = new.to_rank, rank_date = new.effective_date, grade = new.to_rank, rank_kind = case when rank_kind = 'لقب علمي' then 'عادي' else rank_kind end, title_prefix = public.fac_rank_prefix(new.to_rank, title_prefix), updated_at = now()
     where id = new.person_id and (was or rank_date is null or rank_date <= new.effective_date);
  end if;
  return new;
end $f$;

-- 3) التحديث اليومي: اللي استبقاؤه خلص بيتحول لمتفرغ لوحده، والترقيات اللي جه وقتها
create or replace function public.fac_due_refresh() returns int language plpgsql security definer set search_path to 'public' as $f$
declare n int; m int; k int; l int;
begin
  update public.fac_people p set status = 'منتهية خدمته', updated_at = now() where not p.archived and coalesce(p.status, 'بالخدمة') = 'بالخدمة'
     and p.id in (select t.person_id from public.fac_terminations t where not t.archived and t.termination_date <= current_date and public.fac_term_on(to_jsonb(t)));
  get diagnostics n = row_count;
  -- 60 يوم بس لورا: عشان لو حد عدّل نوع الوظيفة بإيده بعد كده ما يترجعش كل يوم
  update public.fac_people p set rank_kind = 'متفرغ', updated_at = now() where not p.archived and coalesce(p.status, 'بالخدمة') = 'بالخدمة' and p.rank_kind is distinct from 'متفرغ'
     and p.id in (select t.person_id from public.fac_terminations t where not t.archived and public.fac_emer_on(to_jsonb(t)) and coalesce(t.keep_until + 1, t.termination_date) >= current_date - 60);
  get diagnostics k = row_count;
  update public.fac_people p set rank = r.to_rank, rank_date = r.effective_date, grade = r.to_rank, rank_kind = case when p.rank_kind = 'لقب علمي' then 'عادي' else p.rank_kind end, title_prefix = public.fac_rank_prefix(r.to_rank, p.title_prefix), updated_at = now()
    from (select distinct on (x.person_id) x.person_id, x.to_rank, x.effective_date from public.fac_promotions x where not x.archived and to_jsonb(x)->>'withdrawn_date' is null and coalesce(x.promo_kind, '') <> 'لقب علمي'
             and x.effective_date between current_date - 60 and current_date order by x.person_id, x.effective_date desc, x.id desc) r
   where p.id = r.person_id and not p.archived and (p.rank_date is null or p.rank_date < r.effective_date);
  get diagnostics m = row_count;
  -- لقب علمي اتسجل بتاريخ مستقبلي وجه وقته
  update public.fac_people p set grade = coalesce(nullif(p.grade, ''), p.rank), rank = r.to_rank, rank_kind = 'لقب علمي', title_date = r.effective_date, title_prefix = public.fac_rank_prefix(r.to_rank, p.title_prefix), updated_at = now()
    from public.fac_promotions r where p.id = r.person_id and not p.archived and not r.archived and to_jsonb(r)->>'withdrawn_date' is null and r.promo_kind = 'لقب علمي' and r.effective_date between current_date - 60 and current_date
     and coalesce((to_jsonb(r)->>'created_at')::date, current_date) < r.effective_date and p.rank is distinct from r.to_rank and p.rank_kind = 'عادي' and (p.rank_date is null or p.rank_date < r.effective_date);
  get diagnostics l = row_count;
  return n + m + k + l;
end $f$;

-- 4) التقرير الشهري وإقرار الذمة: المستبقى بيتحسب من تاريخ تركه الفعلي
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
      jsonb_build_array('إنهاء خدمة', public.sys_n($q$ select count(*) from public.fac_terminations x where not archived and to_jsonb(x)->>'withdrawn_date' is null and to_jsonb(x)->>'reinstated_date' is null and coalesce(keep_until + 1, termination_date) $q$ || w)),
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
    'now', jsonb_build_array(jsonb_build_array('أعضاء هيئة التدريس ومعاونوهم بالخدمة', public.sys_n(fac)), jsonb_build_array('منهم مستبقون بعد سن المعاش', public.sys_n(fac || $q$ and exists (select 1 from public.fac_terminations t where t.person_id = p.id and not t.archived and to_jsonb(t)->>'withdrawn_date' is null and to_jsonb(t)->>'reinstated_date' is null and t.keep_until >= current_date and t.termination_date <= current_date) $q$)), jsonb_build_array('منهم متفرغون', public.sys_n(fac || $q$ and rank_kind = 'متفرغ' $q$)),
      jsonb_build_array('أعضاء في إجازة أو إعارة أو انتداب الآن', public.sys_n(fac || $q$ and id in (select person_id from public.fac_leaves where not archived and withdrawn_date is null and start_date <= current_date and (end_date is null or end_date >= current_date) and (return_date is null or return_date > current_date)) $q$))),
    'notes', jsonb_build_array(
      jsonb_build_array('إجازات انتهت ولم يُسجَّل رجوع أو تجديد', coalesce(public.sys_n('select count(*) from public.leaves where not archived and end_date < current_date and return_date is null' || opn), 0)),
      jsonb_build_array('ندب انتهى ولم يُسجَّل رجوع أو تجديد', coalesce(public.sys_n('select count(*) from public.secondments where not archived and end_date < current_date and return_date is null' || opn), 0)),
      jsonb_build_array('يبلغون سن المعاش خلال 90 يومًا', coalesce(public.sys_n(own || $q$ and service_status = 'بالخدمة' and birth_date between current_date - interval '60 years' and current_date + 90 - interval '60 years' $q$), 0)),
      jsonb_build_array('وظائف قيادية وإشرافية تنتهي مدتها خلال 60 يومًا', coalesce(public.sys_n('select count(*) from public.posts where not archived and left_date is null and end_date between current_date and current_date + 60'), 0)),
      jsonb_build_array('وظائف قيادية وإشرافية انتهت مدتها ولم تُجدَّد', coalesce(public.sys_n('select count(*) from public.posts where not archived and left_date is null and end_date < current_date'), 0)),
      jsonb_build_array('موضوعات مفتوحة بقالها أكثر من 7 أيام بدون إجراء', coalesce(public.sys_n($q$ select count(*) from public.topics where not archived and status in ('new', 'ref', 'pres', 'ret', 'rep') and last_action_at < now() - interval '7 days' $q$), 0))));
end $f$;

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
    select 'fac', p.id::bigint, concat_ws(' ', nullif(to_jsonb(p)->>'title_prefix', ''), p.name), p.nid::text, p.college::text, coalesce(p.dept, '')::text, p.rank::text, p.hire_date::date, coalesce(t.keep_until + 1, t.termination_date)::date, t.termination_type::text
      from fac_terminations t join fac_people p on p.id = t.person_id
     where not coalesce(t.archived, false) and not coalesce(p.archived, false) and to_jsonb(t)->>'withdrawn_date' is null and to_jsonb(t)->>'reinstated_date' is null and coalesce(t.keep_until + 1, t.termination_date) between p_from and p_to
       and coalesce(t.termination_type, '') !~ 'وفا[ةه]') x order by 1, 2, 9 desc;
end $f$;
commit;
notify pgrst, 'reload schema';
select 'تمام: ملف 179 اشتغل ✓' || coalesce((select ' — ابعت الأسماء دي لمراجعتها: ' || string_agg(p.proname, '، ') from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.prosrc ~* 'not\s+in\s*\(\s*select\s+([a-z_]+\.)?nid\M'), '') as النتيجة;
