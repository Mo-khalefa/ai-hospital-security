#!/usr/bin/env python3
"""check-versions.py — يتأكد إن نسخة الويب ونسخة التحديث ونسخة الـAPK المنشور كلهم نفس النسخة.

بيقرا من الموقع المنشور (مش من المستودع):
  1) config.js            → نسخة الويب اللي الزائر شايفها
  2) version.json         → النسخة اللي التطبيق المثبّت بيفحصها عشان يعرض "يوجد تحديث"
  3) apk.json             → md5 وحجم الملف المعروض للتحميل
  4) download/TheShieldAi.apk → بيفك الـzip ويقرا assets/www/config.js اللي جوه التطبيق

بيرجع exit code 0 لو كلهم متطابقين، و 1 لو فيه أي عدم تطابق، و 2 لو حصل خطأ في القراءة.
الاستخدام:
  python3 scripts/check-versions.py
  python3 scripts/check-versions.py --base-url https://mo-khalefa.github.io/ai-hospital-security/ --apk download/TheShieldAi.apk
  python3 scripts/check-versions.py --apk-file /tmp/TheShieldAi.apk     # من غير ما ينزّل
"""
import argparse
import hashlib
import io
import json
import re
import sys
import urllib.request
import zipfile

DEFAULT_BASE = "https://mo-khalefa.github.io/ai-hospital-security/"
VERSION_RE = re.compile(r'versionCode\s*:\s*(\d+)\s*,\s*versionName\s*:\s*"([^"]*)"')


def fetch(url: str, timeout: int = 60) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "check-versions/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def parse_config(text: str, where: str):
    m = VERSION_RE.search(text)
    if not m:
        raise ValueError(f"مفيش versionCode/versionName في {where}")
    return int(m.group(1)), m.group(2)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default=DEFAULT_BASE)
    ap.add_argument("--apk", default="download/TheShieldAi.apk", help="مسار الـAPK نسبةً لـbase-url")
    ap.add_argument("--apk-file", help="ملف APK محلي بدل التنزيل")
    ap.add_argument("--apk-asset", default="assets/www/config.js")
    ap.add_argument("--skip-md5", action="store_true")
    a = ap.parse_args()
    base = a.base_url if a.base_url.endswith("/") else a.base_url + "/"

    rows, problems = [], []

    def add(name, value, ok, note=""):
        rows.append((name, value, "OK" if ok else "FAIL", note))

    # 1) نسخة الويب
    try:
        web = parse_config(fetch(base + "config.js").decode("utf-8", "replace"), "config.js")
        add("web config.js", f"{web[1]} ({web[0]})", True)
    except Exception as e:
        print(f"خطأ: مقدرتش أقرا config.js — {e}", file=sys.stderr)
        return 2

    # 2) version.json
    try:
        vj = json.loads(fetch(base + "version.json").decode("utf-8", "replace"))
        vj_ver = (int(vj.get("versionCode", 0)), str(vj.get("versionName", "")))
        add("version.json", f"{vj_ver[1]} ({vj_ver[0]})", True)
    except Exception as e:
        print(f"خطأ: مقدرتش أقرا version.json — {e}", file=sys.stderr)
        return 2

    # 3) apk.json
    aj = {}
    try:
        aj = json.loads(fetch(base + "apk.json").decode("utf-8", "replace"))
        add("apk.json", f"{aj.get('bytes', '?')} بايت · md5 {aj.get('md5', '?')}", True)
    except Exception as e:
        add("apk.json", "مش مقروء", False, str(e))

    # 4) الـAPK نفسه
    try:
        blob = open(a.apk_file, "rb").read() if a.apk_file else fetch(base + a.apk)
    except Exception as e:
        print(f"خطأ: مقدرتش أجيب الـAPK — {e}", file=sys.stderr)
        return 2

    try:
        with zipfile.ZipFile(io.BytesIO(blob)) as z:
            apk = parse_config(z.read(a.apk_asset).decode("utf-8", "replace"), a.apk_asset + " جوه الـAPK")
        add("APK جواه", f"{apk[1]} ({apk[0]})", True)
    except Exception as e:
        print(f"خطأ: مقدرتش أقرا {a.apk_asset} جوه الـAPK — {e}", file=sys.stderr)
        return 2

    # المقارنات
    if apk != vj_ver:
        problems.append(f"الـAPK جواه {apk[1]} ({apk[0]}) لكن version.json بيقول {vj_ver[1]} ({vj_ver[0]}) — "
                        "التطبيق المثبّت مش هيشوف إشعار تحديث صح.")
    if web != apk:
        problems.append(f"نسخة الويب {web[1]} ({web[0]}) مش زي نسخة الـAPK {apk[1]} ({apk[0]}) — "
                        "اللي بينزّل التطبيق بياخد نسخة مختلفة عن اللي شايفها على الموقع.")
    if web != vj_ver:
        problems.append(f"نسخة الويب {web[1]} ({web[0]}) مش زي version.json {vj_ver[1]} ({vj_ver[0]}).")
    if not a.skip_md5 and aj.get("md5"):
        real = hashlib.md5(blob).hexdigest()
        if real != str(aj["md5"]).lower():
            problems.append(f"md5 الـAPK المنشور {real} مش زي اللي في apk.json {aj['md5']}.")
        if aj.get("bytes") and int(aj["bytes"]) != len(blob):
            problems.append(f"حجم الـAPK {len(blob)} مش زي اللي في apk.json {aj['bytes']}.")
    if vj.get("md5") and aj.get("md5") and str(vj["md5"]).lower() != str(aj["md5"]).lower():
        problems.append("md5 في version.json مش زي md5 في apk.json.")

    w = max(len(r[0]) for r in rows)
    print("\n=== فحص تطابق النسخ ===")
    for name, value, status, note in rows:
        print(f"{status:5} {name:<{w}}  {value}" + (f"   [{note}]" if note else ""))

    if problems:
        print("\n--- عدم تطابق ---")
        for p in problems:
            print(" * " + p)
        print(f"\nالنتيجة: {len(problems)} مشكلة. (exit 1)")
        return 1

    print("\nالنتيجة: كل النسخ متطابقة. (exit 0)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
