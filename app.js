/* نظام عمليات الموارد البشرية — جامعة العاصمة — الواجهة (الخطوة 6)
   الدخول، القائمة حسب الدور، دليل العاملين، ملف الموظف الكامل، تغيير كلمة المرور. */
(function () {
  "use strict";
  // الإعدادات مدمجة هنا (المفتاح العام مصمم ليكون في الصفحات). config.js إن وُجد وصحيح يغلبها.
  const DEFAULTS = {
    url: "https://yebccnderfevkgihvahm.supabase.co",
    key: "sb_publishable_zG4XEdMV2XtCM6Jr8MFbqg_9_YgZTtj",
    emailDomain: "hr.local",
    idleMinutes: 30,
  };
  const ext = window.HR_CONFIG || {};
  const CFG = Object.assign({}, DEFAULTS, ext.url ? ext : {});
  if (!CFG.key || String(CFG.key).includes("PASTE_")) CFG.key = DEFAULTS.key;
  const app = document.getElementById("app");

  // ---------------------------------------------------------------- أدوات
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const AR = "٠١٢٣٤٥٦٧٨٩";
  const toEn = (s) => String(s ?? "").replace(/[٠-٩]/g, (d) => AR.indexOf(d));
  const norm = (s) => String(s ?? "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/[ً-ْـ]/g, "").replace(/عبد\s+/g, "عبد").replace(/\s+/g, " ").trim();
  const dmy = (d) => { if (!d) return ""; const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : esc(d); };
  const today = () => new Date().toISOString().slice(0, 10);
  const $ = (sel, root = document) => root.querySelector(sel);

  if (!window.supabase || !window.supabase.createClient) {
    app.innerHTML = `<div class="boot">ملف assets/supabase.js غير موجود على الموقع. ارفع مجلد assets كاملًا ثم أعد تحميل الصفحة (Ctrl+F5).</div>`;
    return;
  }
  // الجلسة في sessionStorage: إغلاق المتصفح = خروج (أجهزة مشتركة)
  const sb = window.supabase.createClient(CFG.url, CFG.key, {
    auth: { persistSession: true, storage: window.sessionStorage, autoRefreshToken: true },
  });

  const ROLE_LABEL = { admin: "مدير النظام", leaves: "الإجازات", terminations: "إنهاء الخدمة", penalties: "الجزاءات",
    promotions: "الترقيات", secondments: "الندب" };
  const state = { session: null, profile: null };
  const has = (r) => !!state.profile && (state.profile.roles.includes("admin") || state.profile.roles.includes(r));
  const isAdmin = () => has("admin");
  const canRead = { leaves: () => has("leaves"), secondments: () => has("secondments"), terminations: () => has("terminations"),
    promotions: () => has("promotions"), penalties: () => has("penalties") || has("promotions") };

  // ---------------------------------------------------------------- الخروج التلقائي
  let idleTimer;
  function resetIdle() {
    clearTimeout(idleTimer);
    if (state.session) idleTimer = setTimeout(() => logout("تم الخروج تلقائيًا بعد فترة عدم استخدام."), (CFG.idleMinutes || 30) * 60000);
  }
  ["click", "keydown", "mousemove", "touchstart"].forEach((ev) => document.addEventListener(ev, resetIdle, { passive: true }));

  async function logout(note) {
    await sb.auth.signOut().catch(() => {});
    state.session = null; state.profile = null;
    location.hash = "";
    renderLogin(note);
  }

  // ---------------------------------------------------------------- الدخول
  function renderLogin(note, isErr) {
    document.title = "تسجيل الدخول — نظام عمليات الموارد البشرية";
    app.innerHTML = `
    <div class="login-wrap"><div class="login-card">
      <div class="top"><img src="assets/logo.png" alt="جامعة العاصمة"><h1>نظام عمليات الموارد البشرية</h1><p>جامعة العاصمة</p></div>
      <form id="loginForm" autocomplete="on">
        ${note ? `<div class="msg ${isErr ? "err" : "info"}">${esc(note)}</div>` : ""}
        <div id="loginMsg"></div>
        <label>الرقم القومي<input id="nid" class="ltr" inputmode="numeric" maxlength="14" autocomplete="username" required placeholder="14 رقم"></label>
        <label>كلمة المرور<input id="pw" type="password" autocomplete="current-password" required></label>
        <button class="btn block" id="loginBtn">دخول</button>
        <p class="hint" style="margin:12px 0 0">نسيت كلمة المرور؟ تواصل مع مدير النظام لإعادة تعيينها.</p>
      </form>
    </div></div>`;
    const nid = $("#nid");
    nid.addEventListener("input", () => { nid.value = toEn(nid.value).replace(/\D/g, "").slice(0, 14); });
    nid.focus();
    $("#loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = $("#loginMsg"), btn = $("#loginBtn");
      if (!/^[23]\d{13}$/.test(nid.value)) { msg.innerHTML = `<div class="msg err">الرقم القومي يجب أن يكون 14 رقمًا.</div>`; return; }
      btn.disabled = true; btn.textContent = "جاري الدخول…";
      const { error } = await sb.auth.signInWithPassword({ email: `${nid.value}@${CFG.emailDomain}`, password: $("#pw").value });
      btn.disabled = false; btn.textContent = "دخول";
      if (error) {
        msg.innerHTML = `<div class="msg err">${/invalid/i.test(error.message) ? "الرقم القومي أو كلمة المرور غير صحيحة." : "تعذّر الدخول: " + esc(error.message)}</div>`;
        return;
      }
      await afterLogin();
    });
  }

  async function afterLogin() {
    const { data: s } = await sb.auth.getSession();
    state.session = s.session;
    if (!state.session) return renderLogin();
    const { data: prof, error } = await sb.from("profiles").select("id,display_name,national_id,roles,active").eq("id", state.session.user.id).maybeSingle();
    if (error || !prof) { await sb.auth.signOut(); return renderLogin("هذا الحساب غير مفعّل في السيستم. تواصل مع مدير النظام.", true); }
    if (!prof.active) { await sb.auth.signOut(); return renderLogin("هذا الحساب موقوف. تواصل مع مدير النظام.", true); }
    state.profile = prof;
    resetIdle();
    route();
  }

  // ---------------------------------------------------------------- الإطار والقائمة
  const MENU = [
    { href: "#/home", label: "الرئيسية", show: () => true },
    { href: "#/employees", label: "دليل العاملين", show: () => true },
    { href: "#/leaves", label: "الإجازات", show: () => has("leaves"), soon: true },
    { href: "#/secondments", label: "الندب", show: () => has("secondments"), soon: true },
    { href: "#/penalties", label: "الجزاءات", show: () => has("penalties"), soon: true },
    { href: "#/promotions", label: "الترقيات", show: () => has("promotions"), soon: true },
    { href: "#/terminations", label: "إنهاء الخدمة", show: () => has("terminations"), soon: true },
    { href: "#/admin", label: "إدارة النظام", show: () => isAdmin(), soon: true },
  ];

  function shell(active, inner) {
    const p = state.profile;
    app.innerHTML = `
      <div class="banner"><img src="assets/banner.jpg" alt="جامعة العاصمة — الإدارة العامة لعمليات الموارد البشرية"></div>
      <nav class="topbar">
        ${MENU.filter((m) => m.show()).map((m) => `<a class="nav ${m.href === active ? "on" : ""} ${m.soon ? "soon" : ""}" href="${m.href}">${m.label}</a>`).join("")}
        <span class="spacer"></span>
        <span class="who">${esc(p.display_name)} — ${p.roles.map((r) => ROLE_LABEL[r] || r).join("، ")}</span>
        <a class="nav" href="#/password">كلمة المرور</a>
        <a class="nav" href="#" id="logoutBtn">خروج</a>
      </nav>
      <main id="main">${inner}</main>`;
    $("#logoutBtn").addEventListener("click", (e) => { e.preventDefault(); logout("تم تسجيل الخروج."); });
    return $("#main");
  }

  // ---------------------------------------------------------------- الرئيسية
  async function countOf(table, build) {
    let q = sb.from(table).select("id", { count: "exact", head: true });
    if (build) q = build(q);
    const { count, error } = await q;
    return error ? "—" : (count ?? 0).toLocaleString("ar-EG");
  }

  async function pageHome() {
    document.title = "الرئيسية — نظام عمليات الموارد البشرية";
    const p = state.profile;
    const main = shell("#/home", `
      <div class="hero">
        <h2>مرحبًا، ${esc(p.display_name)}</h2>
        <div>${p.roles.map((r) => `<span class="badge">${ROLE_LABEL[r] || r}</span>`).join("")}</div>
        <form id="quickSearch"><input id="qs" placeholder="ابحث عن موظف بالاسم أو الرقم القومي أو الكود…"><button class="btn gold">بحث</button></form>
      </div>
      <div class="stats" id="stats"><div class="stat"><span>جاري حساب الإحصائيات…</span></div></div>
      <div class="tiles" id="tiles"></div>`);
    $("#quickSearch").addEventListener("submit", (e) => { e.preventDefault(); location.hash = "#/employees?q=" + encodeURIComponent($("#qs").value.trim()); });

    const t = today();
    const cards = [
      ["العاملون بالخدمة", countOf("employees", (q) => q.eq("service_status", "بالخدمة").eq("archived", false)), "#/employees"],
      ["منتهية خدمتهم", countOf("employees", (q) => q.eq("service_status", "منتهية خدمته")), "#/employees?status=" + encodeURIComponent("منتهية خدمته")],
    ];
    if (canRead.leaves()) cards.push(["إجازات سارية اليوم", countOf("leaves", (q) => q.eq("archived", false).lte("start_date", t).or(`end_date.gte.${t},end_date.is.null`)), "#/leaves"]);
    if (canRead.secondments()) cards.push(["ندب ساري اليوم", countOf("secondments", (q) => q.eq("archived", false).lte("start_date", t).or(`end_date.gte.${t},end_date.is.null`)), "#/secondments"]);
    if (canRead.penalties()) cards.push(["جزاءات سارية", countOf("penalties", (q) => q.eq("archived", false).eq("status", "ساري")), "#/penalties"]);
    if (canRead.terminations()) cards.push(["قرارات إنهاء خدمة", countOf("terminations", (q) => q.eq("archived", false)), "#/terminations"]);
    const vals = await Promise.all(cards.map((c) => c[1]));
    if (!document.body.contains(main)) return;
    $("#stats").innerHTML = cards.map((c, i) => `<a class="stat" href="${c[2]}"><b>${vals[i]}</b><span>${c[0]}</span></a>`).join("");
    $("#tiles").innerHTML = MENU.filter((m) => m.show() && m.href !== "#/home").map((m) =>
      `<a class="tile" href="${m.href}"><strong>${m.label}</strong><span>${m.href === "#/employees" ? "بحث في كل العاملين وفتح ملف أي موظف كامل" : "شاشة " + m.label + " — قيد الإنشاء"}</span></a>`).join("");
  }

  // ---------------------------------------------------------------- دليل العاملين
  let entityCache = null;
  async function workEntities() {
    if (entityCache) return entityCache;
    const { data, error } = await sb.from("v_work_entities").select("work_entity").limit(1000);
    if (error || !data) return [];
    return (entityCache = data.map((d) => d.work_entity).sort((a, b) => a.localeCompare(b, "ar")));
  }

  const PAGE = 50;
  async function pageEmployees(params) {
    document.title = "دليل العاملين — نظام عمليات الموارد البشرية";
    const q0 = params.get("q") || "", ent0 = params.get("entity") || "", st0 = params.get("status") || "", pg = Math.max(0, +params.get("p") || 0);
    const main = shell("#/employees", `
      <div class="card">
        <h2>دليل العاملين</h2>
        <form class="filters" id="f">
          <label>بحث<input id="q" value="${esc(q0)}" placeholder="الاسم أو جزء منه، الرقم القومي، أو الكود"></label>
          <label>جهة العمل<select id="ent"><option value="">الكل</option></select></label>
          <label>الحالة<select id="st">
            <option value="">الكل</option>
            <option ${st0 === "بالخدمة" ? "selected" : ""}>بالخدمة</option>
            <option ${st0 === "منتهية خدمته" ? "selected" : ""}>منتهية خدمته</option></select></label>
          <button class="btn">بحث</button>
        </form>
        <div id="res"><div class="empty">جاري البحث…</div></div>
      </div>`);
    workEntities().then((list) => {
      const sel = $("#ent"); if (!sel) return;
      sel.insertAdjacentHTML("beforeend", list.map((v) => `<option ${v === ent0 ? "selected" : ""}>${esc(v)}</option>`).join(""));
    });
    $("#f").addEventListener("submit", (e) => {
      e.preventDefault();
      const u = new URLSearchParams();
      const q = $("#q").value.trim(); if (q) u.set("q", q);
      if ($("#ent").value) u.set("entity", $("#ent").value);
      if ($("#st").value) u.set("status", $("#st").value);
      location.hash = "#/employees" + (u.toString() ? "?" + u : "");
    });

    let qb = sb.from("employees").select("id,employee_code,full_name,national_id,job_title,job_level,work_entity,service_status", { count: "exact" })
      .eq("archived", false);
    const q = toEn(q0).trim();
    if (/^\d+$/.test(q)) qb = q.length >= 6 ? qb.like("national_id", `%${q}%`) : qb.or(`employee_code.eq.${q},id.eq.${q}`);
    else if (q) {
      const words = norm(q).split(" ").filter(Boolean);
      words.forEach((w) => { qb = qb.ilike("full_name_norm", `%${w.replace(/[%_,()]/g, "")}%`); });
    }
    if (ent0) qb = qb.eq("work_entity", ent0);
    if (st0) qb = qb.eq("service_status", st0);
    const { data, error, count } = await qb.order("full_name").range(pg * PAGE, pg * PAGE + PAGE - 1);
    if (!document.body.contains(main)) return;
    const res = $("#res");
    if (error) {
      res.innerHTML = `<div class="msg err">${/full_name_norm/.test(error.message) ? "البحث بالاسم يحتاج تشغيل ملف 03_search.sql في Supabase." : "تعذّر البحث: " + esc(error.message)}</div>`;
      return;
    }
    if (!data.length) { res.innerHTML = `<div class="empty">لا توجد نتائج.</div>`; return; }
    const pages = Math.ceil(count / PAGE);
    const link = (p) => { const u = new URLSearchParams(params); u.set("p", p); return "#/employees?" + u; };
    res.innerHTML = `
      <div class="table-wrap"><table>
        <thead><tr><th>الاسم</th><th>الرقم القومي</th><th>الوظيفة</th><th>المستوى</th><th>جهة العمل</th><th>الحالة</th></tr></thead>
        <tbody>${data.map((e) => `<tr class="click" data-id="${e.id}">
          <td><a href="#/employee/${e.id}">${esc(e.full_name)}</a></td><td class="num">${esc(e.national_id || "—")}</td>
          <td>${esc(e.job_title || "")}</td><td>${esc(e.job_level || "")}</td><td>${esc(e.work_entity || "")}</td>
          <td><span class="badge ${e.service_status === "بالخدمة" ? "ok" : "bad"}">${esc(e.service_status)}</span></td></tr>`).join("")}</tbody>
      </table></div>
      <div class="pager"><span class="hint">${count.toLocaleString("ar-EG")} موظف — صفحة ${(pg + 1).toLocaleString("ar-EG")} من ${pages.toLocaleString("ar-EG")}</span>
        <span>${pg > 0 ? `<a class="btn light" href="${link(pg - 1)}">السابق</a>` : ""} ${pg + 1 < pages ? `<a class="btn light" href="${link(pg + 1)}">التالي</a>` : ""}</span></div>`;
    res.querySelectorAll("tr.click").forEach((tr) => tr.addEventListener("click", (e) => { if (e.target.tagName !== "A") location.hash = "#/employee/" + tr.dataset.id; }));
  }

  // ---------------------------------------------------------------- ملف الموظف
  const EMP_FIELDS = [
    ["الرقم القومي", "national_id", "num"], ["كود الموظف", "employee_code"], ["الرقم الداخلي", "id"],
    ["تاريخ الميلاد", "birth_date", "date"], ["النوع", "gender"], ["الحالة الاجتماعية", "marital_status"],
    ["جهة الميلاد", "birth_place"], ["المحافظة / القسم", "governorate_section"], ["العنوان", "address"],
    ["التليفون", "phone", "num"], ["المحمول", "mobile", "num"],
    ["المؤهل", "qualification"], ["مستوى المؤهل", "education_level"], ["سنة المؤهل", "qualification_year"],
    ["تاريخ التعيين", "appointment_date", "date"], ["الحالة الوظيفية", "employment_status"], ["نوع التعيين", "funding"],
    ["الكادر", "cadre"], ["المجموعة الوظيفية", "job_group"], ["المجموعة النوعية", "job_type_group"],
    ["المسمى الوظيفي", "job_title"], ["المستوى الوظيفي", "job_level"], ["تاريخ المستوى", "grade_date", "date"],
    ["جهة العمل", "work_entity"], ["الإدارة / القسم", "department"], ["الوحدة التنظيمية", "_unit"],
    ["منصب مدير إدارة", "department_manager_position"], ["وظائف قيادية", "leadership_positions"],
    ["الرقم التأميني", "insurance_no", "num"], ["رقم الملف", "file_no"], ["ملاحظات", "notes"],
  ];
  const LEGACY_LABEL = { hire_text: "بيانات التعيين", grade_hist: "تاريخ الدرجات", superv_text: "الوظائف الإشرافية", courses_text: "الدورات",
    qual_text: "المؤهلات", penalties_text: "الجزاءات (نص قديم)", leaves_text: "الإجازات (نص قديم)", secondments_text: "الندب (نص قديم)",
    incentives_text: "الحوافز", eff_text: "تقارير الكفاية", seconded: "منتدب", loaned: "معار", special_leaves: "إجازات خاصة",
    appointment_date_year: "سنة التعيين", grade_date_year: "سنة المستوى", birth_date_year: "سنة الميلاد",
    import_review_status: "حالة الاستيراد القديمة", source_excel_row: "رقم الصف في ملف المصدر", created_at: "تاريخ الإضافة القديم" };
  const ORG_LABEL = { sector: "القطاع", general_admin: "الإدارة العامة", sub_admin: "الإدارة الفرعية", section: "القسم", title: "المسمى", job: "الوظيفة",
    grade_text: "الدرجة", level_text: "المستوى" };

  const SECTIONS = [
    { key: "leaves", title: "الإجازات", order: "start_date", cols: [["النوع", "leave_type"], ["الاتجاه", "direction"], ["الدولة / المكان", "destination_country"],
      ["من", "start_date", "date"], ["إلى", "end_date", "date"], ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["المرحلة", "stage"], ["ملاحظات", "notes"]] },
    { key: "secondments", title: "الندب والإعارة", order: "start_date", cols: [["النوع", "secondment_type"], ["الاتجاه", "direction"], ["من جهة", "source_entity"],
      ["إلى جهة", "destination_entity"], ["من", "start_date", "date"], ["إلى", "end_date", "date"], ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["ملاحظات", "notes"]] },
    { key: "penalties", title: "الجزاءات", order: "decision_date", cols: [["الجزاء", "penalty_type"], ["أيام الخصم", "deduction_days"], ["السبب", "reason"],
      ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["المعتمد", "authority_signed_by"], ["الحالة", "status"], ["تاريخ المحو", "erasure_date", "date"]] },
    { key: "promotions", title: "الترقيات", order: "effective_date", cols: [["من", "from_level"], ["إلى", "to_level"], ["تاريخ السريان", "effective_date", "date"],
      ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["السلطة", "authority"]] },
    { key: "terminations", title: "إنهاء الخدمة", order: "termination_date", cols: [["السبب", "termination_type"], ["تاريخ الإنهاء", "termination_date", "date"],
      ["رقم القرار", "decision_number"], ["تاريخ القرار", "decision_date", "date"], ["السلطة", "authority"], ["ملاحظات", "notes"]] },
  ];

  function cell(v, kind) {
    if (v === null || v === undefined || v === "") return "";
    if (kind === "date") return `<span class="num">${dmy(v)}</span>`;
    if (kind === "num") return `<span class="num">${esc(v)}</span>`;
    return esc(v);
  }

  async function pageEmployee(id) {
    document.title = "ملف موظف — نظام عمليات الموارد البشرية";
    const main = shell("#/employees", `<div class="card"><div class="empty">جاري تحميل ملف الموظف…</div></div>`);
    const { data: e, error } = await sb.from("employees").select("*, org_units(name)").eq("id", id).maybeSingle();
    if (!document.body.contains(main)) return;
    if (error || !e) { main.innerHTML = `<div class="card"><div class="msg err">لم يتم العثور على الموظف.</div><a class="btn light" href="#/employees">العودة لدليل العاملين</a></div>`; return; }
    document.title = e.full_name + " — ملف موظف";
    e._unit = e.org_units ? e.org_units.name : "";
    const legacy = e.legacy || {};
    const legacyRows = Object.entries(legacy).filter(([k, v]) => k !== "org" && v);
    const org = legacy.org || {};

    main.innerHTML = `
      <div class="card">
        <div class="emp-head">
          <div><h2>${esc(e.full_name)}</h2>
            <span class="badge ${e.service_status === "بالخدمة" ? "ok" : "bad"}">${esc(e.service_status)}</span>
            ${e.job_title ? `<span class="badge">${esc(e.job_title)}</span>` : ""}${e.job_level ? `<span class="badge">${esc(e.job_level)}</span>` : ""}
            ${e.work_entity ? `<span class="badge">${esc(e.work_entity)}</span>` : ""}</div>
          <div class="no-print"><a class="btn light" href="#/employees">→ دليل العاملين</a> <button class="btn" onclick="window.print()">طباعة الملف</button></div>
        </div>
      </div>
      <div class="card"><h3>البيانات الأساسية</h3><div class="grid">
        ${EMP_FIELDS.filter(([, k]) => e[k] !== null && e[k] !== undefined && e[k] !== "").map(([label, k, kind]) =>
          `<div class="field"><span class="k">${label}</span><span class="v">${cell(e[k], kind)}</span></div>`).join("")}
      </div>
      ${Object.keys(org).length || legacyRows.length ? `<details class="legacy" style="margin-top:12px"><summary>بيانات من السيستم القديم</summary><div class="grid" style="margin-top:8px">
        ${Object.entries(org).map(([k, v]) => `<div class="field"><span class="k">${ORG_LABEL[k] || esc(k)} (الهيكل)</span><span class="v">${esc(v)}</span></div>`).join("")}
        ${legacyRows.map(([k, v]) => `<div class="field"><span class="k">${LEGACY_LABEL[k] || esc(k)}</span><span class="v" style="white-space:pre-wrap;font-weight:400">${esc(typeof v === "object" ? JSON.stringify(v) : v)}</span></div>`).join("")}
      </div></details>` : ""}
      </div>
      <div id="sections"></div>`;

    const visible = SECTIONS.filter((s) => canRead[s.key]());
    const results = await Promise.all(visible.map((s) =>
      sb.from(s.key).select("*").eq("employee_id", id).eq("archived", false).order(s.order, { ascending: false, nullsFirst: false })));
    const decs = await sb.from("decision_employees").select("decision_id, decisions(id,category,title,decision_number,decision_date,file_path)").eq("employee_id", id);
    if (!document.body.contains(main)) return;
    let html = visible.map((s, i) => {
      const { data, error: err } = results[i];
      const rows = data || [];
      return `<div class="card"><h3 class="section-title">${s.title} <span class="count">${rows.length.toLocaleString("ar-EG")}</span></h3>
        ${err ? `<div class="msg err">تعذّر التحميل: ${esc(err.message)}</div>` : rows.length ? `<div class="table-wrap"><table>
          <thead><tr>${s.cols.map((c) => `<th>${c[0]}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((r) => `<tr>${s.cols.map(([, k, kind]) => `<td>${cell(r[k], kind)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
          : `<div class="empty">لا توجد سجلات.</div>`}</div>`;
    }).join("");
    const drows = (decs.data || []).filter((d) => d.decisions);
    html += `<div class="card"><h3 class="section-title">القرارات الممسوحة <span class="count">${drows.length.toLocaleString("ar-EG")}</span></h3>
      ${drows.length ? `<div class="table-wrap"><table><thead><tr><th>القرار</th><th>رقم</th><th>تاريخ</th><th>الفئة</th><th class="no-print"></th></tr></thead><tbody>
        ${drows.map((d) => `<tr><td>${esc(d.decisions.title || "")}</td><td>${esc(d.decisions.decision_number || "")}</td><td>${cell(d.decisions.decision_date, "date")}</td>
          <td>${ROLE_LABEL[d.decisions.category] || esc(d.decisions.category)}</td>
          <td class="no-print"><button class="btn light" data-file="${esc(d.decisions.file_path)}">فتح</button></td></tr>`).join("")}</tbody></table></div>`
        : `<div class="empty">لا توجد قرارات مرفوعة لهذا الموظف بعد.</div>`}</div>`;
    $("#sections").innerHTML = html;
    $("#sections").querySelectorAll("button[data-file]").forEach((b) => b.addEventListener("click", async () => {
      const { data, error: err } = await sb.storage.from("decisions").createSignedUrl(b.dataset.file, 300);
      if (err) alertBox("تعذّر فتح الملف: " + err.message); else window.open(data.signedUrl, "_blank", "noopener");
    }));
  }

  function alertBox(text) {
    const m = $("#main"); if (m) m.insertAdjacentHTML("afterbegin", `<div class="msg err">${esc(text)}</div>`);
  }

  // ---------------------------------------------------------------- كلمة المرور
  function pagePassword() {
    document.title = "تغيير كلمة المرور";
    shell("#/password", `<div class="card" style="max-width:480px">
      <h2>تغيير كلمة المرور</h2><div id="pmsg"></div>
      <form id="pf">
        <label>كلمة المرور الجديدة<input id="p1" type="password" autocomplete="new-password" minlength="8" required></label>
        <label>تأكيد كلمة المرور<input id="p2" type="password" autocomplete="new-password" minlength="8" required></label>
        <p class="hint">8 أحرف على الأقل. لا تستخدم رقمك القومي أو تاريخ ميلادك.</p>
        <button class="btn" id="pbtn">حفظ</button>
      </form></div>`);
    $("#pf").addEventListener("submit", async (e) => {
      e.preventDefault();
      const p1 = $("#p1").value, p2 = $("#p2").value, msg = $("#pmsg");
      if (p1 !== p2) { msg.innerHTML = `<div class="msg err">كلمتا المرور غير متطابقتين.</div>`; return; }
      if (p1.length < 8) { msg.innerHTML = `<div class="msg err">كلمة المرور قصيرة.</div>`; return; }
      if (state.profile && p1.includes(state.profile.national_id)) { msg.innerHTML = `<div class="msg err">لا تستخدم الرقم القومي في كلمة المرور.</div>`; return; }
      $("#pbtn").disabled = true;
      const { error } = await sb.auth.updateUser({ password: p1 });
      $("#pbtn").disabled = false;
      msg.innerHTML = error ? `<div class="msg err">تعذّر الحفظ: ${esc(error.message)}</div>` : `<div class="msg ok">تم تغيير كلمة المرور.</div>`;
      if (!error) $("#pf").reset();
    });
  }

  // ---------------------------------------------------------------- شاشات قيد الإنشاء
  function pageSoon(hash) {
    const m = MENU.find((x) => x.href === hash);
    if (!m || !m.show()) { location.hash = "#/home"; return; }
    shell(hash, `<div class="card soon-box"><h2>${m.label}</h2>
      <p>هذه الشاشة قيد الإنشاء وستُضاف في الخطوات التالية: تسجيل فردي وجماعي (معاينة ثم تطبيق) ورفع القرارات الممسوحة.</p>
      <p>حاليًا يمكنك الاطلاع على كل ${m.label} لأي موظف من <a href="#/employees">دليل العاملين</a> ← ملف الموظف.</p></div>`);
  }

  // ---------------------------------------------------------------- التوجيه
  async function route() {
    if (!state.profile) return;
    resetIdle();
    const h = location.hash || "#/home";
    const [path, qs] = h.split("?");
    const params = new URLSearchParams(qs || "");
    window.scrollTo(0, 0);
    if (path === "#/home" || path === "#" || path === "") return pageHome();
    if (path === "#/employees") return pageEmployees(params);
    const m = path.match(/^#\/employee\/(\d+)$/);
    if (m) return pageEmployee(m[1]);
    if (path === "#/password") return pagePassword();
    return pageSoon(path);
  }
  window.addEventListener("hashchange", route);

  sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_OUT" && state.profile) { state.profile = null; renderLogin("انتهت الجلسة. سجّل الدخول مرة أخرى."); } });

  // ---------------------------------------------------------------- البداية
  (async () => {
    const { data } = await sb.auth.getSession();
    if (data.session) await afterLogin(); else renderLogin();
  })();
})();
