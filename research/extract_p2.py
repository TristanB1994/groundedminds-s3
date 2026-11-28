#!/usr/bin/env python3
"""P2 extraction: per-competitor facts from saved HTML."""
import json
import re
from pathlib import Path

RD = Path(__file__).parent

def facts(name):
    p = RD / name
    if not p.exists() or p.stat().st_size == 0:
        return {"file": name, "status": "MISSING"}
    html = p.read_text(errors="ignore")
    title = re.search(r"<title[^>]*>([^<]*)", html, re.I)
    h1 = len(re.findall(r"<h1[\s>]", html, re.I))
    ld = re.findall(
        r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S | re.I)
    types = []
    for b in ld:
        try:
            o = json.loads(b.strip())
            items = o if isinstance(o, list) else [o]
            for i in items:
                t = i.get("@type") if isinstance(i, dict) else None
                if isinstance(t, list):
                    types += [str(x) for x in t]
                elif t:
                    types.append(str(t))
                g = i.get("@graph") if isinstance(i, dict) else None
                if g:
                    for x in g:
                        if isinstance(x, dict):
                            xt = x.get("@type")
                            types += [str(v) for v in xt] if isinstance(xt, list) else ([str(xt)] if xt else [])
        except Exception:
            types.append("UNPARSEABLE")
    words = len(re.sub(r"<[^>]+>", " ", html).split())
    return {"file": name, "title": (title.group(1).strip() if title else ""),
            "h1_count": h1, "ld_blocks": len(ld), "ld_types": sorted(set(t for t in types if t)),
            "approx_words": words}

for f in sorted(RD.glob("*.html")) + [RD / "psychologytoday-on.txt"]:
    print(json.dumps(facts(f.name)))
