# -*- coding: utf-8 -*-
"""تحديث شامل بأمر واحد: (1) يطبق 99_all_updates.sql على Supabase  (2) ينقل الأجور ونوع التعيين من hr_system.db  (3) يتأكد إن كل حاجة اتعملت.
لا يمسح بيانات العاملين ولا الإجازات ولا أي حاجة اتسجلت. آمن لو اتشغل أكتر من مرة."""
import os, re, sqlite3, sys
from getpass import getpass
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
SQL = os.path.join(HERE, "99_all_updates.sql")
DB = os.path.join(HERE, "hr_system.db")
FUND = {"معين على الموازنة", "معين على الفصل المستقل والصناديق الخاصة", "معين على الكادر الطبي"}


def pdate(v):
    s = str(v or "").strip().translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))[:10]
    m = re.match(r"^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$", s)
    if m: y, mo, d = map(int, m.groups())
    else:
        m = re.match(r"^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$", s)
        if not m: return None
        d, mo, y = map(int, m.groups())
    if not (1900 < y < 2100 and 1 <= mo <= 12 and 1 <= d <= 31): return None
    return "%04d-%02d-%02d" % (y, mo, min(d, 28 if mo == 2 else 30 if mo in (4, 6, 9, 11) else 31))


def num(v):
    try: return round(float(v), 2) if v not in (None, "") else None
    except (TypeError, ValueError): return None


def main():
    if not os.path.exists(SQL):
        print("99_all_updates.sql not found. Put it in the same folder as this script:\n  " + HERE); return
    import psycopg
    print("Supabase -> Connect (green button) -> Session pooler -> copy the link")
    url = input("Paste the link here, then Enter:\n> ").strip()
    if not url.startswith("postgres"):
        print("Wrong link. It must start with postgresql://"); return
    ph = re.search(r"\[YOUR[-_A-Z]*\]", url)
    if ph: url = url.replace(ph.group(0), quote(getpass("Database password (hidden while typing), then Enter: "), safe=""))
    with psycopg.connect(url, connect_timeout=30) as conn:
        cur = conn.cursor()
        # 1) تحديث قاعدة البيانات
        print("\n[1/3] Applying database updates...")
        try:
            cur.execute(open(SQL, encoding="utf-8").read())
            conn.commit()
            print("      OK - database updated.")
        except Exception as e:
            conn.rollback()
            print("      FAILED. Nothing was changed. Send a photo of this message:")
            print("      " + str(e).replace("\n", "\n      ")); return
        # 2) الأجور ونوع التعيين
        print("\n[2/3] Wages and appointment type from hr_system.db...")
        if not os.path.exists(DB):
            print("      hr_system.db not found here - skipped (you can run this again later).")
        else:
            src = sqlite3.connect(DB); src.row_factory = sqlite3.Row
            cur.execute("select id from public.employees"); ids = {r[0] for r in cur.fetchall()}
            cur.execute("select count(*) from public.salary_entries"); have = cur.fetchone()[0]
            if have:
                print(f"      Wages already uploaded ({have} rows) - skipped.")
            else:
                rows, skip = [], 0
                try:
                    for r in src.execute("SELECT * FROM hr_salary_entries ORDER BY id"):
                        try: eid = int(str(r["employee_id"]).strip())
                        except ValueError: skip += 1; continue
                        d = pdate(r["eff_date"])
                        if eid not in ids or not d: skip += 1; continue
                        rows.append((eid, d, r["kind"], r["mode"], num(r["value"]), r["level_label"], num(r["supplement"]), r["note"], r["batch"]))
                except sqlite3.OperationalError:
                    print("      No wage table in hr_system.db.")
                if rows:
                    cur.execute("alter table public.salary_entries disable trigger user")
                    with cur.copy("copy public.salary_entries (employee_id, eff_date, kind, mode, value, level_label, supplement, note, batch) from stdin") as cp:
                        for x in rows: cp.write_row(x)
                    cur.execute("alter table public.salary_entries enable trigger user")
                    print(f"      Wage rows uploaded: {len(rows)} (skipped {skip})")
            n = 0
            try:
                fund = [(r["funding"], int(str(r["employee_id"]).strip())) for r in src.execute("SELECT employee_id, funding FROM hr_employee_funding") if r["funding"] in FUND]
                cur.execute("alter table public.employees disable trigger user")
                for f, eid in fund:
                    if eid in ids:
                        cur.execute("update public.employees set funding=%s where id=%s and funding is null", (f, eid)); n += cur.rowcount
                cur.execute("alter table public.employees enable trigger user")
            except (sqlite3.OperationalError, ValueError):
                pass
            print(f"      Appointment type filled for: {n} employees")
            conn.commit()
        # 3) التأكد
        print("\n[3/3] Checking...")
        checks = [("employees", "Employees"), ("posts", "Leadership/supervisory posts (should be 99)"), ("budget_rows", "Form 5 rows (should be 796)"),
                  ("salary_entries", "Wage rows"), ("topics", "Correspondence topics"), ("msg_threads", "Messages"), ("academic_posts", "Academic posts")]
        ok = True
        for t, label in checks:
            try:
                cur.execute(f"select count(*) from public.{t}"); print(f"      {label}: {cur.fetchone()[0]}")
            except Exception:
                conn.rollback(); ok = False; print(f"      {label}: MISSING TABLE")
        cur.execute("notify pgrst, 'reload schema'"); conn.commit()
        print("\nALL DONE. Now open the website and press Ctrl+F5." if ok else "\nSome tables are missing - send a photo of this window.")


if __name__ == "__main__":
    try: main()
    finally: input("\nPress Enter to exit...")
