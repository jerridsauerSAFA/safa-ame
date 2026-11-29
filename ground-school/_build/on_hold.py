"""Pages that are on hold ("in development") on the Student Pilot Permit study site.

Used by build.py and overview.py, and by labs_on_hold.py for a one-off switch on the published copy.
To bring a page back: take its id out of ON_HOLD and rebuild (or revert the commit that put it on hold).
While a lab is on hold:
  * it is left out of the menu and its Part overview tile says "In development" (no link);
  * its page shows an "in development" notice instead of the lab;
  * the ROC-A home page doesn't count it toward progress or suggest it under "Up next".
Students' saved lab progress is not deleted; it simply isn't shown until the lab comes back.
"""
import html, json, re

ON_HOLD = {'roca1-lab', 'roca2-lab', 'roca3-lab'}
NOTE = 'Being refined. Back soon.'


def held(pid):
    return f'{pid}-lab' in ON_HOLD


# ---------- the notice that replaces a lab page ----------
def placeholder(exam, hub_file, unit):
    e = html.escape
    pid, name = unit['pid'], unit['lab']['name'] if unit.get('lab') else 'Skills Lab'
    return f"""<!doctype html>
<!-- SAFA-PAGE id={pid}-lab kind=on-hold template=on-hold@1 by=claude date=2026-11-29 -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SAFA Ground School – {e(exam)} · Part {unit['part']} Skills Lab (in development)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Source+Sans+3:wght@400;600;700&display=swap">
<style>
:root{{--bg:#000;--panel:#121110;--panel2:#1b1915;--line:#2e2a23;--fg:#fff;--muted:#a8a39a;--soft:#d8d4cc;--gold:#d8b358;
  --display:"Poppins","Helvetica Neue",Arial,sans-serif;--body:"Source Sans 3","Segoe UI",Arial,sans-serif;color-scheme:dark}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font-family:var(--body);font-size:17px;line-height:1.5}}
.wrap{{max-width:720px;margin:0 auto;padding:0 16px 48px}}
.crumb{{display:inline-block;margin:20px 0 0;color:var(--muted);font-size:15px;text-decoration:none}}
.crumb:hover{{color:var(--gold)}}
.eyebrow{{font-family:var(--display);font-weight:600;font-size:12px;letter-spacing:.16em;color:var(--gold);text-transform:uppercase;margin-top:18px}}
h1{{font-family:var(--display);font-weight:800;font-size:clamp(28px,6.5vw,40px);line-height:1.08;margin:8px 0 12px}}
.badge{{display:inline-block;border:1px solid var(--gold);color:var(--gold);border-radius:999px;padding:4px 12px;font-family:var(--display);font-weight:600;font-size:13px}}
p{{color:var(--soft);margin:14px 0 0}}
.go{{display:grid;gap:10px;margin-top:24px}}
.go a{{display:flex;flex-direction:column;gap:2px;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px;color:var(--fg);text-decoration:none}}
.go a:hover,.go a:focus-visible{{border-color:var(--gold);outline:none}}
.go b{{font-family:var(--display);font-weight:700;font-size:16px}}
.go span{{color:var(--muted);font-size:15px}}
footer{{margin-top:40px;padding-top:18px;border-top:1px solid var(--line);text-align:center}}
footer img{{width:60px}}
footer div{{font-family:var(--display);font-weight:700;font-size:12px;letter-spacing:.3em;color:var(--gold);margin-top:4px}}
</style>
</head>
<body>
<div class="wrap">
  <a class="crumb" href="{pid}-title.html">← Part {unit['part']} overview</a>
  <div class="eyebrow">Student Pilot Permit · {e(exam)} · Part {unit['part']}</div>
  <h1>Skills Lab: {e(name)}</h1>
  <span class="badge">In development</span>
  <p>This lab is on hold while we refine it. It will come back to this page when it's ready.</p>
  <p>Everything you need for the {e(exam)} exam is still here: the notes, flashcards, practice quizzes, Section Drills and mock exams.</p>
  <nav class="go" aria-label="Keep studying">
    <a href="{pid}-quiz.html"><b>Part {unit['part']} practice quizzes</b><span>Exam A and Exam B for every lesson.</span></a>
    <a href="roca-drills.html"><b>Section Drills</b><span>Pick the sections you want, or shuffle the whole bank.</span></a>
    <a href="{hub_file}"><b>{e(exam)} home</b><span>Your progress and what to do next.</span></a>
  </nav>
  <footer><img src="safa-mark.png" alt=""><div>LEARN. FLY. BUILD. LEAD.</div></footer>
</div>
</body>
</html>
"""


# ---------- the ROC-A home page (roca.html) ----------
HUB_EDITS = [
    ("function labPct(st, u) { const L = st.lab[u.no]; if (!L || !u.lab) return 0;",
     "function labPct(st, u) { const L = st.lab[u.no]; if (!L || !u.lab || u.labHold) return 0;"),
    ("return avg * .85 + labPct(st, u) * .15; }",
     "return (u.lab && !u.labHold) ? avg * .85 + labPct(st, u) * .15 : avg; }"),
    ("const lab = COURSE.units.find(u => u.lab && labPct(st, u) < 1",
     "const lab = COURSE.units.find(u => u.lab && !u.labHold && labPct(st, u) < 1"),
    ("<div><b>${S.labs}<span>/${COURSE.units.length}</span></b><small>skills labs done</small></div>",
     "${COURSE.units.some(u => u.lab && !u.labHold) ? `<div><b>${S.labs}<span>/${COURSE.units.filter(u => u.lab && !u.labHold).length}</span></b><small>skills labs done</small></div>` : `<div><b>–</b><small>skills labs in development</small></div>`}"),
    ('<div class="labrow">${u.lab ? `<b>Skills Lab',
     '<div class="labrow">${u.lab && u.labHold ? `<b>Skills Lab · ${esc(u.lab.name)}</b> <span class="chip">in development</span>` : u.lab ? `<b>Skills Lab'),
]


def patch_hub(page):
    """Mark on-hold labs in COURSE and make the hub ignore them. Safe to run more than once."""
    m = re.search(r'const COURSE = (\{.*?\});\n', page, re.S)
    if not m:
        return page
    course = json.loads(m.group(1))
    for u in course.get('units', []):
        if held(u['pid']):
            u['labHold'] = True
        else:
            u.pop('labHold', None)
    page = page[:m.start(1)] + json.dumps(course, ensure_ascii=False) + page[m.end(1):]
    for old, new in HUB_EDITS:
        if new in page:
            continue
        if page.count(old) != 1:
            raise SystemExit(f'patch_hub: expected one match for: {old[:70]}')
        page = page.replace(old, new)
    return page
