#!/usr/bin/env python3
"""Pre-render area and developer cards into the HTML so every crawler (Google, Bing,
ChatGPT, Perplexity, Claude) can read them without running JavaScript.

Source of truth for names and descriptions: js/data.js (AREAS, DEVS, PH).
Live figures per area: data/pipeline.json (refreshed monthly by build_pipeline.py,
which runs this script at the end).

Fills: areas.html (#dubai-areas, #ad-areas, ItemList schema), index.html (#home-areas),
developers.html (#dev-list). Content between the container's opening tag and its
closing </div> is replaced, so the script can run any number of times."""
import html, json, os, re
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.realtoradvise.com"
P = lambda *a: os.path.join(ROOT, *a)
E = lambda s: html.escape(str(s), quote=True)

js = open(P("js", "data.js")).read()
ITEM = r"\[\s*'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)'\s*\]"
un = lambda s: s.replace("\\'", "'")
def block(name):
    m = re.search(r"const " + name + r" = \[(.*?)\n\];", js, re.S)
    return [tuple(un(x) for x in t) for t in re.findall(ITEM, m.group(1))]
AREAS, DEVS = block("AREAS"), block("DEVS")
PH = dict(re.findall(r"'([^']+)':'([^']+)'", re.search(r"const PH = \{(.*?)\};", js).group(1)))

# area name on the site -> community id in data/pipeline.json
PIPE_ID = {"Downtown Dubai": "downtown-dubai", "Dubai Marina": "dubai-marina", "Business Bay": "business-bay",
           "Dubai Hills Estate": "dubai-hills", "Jumeirah Village Circle": "jvc",
           "Dubai Creek Harbour": "dubai-creek-harbour", "Meydan": "meydan", "Dubai South": "dubai-south",
           "Palm Jumeirah": "palm-jumeirah", "Masdar City": "masdar-city", "Yas Island": "yas-island", "Saadiyat Island": "saadiyat-island", "Al Reem Island": "reem-island"}
try:
    PD = json.load(open(P("data", "pipeline.json")))
    PIPE = {a["id"]: a for a in PD["areas"]}
    ED = PD.get("edition", "")
except FileNotFoundError:
    PD, PIPE, ED = None, {}, ""

WA = "https://wa.me/971568819090?text="
def wa(t):
    return WA + quote(t + "", safe="")

def stat(name):
    a = PIPE.get(PIPE_ID.get(name, ""))
    if not a:
        return ""
    bits = [f"{a['projects']:,} active off-plan projects"]
    if a.get("psf", {}).get("median"):
        bits.append(f"typical entry AED {a['psf']['median']:,}/sq ft")
    return f'<p class="area-stat"><b>{E(ED)}</b> {E(" · ".join(bits))}</p>'

def area_card(a):
    name, emirate, desc = a
    img = (f'<img src="img/photos/{PH[name]}.jpg" alt="{E(name)}" loading="lazy" width="400" height="240">'
           if name in PH else "")
    href = wa(f"Hi Wilfred, I'd like the latest prices and options in {name}.")
    return (f'<a class="card area" data-wa-area="{E(name)}" href="{E(href)}" target="_blank" rel="noopener">'
            f'<div class="art">{img}</div><div class="txt"><span class="tag">{E(emirate)}</span>'
            f'<h3>{E(name)}</h3><p>{E(desc)}</p>{stat(name)}</div></a>')

def dev_card(d):
    name, emirate, desc = d
    href = wa(f"Hi Wilfred, please share current {name} projects and payment plans.")
    return (f'<a class="card" data-wa-dev="{E(name)}" href="{E(href)}" target="_blank" rel="noopener">'
            f'<span class="tag">{E(emirate)}</span><h3>{E(name)}</h3><p>{E(desc)}</p></a>')

def fill(page, el_id, inner):
    path = P(page); s = open(path).read()
    pat = re.compile(r'(<div[^>]*\bid="' + el_id + r'"[^>]*>)((?:<a .*?</a>)*)(</div>)', re.S)
    m = pat.search(s)
    assert m, f"{el_id} not found in {page}"
    s = s[:m.start(2)] + inner + s[m.end(2):]
    open(path, "w").write(s)

dubai = [a for a in AREAS if a[1] == "Dubai"]
ad = [a for a in AREAS if a[1] == "Abu Dhabi"]
fill("areas.html", "dubai-areas", "".join(map(area_card, dubai)))
fill("areas.html", "ad-areas", "".join(map(area_card, ad)))
fill("index.html", "home-areas", "".join(map(area_card, AREAS[:6])))
fill("developers.html", "dev-list", "".join(map(dev_card, DEVS)))

# ItemList of places on the Areas page, linked to the pipeline dataset
items = []
for i, (name, emirate, desc) in enumerate(AREAS, 1):
    place = {"@type": "Place", "name": name, "description": desc,
             "containedInPlace": {"@type": "AdministrativeArea", "name": emirate, "containedInPlace": {"@type": "Country", "name": "United Arab Emirates"}}}
    items.append({"@type": "ListItem", "position": i, "item": place})
schema = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Dubai and Abu Dhabi areas",
          "url": f"{SITE}/areas.html",
          "author": {"@type": "Person", "name": "Wilfred Panakkal", "url": f"{SITE}/about.html"},
          "mainEntity": {"@type": "ItemList", "numberOfItems": len(items), "itemListElement": items},
          "relatedLink": [f"{SITE}/uae-off-plan-pipeline.html", f"{SITE}/dubai-price-per-sq-ft-service-charge-calculator.html"]}
if PD:
    schema["isBasedOn"] = {"@type": "Dataset", "name": f"UAE Off-Plan Pipeline {ED}", "url": f"{SITE}/uae-off-plan-pipeline.html", "description": "Monthly aggregate of active UAE off-plan projects by community: project counts, handover years, typical entry asking price per sq ft, post-handover plan share and most active developers.", "creator": {"@type": "Person", "name": "Wilfred Panakkal", "url": f"{SITE}/about.html"}, "license": f"{SITE}/uae-off-plan-pipeline.html"}
tag = '<script type="application/ld+json" id="areas-schema">' + json.dumps(schema, ensure_ascii=False) + "</script>"
s = open(P("areas.html")).read()
s = re.sub(r'<script type="application/ld\+json" id="areas-schema">.*?</script>', lambda m: tag, s, flags=re.S) \
    if 'id="areas-schema"' in s else s.replace("</head>", tag + "\n</head>", 1)
open(P("areas.html"), "w").write(s)
print("areas pre-rendered:", len(AREAS), "areas,", len(DEVS), "developers,", sum(1 for a in AREAS if stat(a[0])), "with live figures")
