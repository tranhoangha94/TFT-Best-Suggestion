# -*- coding: utf-8 -*-
from pathlib import Path
import re
import urllib.request

t = Path(r"d:/Personal/TFT/TFT-Best-Suggestion/data/champions.ts").read_text(encoding="utf-8")
urls = re.findall(r'avatar: "(https[^"]+)"', t)
print("champions", len(urls))
print("sample", urls[0] if urls else None)

fails = []
for u in urls:
    try:
        req = urllib.request.Request(u, method="HEAD")
        with urllib.request.urlopen(req, timeout=12) as r:
            if r.status != 200:
                fails.append(u)
    except Exception as e:
        fails.append(f"{u} ({e})")

print("fails", len(fails))
for f in fails:
    print(" ", f)

tr = Path(r"d:/Personal/TFT/TFT-Best-Suggestion/data/traits.ts").read_text(encoding="utf-8")
turls = re.findall(r'icon: "(https[^"]+)"', tr)
print("traits", len(turls))
tfails = []
for u in turls:
    try:
        req = urllib.request.Request(u, method="HEAD")
        with urllib.request.urlopen(req, timeout=12) as r:
            if r.status != 200:
                tfails.append(u)
    except Exception as e:
        tfails.append(f"{u} ({e})")
print("trait fails", len(tfails))
for f in tfails:
    print(" ", f)
