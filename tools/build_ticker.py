#!/usr/bin/env python3
"""Renders data/market.json into the homepage market ticker (between <!--TICKER--> markers)."""
import json, os, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(ROOT, "data/market.json")))
def item(i):
    return ('<a class="tk" href="%s" target="_blank" rel="noopener nofollow"><em class="tk-place">%s</em><b>%s</b> %s <small>%s · %s</small></a>'
            % tuple(html.escape(x) for x in (i["url"], i["place"], i["figure"], i["text"], i["period"], i["source"])))
row = "".join(item(i) for i in d["items"])
block = ('<!--TICKER--><section class="ticker" aria-label="UAE property market figures">'
         '<div class="tk-head">UAE market pulse</div><div class="tk-view"><div class="tk-track">%s<span aria-hidden="true" class="tk-dup">%s</span></div></div>'
         '<span class="tk-src">Tap a figure for its source</span></section><!--/TICKER-->') % (row, row)
p = os.path.join(ROOT, "index.html"); s = open(p).read()
if "<!--TICKER-->" in s:
    a = s.index("<!--TICKER-->"); b = s.index("<!--/TICKER-->") + len("<!--/TICKER-->")
    s = s[:a] + block + s[b:]
else:
    marker = '<section class="band">'
    i = s.index(marker)  # first band after the hero
    s = s[:i] + block + "\n" + s[i:]
open(p, "w").write(s); print("ticker items:", len(d["items"]))
