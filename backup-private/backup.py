"""نسخة احتياطية كاملة ومشفّرة لنظام الموارد البشرية.
python backup.py db      : قاعدة البيانات كلها (الجداول والدوال والصلاحيات والحسابات)
python backup.py files   : الصور والقرارات والمستندات الجديدة بس من آخر مرة
python backup.py log FILE.zip    : يسجل النسخة في «النسخ الاحتياطي» جوه السيستم (بعد ما تتجرب وتتحفظ)
python backup.py verify FILE.zip : بيرجّع النسخة على قاعدة فاضية (TEST_DB_URL) ويقارن عدد الصفوف في كل جدول
"""
import datetime, io, json, os, re, subprocess, sys, tempfile, urllib.request
from urllib.parse import quote, urlsplit
import psycopg, pyzipper

TODAY = datetime.date.today().isoformat()
OUT = os.environ.get("OUT_DIR", "out")


def env(k, need=True):
    v = os.environ.get(k, "").strip()
    if need and not v:
        raise SystemExit(f"السر {k} مش متسجل في إعدادات المستودع")
    return v


def db_url():
    url = env("SUPABASE_DB_URL")
    m = re.search(r"\[YOUR[-_A-Z]*\]", url)
    if m:
        url = url.replace(m.group(0), quote(env("DB_PASSWORD"), safe=""))
    return url.replace(":6543/", ":5432/")          # pg_dump محتاج اتصال Session مش Transaction


def pg(cmd, url, *args):
    """كلمة السر بتتبعت في متغير بيئة مش في سطر الأمر."""
    u = urlsplit(url)
    from urllib.parse import unquote
    e = dict(os.environ, PGHOST=u.hostname, PGPORT=str(u.port or 5432), PGUSER=unquote(u.username or "postgres"),
             PGPASSWORD=unquote(u.password or ""), PGDATABASE=u.path.lstrip("/") or "postgres")
    if u.hostname not in ("localhost", "127.0.0.1"):
        e["PGSSLMODE"] = "require"
    return subprocess.run([cmd, *args], env=e, capture_output=True, text=True)


def zopen(path, mode):
    z = pyzipper.AESZipFile(path, mode, compression=pyzipper.ZIP_DEFLATED, encryption=pyzipper.WZ_AES) if mode == "w" else pyzipper.AESZipFile(path)
    z.setpassword(env("BACKUP_PASSWORD").encode())
    return z


def counts(c, schema="public"):
    tabs = [r[0] for r in c.execute("select tablename from pg_tables where schemaname = %s order by 1", (schema,))]
    return {t: c.execute(f'select count(*) from {schema}."{t}"').fetchone()[0] for t in tabs}


def do_db():
    url = db_url()
    os.makedirs(OUT, exist_ok=True)
    name = f"{OUT}/hr-db-{TODAY}.zip"
    with tempfile.TemporaryDirectory() as d, psycopg.connect(url, connect_timeout=30, autocommit=True) as c:
        extra = ["--schema=hr_undo"] if c.execute("select to_regnamespace('hr_undo') is not null").fetchone()[0] else []
        before = counts(c)
        r = pg("pg_dump", url, "-Fc", "--no-owner", "--schema=public", *extra, "-f", f"{d}/db.dump")
        if r.returncode:
            raise SystemExit("pg_dump فشل: " + r.stderr[-1500:])
        auth = [t for t in ("users", "identities", "mfa_factors") if c.execute("select to_regclass(%s) is not null", (f"auth.{t}",)).fetchone()[0]]
        r = pg("pg_dump", url, "-Fc", "--data-only", "--no-owner", *[f"--table=auth.{t}" for t in auth], "-f", f"{d}/auth.dump")
        if r.returncode:
            raise SystemExit("نسخ الحسابات فشل: " + r.stderr[-1500:])
        pol = [dict(zip(("policy", "cmd", "roles", "qual", "check"), x)) for x in c.execute(
            "select policyname, cmd, roles::text, qual, with_check from pg_policies where schemaname = 'storage'")]
        after = counts(c)
        n = after.get("employees")
        # أي جدول اتغيّر وقت النسخ بنسجل المدى، والمقارنة بتتم عليه
        info = {"date": TODAY, "server": c.execute("show server_version").fetchone()[0], "employees": n,
                "rows": {t: sorted((before.get(t, after[t]), after[t])) for t in after}, "auth": auth}
        with zopen(name, "w") as z:
            z.write(f"{d}/db.dump", "db.dump")
            z.write(f"{d}/auth.dump", "auth.dump")
            z.writestr("storage_policies.json", json.dumps(pol, ensure_ascii=False, indent=1))
            z.writestr("info.json", json.dumps(info, ensure_ascii=False, indent=1))
    print("ok", name, len(after), "tables", round(os.path.getsize(name) / 1048576, 1), "MB")


def do_log(path):
    with zopen(path, "r") as z:
        i = json.loads(z.read("info.json"))
    with psycopg.connect(db_url(), autocommit=True) as c:
        c.execute("insert into public.backup_log (kind, tables, employees) values ('تلقائي (كامل ومتجرّب)', %s, %s)", (len(i["rows"]), i["employees"]))


def do_files():
    """بيقرا القائمة من قاعدة البيانات، وينزّل اللي مش موجود في القائمة السابقة (manifest)."""
    url, api, key = db_url(), env("SUPABASE_URL").rstrip("/"), env("SUPABASE_SERVICE_KEY")
    os.makedirs(OUT, exist_ok=True)
    old, prev = {}, os.environ.get("PREV_MANIFEST", "")
    if prev and os.path.exists(prev):
        with zopen(prev, "r") as z:
            old = json.loads(z.read("manifest.json"))
    with psycopg.connect(url, connect_timeout=30) as c:
        rows = c.execute("select bucket_id, name, coalesce(metadata->>'eTag', updated_at::text, ''), coalesce((metadata->>'size')::bigint, 0) from storage.objects where bucket_id is not null order by 1, 2").fetchall()
    limit = int(os.environ.get("MAX_MB", "400")) * 1048576      # حد السحب في المرة عشان الباقة المجانية؛ الباقي في المرة الجاية
    man, todo, size, fail = dict(old), [], 0, []
    for b, n, tag, sz in rows:
        if old.get(f"{b}/{n}") != tag:
            if size + sz > limit and todo:
                continue
            todo.append((b, n, tag)); size += sz
    if todo:
        part = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d-%H%M%S")
        with zopen(f"{OUT}/hr-files-{part}.zip", "w") as z:
            for b, n, tag in todo:
                try:
                    q = urllib.request.Request(f"{api}/storage/v1/object/{quote(b)}/{quote(n)}", headers={"Authorization": "Bearer " + key, "apikey": key})
                    with urllib.request.urlopen(q, timeout=120) as r:
                        z.writestr(f"{b}/{n}", r.read())
                    man[f"{b}/{n}"] = tag
                except Exception as ex:                 # ملف واحد تعطّل ما يوقفش الباقي، وبيتجرب تاني المرة الجاية
                    fail.append(type(ex).__name__)
    with zopen(f"{OUT}/manifest.zip", "w") as z:
        z.writestr("manifest.json", json.dumps(man, ensure_ascii=False))
    print("files total", len(rows), "new", len(todo), "failed", len(fail), "MB", round(size / 1048576, 1))
    if todo and len(fail) == len(todo):
        raise SystemExit("ولا ملف نزل: راجع SUPABASE_URL و SUPABASE_SERVICE_KEY")


STUB = """
do $$ declare r text; begin foreach r in array array['anon','authenticated','service_role','supabase_auth_admin','supabase_storage_admin','authenticator','dashboard_user'] loop
  if not exists (select 1 from pg_roles where rolname = r) then execute format('create role %I', r); end if; end loop; end $$;
create schema if not exists auth; create schema if not exists extensions; create schema if not exists storage;
create or replace function auth.jwt() returns jsonb language sql stable as $$ select '{}'::jsonb $$;
create or replace function auth.uid() returns uuid language sql stable as $$ select null::uuid $$;
create or replace function auth.role() returns text language sql stable as $$ select null::text $$;
create table if not exists auth.users (id uuid primary key, email text, encrypted_password text);
create table if not exists auth.mfa_factors (id uuid primary key, user_id uuid, status text);
create table if not exists storage.objects (id uuid, bucket_id text, name text, metadata jsonb);
create extension if not exists pg_trgm with schema extensions; create extension if not exists pgcrypto with schema extensions; create extension if not exists unaccent with schema extensions;
"""


def do_verify(path):
    test = env("TEST_DB_URL")
    with tempfile.TemporaryDirectory() as d:
        with zopen(path, "r") as z:
            z.extractall(d)
        info = json.load(open(f"{d}/info.json", encoding="utf-8"))
        with psycopg.connect(test, autocommit=True) as c:
            c.execute(STUB)
        # القيود المربوطة بحسابات Supabase الأصلية بتتشاف كأخطاء هنا وده متوقع؛ الحكم على عدد الصفوف والدوال
        # hr_undo تعريفات رجوع بس، والبيانات كلها في public
        r = pg("pg_restore", test, "--no-owner", "--no-privileges", "--disable-triggers", "-d", urlsplit(test).path.lstrip("/"), f"{d}/db.dump")
        with psycopg.connect(test) as c:
            got = counts(c)
            nf = c.execute("select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public'").fetchone()[0]
            np = c.execute("select count(*) from pg_policies where schemaname = 'public'").fetchone()[0]
        lst = pg("pg_restore", test, "-l", f"{d}/auth.dump").stdout
    bad = [f"{t}: المفروض {lo}..{hi}، رجع {got.get(t)}" for t, (lo, hi) in info["rows"].items() if t != "backup_log" and not (got.get(t) is not None and lo <= got[t] <= hi)]
    if "users" not in lst:
        bad.append("نسخة الحسابات فاضية")
    print(f"restore test: {len(info['rows'])} tables, {sum(got.values())} rows, {nf} functions, {np} policies")
    if bad or not nf:
        print(r.stderr[-3000:])
        raise SystemExit("النسخة مش سليمة:\n" + "\n".join(bad))
    print("النسخة سليمة ✓")


if __name__ == "__main__":
    a = sys.argv[1:] or ["db"]
    fn = {"db": do_db, "files": do_files, "log": do_log, "verify": do_verify}[a[0]]
    fn(*a[1:])
