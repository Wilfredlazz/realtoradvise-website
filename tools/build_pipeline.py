#!/usr/bin/env python3
"""Build uae-off-plan-pipeline.html from data/pipeline.json.

data/pipeline.json is written each month by the "UAE Off-Plan Pipeline" scheduled task from Reelly
listing data. Everything visitors and crawlers need (summary, table, FAQ answers) is written into the
HTML statically; js/site.js adds the area comparison and the PDF download on top of the same data.

Rules: aggregate figures only (counts, ranges, medians, shares) - never a named project with a price,
so the page is market data, not a property advert. Positive or neutral wording only.
"""
import json, html, os, re
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SLUG = "uae-off-plan-pipeline.html"
SITE = "https://www.realtoradvise.com"
D = json.load(open(os.path.join(ROOT, "data", "pipeline.json")))
E = html.escape
areas = D["areas"]
ed = D["edition"]


def aed(n):
    return "AED " + f"{round(n):,}" if n else "n/a"


def psf(a):
    p = a.get("psf") or {}
    if not p.get("median"):
        return "n/a"
    if p.get("low") and p.get("high") and p["high"] > p["low"]:
        return f"AED {round(p['low']):,}–{round(p['high']):,}"
    return f"AED {round(p['median']):,}"


def chg(a, key):
    prev = (a.get("prev") or {}).get(key)
    if prev is None:
        return ""
    d = a[key] - prev
    return f' <small class="pp-chg">({"+" if d >= 0 else ""}{d} vs last month)</small>' if d else ""


# headline numbers
total = sum(a["projects"] for a in areas)
by_count = sorted(areas, key=lambda a: -a["projects"])
psf_areas = [a for a in areas if (a.get("psf") or {}).get("median")]
cheapest = min(psf_areas, key=lambda a: a["psf"]["median"]) if psf_areas else None
dearest = max(psf_areas, key=lambda a: a["psf"]["median"]) if psf_areas else None
ph = [a for a in areas if a.get("post_handover_pct") is not None]
ph_top = max(ph, key=lambda a: a["post_handover_pct"]) if ph else None
yr_tot = {}
for a in areas:
    for y, n in (a.get("handovers") or {}).items():
        yr_tot[y] = yr_tot.get(y, 0) + n
years = sorted(yr_tot)
_dated = [y for y in yr_tot if not y.endswith("+")]  # the "+" bucket is a remainder, not one year
next_yr = max(_dated, key=lambda y: yr_tot[y]) if _dated else None

summary = (f"In {ed}, the {len(areas)} UAE communities tracked here had {total:,} off-plan projects under construction "
           f"or in presale on Reelly. {by_count[0]['name']} had the most ({by_count[0]['projects']}), followed by "
           f"{by_count[1]['name']} ({by_count[1]['projects']}) and {by_count[2]['name']} ({by_count[2]['projects']}).")
if cheapest and dearest:
    summary += (f" Typical entry asking prices ranged from about {aed(cheapest['psf']['median'])} per sq ft in {cheapest['name']} "
                f"to {aed(dearest['psf']['median'])} per sq ft in {dearest['name']}.")

findings = [f"<li><b>{total:,} active off-plan projects</b> across {len(areas)} communities in Dubai and Abu Dhabi.</li>"]
if next_yr:
    findings.append(f"<li><b>{yr_tot[next_yr]:,} projects</b> are scheduled to complete in {next_yr}, the busiest handover year in this edition.</li>")
if ph_top:
    findings.append(f"<li><b>{ph_top['name']}</b> has the highest share of projects offering a post-handover payment plan ({ph_top['post_handover_pct']}%).</li>")
if cheapest:
    findings.append(f"<li><b>{cheapest['name']}</b> offers the lowest typical entry price per sq ft of the communities tracked.</li>")

rows = "".join(
    f"<tr><td><b>{E(a['name'])}</b><small>{E(a['emirate'])}</small></td><td>{a['projects']}{chg(a, 'projects')}</td>"
    f"<td>{psf(a)}</td><td>{aed(a.get('entry_price_median'))}</td>"
    f"<td>{'' if a.get('post_handover_pct') is None else str(a['post_handover_pct']) + '%'}</td>"
    f"<td>{' · '.join(f'{y}: {n}' for y, n in sorted((a.get('handovers') or {}).items()) if n)}</td>"
    f"<td>{E(', '.join(a.get('top_developers') or []))}</td></tr>"
    for a in by_count)

faq = []
faq.append((f"How many off-plan projects are there in Dubai and Abu Dhabi in {ed}?",
            f"Across the {len(areas)} communities tracked here there were {total:,} off-plan projects under construction or in presale in {ed}. "
            f"{by_count[0]['name']} had the most, with {by_count[0]['projects']}."))
if cheapest and dearest:
    faq.append(("What is the off-plan price per square foot in Dubai?",
                f"It depends heavily on the community. In {ed}, typical entry asking prices ran from about {aed(cheapest['psf']['median'])} per sq ft in "
                f"{cheapest['name']} to {aed(dearest['psf']['median'])} per sq ft in {dearest['name']}. These are developer asking prices for the smallest "
                "available units, so use them to compare areas, then check exact unit prices before booking."))
if ph_top:
    faq.append(("Which areas offer post-handover payment plans?",
                f"Post-handover plans are offered across many communities. In {ed}, {ph_top['name']} had the highest share, with "
                f"{ph_top['post_handover_pct']}% of its active projects offering payments after handover."))
if next_yr:
    faq.append((f"When are most off-plan projects completing?",
                f"Among the communities tracked, {next_yr} is the busiest handover year, with {yr_tot[next_yr]:,} projects scheduled to complete. "
                + " ".join((f"{y[:-1]} or later, or not yet dated by quarter: {yr_tot[y]:,}." if y.endswith("+") else f"{y}: {yr_tot[y]:,}.") for y in years if y != next_yr)))
faq.append(("Where does this data come from?",
            "From developer listings on Reelly, a UAE off-plan project platform, collected on "
            f"{D['updated']}. Figures are counts, ranges and medians of asking prices, not completed sale prices. For official sale "
            "figures, see the monthly UAE Property by the Numbers report based on Dubai Land Department data."))

schemas = [
    {"@context": "https://schema.org", "@type": "Dataset", "name": f"UAE Off-Plan Pipeline: {ed}",
     "description": f"Monthly aggregate of active UAE off-plan projects by community: project counts, handover years, "
                    "typical entry asking price per sq ft, post-handover plan share and most active developers.",
     "url": f"{SITE}/{SLUG}", "temporalCoverage": D["updated"], "spatialCoverage": "Dubai and Abu Dhabi, United Arab Emirates",
     "creator": {"@type": "Person", "name": "Wilfred Panakkal", "url": f"{SITE}/about.html"},
     "isBasedOn": "https://reelly.ai", "license": f"{SITE}/{SLUG}",
     "variableMeasured": ["Active off-plan projects", "Handovers by year", "Entry asking price per sq ft", "Post-handover plan share"]},
    {"@context": "https://schema.org", "@type": "FAQPage",
     "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]},
    {"@context": "https://schema.org", "@type": "Article", "headline": f"UAE Off-Plan Pipeline: {ed}", "dateModified": D["updated"],
     "author": {"@type": "Person", "name": "Wilfred Panakkal", "url": f"{SITE}/about.html"},
     "publisher": {"@type": "Organization", "name": "Realtor Advise"}, "mainEntityOfPage": f"{SITE}/{SLUG}"},
    {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": "Off-plan pipeline", "item": f"{SITE}/{SLUG}"}]},
]

# head: reuse a guide page's head with this page's title, description and canonical
src = open(os.path.join(ROOT, "dubai-price-per-sq-ft-service-charge-calculator.html")).read()
head = src[:src.index('<script type="application/ld+json">')]
title = f"UAE Off-Plan Pipeline {ed}: Projects, Price per Sq Ft by Area"
desc = (f"{total:,} active off-plan projects in Dubai and Abu Dhabi, {ed}: projects, handovers, price per sq ft and "
        "post-handover plans by area. Compare areas and download a PDF.")[:160]
head = re.sub(r"<title>.*?</title>", f"<title>{E(title)}</title>", head, flags=re.S)
head = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + E(desc), head)
head = re.sub(r'(property="og:title" content=")[^"]*', lambda m: m.group(1) + E(title), head)
head = re.sub(r'(property="og:description" content=")[^"]*', lambda m: m.group(1) + E(desc), head)
head = head.replace("dubai-price-per-sq-ft-service-charge-calculator.html", SLUG)
sch = "".join('<script type="application/ld+json">' + json.dumps(s, ensure_ascii=False) + "</script>\n" for s in schemas)

opts = "".join(f'<option value="{i}">{E(a["name"])}</option>' for i, a in enumerate(by_count))
body = f"""</head>
<body data-page="guide">
<main>
<section class="page-hero ph"><img src="img/photos/businessbay.jpg" alt="Off-plan towers rising in Dubai" fetchpriority="high"><div class="wrap reveal"><span class="kicker">Market data · {E(ed)}</span><h1>UAE Off-Plan Pipeline</h1><p class="lead">{E(summary)}</p>
<div class="btns"><a class="btn solid" href="#compare">Compare areas</a><a class="btn ghost" data-wa="Hi Wilfred, I saw the UAE Off-Plan Pipeline. Can you send me matching off-plan projects?">Get matching projects</a></div></div></section>
<section class="band"><div class="wrap">
 <h2>Key findings this month</h2>
 <ul class="pp-find reveal">{''.join(findings)}</ul>
 <p class="note">Updated {E(D['updated'])}. Source: developer listings on Reelly (asking prices, not completed sales). Price per sq ft is the typical entry asking price of the smallest available home in each project, shown as the middle range across projects in that community. Handovers by year count projects with a scheduled completion date from the current year onwards; projects whose completion date is being updated by the developer are included in active projects only.</p>
</div></section>
<section class="band" id="compare"><div class="wrap">
 <h2>Compare up to three areas</h2>
 <div class="calc pp pipe" data-calc="pipe"><div class="in">
  <label class="fld">First area<select id="x-a">{opts}</select></label>
  <label class="fld">Second area<select id="x-b">{opts}</select></label>
  <label class="fld">Third area (optional)<select id="x-c"><option value="">None</option>{opts}</select></label>
 </div><div class="out"><span>Side by side</span><div class="big" id="x-out" style="font-size:1.4rem"></div><dl id="x-dl"></dl></div></div>
 <script type="application/json" id="pipe-data">{json.dumps(D, ensure_ascii=False)}</script>
</div></section>
<section class="band"><div class="wrap">
 <h2>All communities, {E(ed)}</h2>
 <div class="pp-tw reveal" style="max-height:none"><table class="pipe-t"><thead><tr><th>Community</th><th>Active projects</th><th>Entry price per sq ft</th><th>Typical starting price</th><th>Post-handover plans</th><th>Handovers by year</th><th>Most active developers</th></tr></thead><tbody>{rows}</tbody></table></div>
 <p>Use the numbers with the <a href="tools.html#payplan">off-plan payment plan calculator</a> and the <a href="dubai-price-per-sq-ft-service-charge-calculator.html">price per sq ft and service charge calculator</a>, read the <a href="areas.html">Dubai and Abu Dhabi area guides</a>, or the <a href="blog/">latest market reports</a>.</p>
</div></section>
<section class="band"><div class="wrap">
 <h2>Questions about the off-plan pipeline</h2>
 <div class="faq reveal">{''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q, a in faq)}</div>
 <p class="note" style="margin-top:20px">Prepared by Wilfred Panakkal, RERA BRN 99506, Lovino For Realestate Brokerage LLC (RERA ORN 34526). Aggregated market information for guidance only, not an offer or advertisement of any specific property, and not financial advice.</p>
</div></section>
<section class="band wine cta-band"><div class="wrap reveal"><h2>Want the projects behind these numbers?</h2><p class="lead">Tell me your budget, area and handover year. I'll send you a shortlist with payment plans and a branded brochure, and talk it through with you.</p><div class="btns"><a class="btn solid" data-wa="Hi Wilfred, please send me matching off-plan projects.">Send me matching projects</a><a class="btn ghost" data-book>Book a video call</a></div></div></section>
</main>
<script src="js/data.js"></script>
<script src="js/site.js"></script>
</body>
</html>
"""
open(os.path.join(ROOT, SLUG), "w").write(head + sch + body)
print("built", SLUG, "areas", len(areas), "projects", total)

# refresh the live figures on the area cards (Areas page, homepage) from the same data
import runpy
runpy.run_path(os.path.join(ROOT, "tools", "build_areas.py"), run_name="__main__")

# keep one identity for Wilfred + author boxes after every build (AIO)
import runpy as _rp, os as _os
_rp.run_path(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'entity.py'), run_name='__main__')
