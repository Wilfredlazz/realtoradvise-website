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

def area_slug(name):
    return "area-" + re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")

def area_card(a):
    name, emirate, desc = a
    img = (f'<img src="img/photos/{PH[name]}.jpg" alt="{E(name)}" loading="lazy" width="400" height="240">'
           if name in PH else "")
    href = area_slug(name) + ".html"
    return (f'<a class="card area" href="{E(href)}">'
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


# ---- one page per area (28 Dec 2026): cards open a real page, WhatsApp is the button on it ----
HEAD_TMPL = open(P("areas.html")).read()
head_css = re.search(r'<link rel="preconnect".*?<link rel="stylesheet" href="css/style\.css\?v=\d+">', HEAD_TMPL, re.S).group(0)
scripts = re.search(r'</main>\s*(<script src="js/data\.js"></script>\s*<script src="js/site\.js\?v=\d+"></script>)', HEAD_TMPL).group(1)
def area_page(a):
    name, emirate, desc = a
    slug = area_slug(name); url = f"{SITE}/{slug}.html"
    d = PIPE.get(PIPE_ID.get(name, ""))
    title = f"{name}: off-plan projects and prices"
    mdesc = f"{name}, {emirate}: {desc}" + (f" {d['projects']:,} active off-plan projects in {ED}." if d else "")
    img = PH.get(name)
    hero = (f'<img src="img/photos/{img}.jpg" alt="{E(name)}" fetchpriority="high">' if img else "")
    rows = []
    if d:
        rows.append(("Active off-plan projects", f"{d['projects']:,}"))
        ps = d.get("psf") or {}
        if ps.get("median"):
            r = f"AED {ps['median']:,}"
            if ps.get("low") and ps.get("high") and ps["high"] > ps["low"]:
                r += f" (middle range AED {ps['low']:,}–{ps['high']:,})"
            rows.append(("Typical entry asking price per sq ft", r))
        if d.get("entry_price_median"):
            rows.append(("Typical starting price", f"AED {d['entry_price_median']:,}"))
        if d.get("post_handover_pct"):
            rows.append(("Projects with post-handover payment plans", f"{d['post_handover_pct']}%"))
        h = d.get("handovers") or {}
        if h:
            rows.append(("Handovers by year", " · ".join(f"{y}: {n}" for y, n in h.items() if n)))
        if d.get("top_developers"):
            rows.append(("Most active developers", ", ".join(d["top_developers"])))
    data_html = ""
    if rows:
        dl = "".join(f"<dt>{E(k)}</dt><dd>{E(v)}</dd>" for k, v in rows)
        data_html = (f'<section class="band"><div class="wrap"><h2>{E(name)} off-plan snapshot, {E(ED)}</h2>'
                     f'<dl class="facts reveal" style="margin-top:20px">{dl}</dl>'
                     f'<p class="note" style="margin-top:16px">Source: developer listings on Reelly, collected for the '
                     f'<a href="uae-off-plan-pipeline.html">UAE off-plan pipeline</a> ({E(ED)}). Asking prices, not completed sales. '
                     f'I confirm current prices and availability for any project before you decide.</p></div></section>')
    waq = quote(f"Hi Wilfred, I'd like the latest prices and options in {name}.", safe="")
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": "Areas", "item": f"{SITE}/areas.html"},
        {"@type": "ListItem", "position": 3, "name": name, "item": url}]}
    place = {"@context": "https://schema.org", "@type": "Place", "name": name, "description": desc, "url": url,
             "containedInPlace": {"@type": "AdministrativeArea", "name": emirate, "containedInPlace": {"@type": "Country", "name": "United Arab Emirates"}}}
    og = f"{SITE}/img/photos/{img}.jpg" if img else f"{SITE}/img/og-cover.jpg"
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(mdesc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(mdesc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@realtor_advise">
{head_css}
<script type="application/ld+json">{json.dumps(crumbs, ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(place, ensure_ascii=False)}</script>
</head>
<body data-page="areas">
<main>
<section class="page-hero ph">{hero}<div class="wrap reveal"><span class="kicker"><a href="areas.html">Areas</a> · {E(emirate)}</span><h1>{E(name)}</h1><p class="lead">{E(desc)}</p>
<div class="btns"><a class="btn solid" href="https://wa.me/971568819090?text={waq}" target="_blank" rel="noopener">Get latest {E(name)} prices on WhatsApp</a><a class="btn ghost" href="areas.html">All areas</a></div></div></section>
{data_html}
<section class="band alt"><div class="wrap"><h2>Run the numbers for {E(name)}</h2><div class="grid reveal" style="margin-top:24px">
<a class="card" href="dubai-price-per-sq-ft-service-charge-calculator.html"><span class="tag">Calculator</span><h3>Price per sq ft and service charges</h3><p>Compare a unit's price per sq ft and yearly service charges.</p></a>
<a class="card" href="dubai-property-buying-costs-calculator.html"><span class="tag">Calculator</span><h3>Buying costs</h3><p>DLD 4%, trustee, title deed and agency fees, and the cash you need on the day.</p></a>
<a class="card" href="uae-off-plan-pipeline.html"><span class="tag">Market data</span><h3>Compare areas</h3><p>Off-plan projects, handovers and entry prices across UAE communities.</p></a>
</div></div></section>
<section class="band wine cta-band"><div class="wrap reveal"><h2>Considering {E(name)}?</h2><p class="lead">Tell me your budget and goal, and I'll send the current options and payment plans.</p><div class="btns"><a class="btn solid" href="https://wa.me/971568819090?text={waq}" target="_blank" rel="noopener">Message me on WhatsApp</a><a class="btn ghost" href="contact.html">Other ways to reach me</a></div></div></section>
</main>
{scripts}
</body>
</html>
"""
made = []
for a in AREAS:
    open(P(area_slug(a[0]) + ".html"), "w").write(area_page(a)); made.append(area_slug(a[0]))
# sitemap
sm_path = P("sitemap.xml"); sm = open(sm_path).read()
import datetime
today = datetime.date.today().isoformat()
for slug in made:
    loc = f"{SITE}/{slug}.html"
    if loc not in sm:
        sm = sm.replace("</urlset>", f"<url><loc>{loc}</loc><lastmod>{today}</lastmod></url>\n</urlset>")
open(sm_path, "w").write(sm)
# llms.txt: list the area guides for AI answer engines
lp = P("llms.txt"); ll = open(lp).read()
lines = []
for a in AREAS:
    d = PIPE.get(PIPE_ID.get(a[0], ""))
    extra = f" {d['projects']:,} active off-plan projects ({ED})." if d else ""
    lines.append(f"- [{a[0]}, {a[1]}]({SITE}/{area_slug(a[0])}.html): {a[2]}{extra}")
blockt = "<!-- areas -->\n## Area guides\n" + "\n".join(lines) + "\n<!-- /areas -->"
if "<!-- areas -->" in ll:
    ll = re.sub(r"<!-- areas -->.*?<!-- /areas -->", lambda m: blockt, ll, flags=re.S)
else:
    ll = ll.replace("<!-- guides -->", blockt + "\n\n<!-- guides -->", 1)
open(lp, "w").write(ll)
print("area pages:", len(made))
