#!/usr/bin/env python3
"""P5 verification gate v2: per-route title/canonical/JSON-LD/h1 + statics."""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path('/home/tristan/wm-gm1-runs/strata-t4')
OUT = ROOT / 'out'

ROUTES = ['index', 'about', 'about/daniellekirshenbaum',
          'about/angieblandford', 'about/natashasudenis', 'services',
          'services/anxiety', 'services/ocd', 'services/trauma',
          'services/individual-therapy', 'services/consultation', 'faq',
          'contact', 'resources']

# expected JSON-LD types per route (coverage matrix, addendum §1)
EXPECTED = {
    'index': {'MedicalBusiness', 'WebSite'},
    'about': {'MedicalBusiness', 'WebPage'},
    'about/daniellekirshenbaum': {'MedicalBusiness', 'Person'},
    'about/angieblandford': {'MedicalBusiness', 'Person'},
    'about/natashasudenis': {'MedicalBusiness', 'Person'},
    'services': {'MedicalBusiness', 'ItemList'},
    'services/anxiety': {'MedicalBusiness'},
    'services/ocd': {'MedicalBusiness'},
    'services/trauma': {'MedicalBusiness'},
    'services/individual-therapy': {'MedicalBusiness'},
    'services/consultation': {'MedicalBusiness'},
    'faq': {'FAQPage'},
    'contact': {'MedicalBusiness'},
    'resources': {'MedicalBusiness', 'WebPage'},
}

rows = []
for r in ROUTES:
    f = OUT / 'index.html' if r == 'index' else OUT / r / 'index.html'
    html = f.read_text()
    title = re.search(r'<title>([^<]*)', html)
    canon = re.search(r'rel="canonical" href="([^"]*)"', html)
    ld_blocks = re.findall(
        r'<script type="application/ld\+json"[^>]*>(.*?)</script>', html)
    types, ok = set(), True
    for b in ld_blocks:
        try:
            o = json.loads(b)
            items = o if isinstance(o, list) else [o]
            for x in items:
                g = x.get('@graph', [x]) if isinstance(x, dict) else []
                types |= {str(i.get('@type')) for i in g if isinstance(i, dict)}
        except Exception as e:
            ok = False
    h1 = len(re.findall(r'<h1[\s>]', html))
    match = (types == EXPECTED[r]) and ok
    rows.append((r, bool(title), bool(canon), len(ld_blocks), ok, h1,
                 ','.join(sorted(types)), 'OK' if match else 'MISMATCH'))

print(f"{'route':28} {'title':5} {'canon':5} {'ld#':3} {'parse':5} "
      f"{'h1':2} {'matrix':8} types")
for r, t, c, n, ok, h1, types, m in rows:
    print(f"{r:28} {str(t):5} {str(c):5} {n:<3} {str(ok):5} "
          f"{h1:<2} {m:8} {types}")

print()
for s in ['robots.txt', 'sitemap.xml', 'llms.txt']:
    p = OUT / s
    print(s, 'EXISTS' if p.exists() and p.stat().st_size > 0 else 'MISSING',
          p.stat().st_size if p.exists() else 0)

faq_html = (OUT / 'faq' / 'index.html').read_text()
m2 = re.search(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',
               faq_html)
doc = json.loads(m2.group(1))
graph = doc if isinstance(doc, list) else [doc]
faq = next(x for x in graph if isinstance(x, dict)
           and x.get('@type') == 'FAQPage')
qs = faq.get('mainEntity', [])
print('FAQ JSON-LD Q count:', len(qs), '(page has 9)')

print()
print(subprocess.run(['git', '-C', str(ROOT), 'diff', 'origin/dev', '--stat'],
                     capture_output=True, text=True).stdout)
