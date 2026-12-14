#!/usr/bin/env python3
"""Build the Realtor Advise blog.

Reads content/posts/*.md (front matter + light Markdown) and writes:
  blog/<slug>.html   one static, SEO-ready page per post
  blog/index.html    the Insights listing
  sitemap.xml        every page and post
Run from the site root:  python3 tools/build_blog.py
No third-party packages needed.
"""
import html, json, os, re, datetime, urllib.parse

SITE = "https://www.realtoradvise.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSTS = os.path.join(ROOT, "content", "posts")
BLOG = os.path.join(ROOT, "blog")
WA = "https://wa.me/971568819090?text="
PAGES = ["", "about.html", "properties.html", "international.html", "areas.html", "developers.html", "tools.html", "contact.html", "blog/", "buy-property-in-dubai-from-india.html", "dubai-property-buying-costs-calculator.html", "golden-visa-property-dubai.html", "dubai-price-per-sq-ft-service-charge-calculator.html", "uae-off-plan-pipeline.html"]

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{ogtype}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{url}"><meta property="og:site_name" content="Realtor Advise">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@realtor_advise">
<meta property="og:image" content="https://www.realtoradvise.com/img/og-cover.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:image" content="https://www.realtoradvise.com/img/og-cover.jpg"><link rel="icon" href="../favicon.svg">
<link rel="preconnect" href="https://api.fontshare.com" crossorigin><link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f[]=gambetta@500,600&display=swap" rel="stylesheet"><link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/style.css">
{ld}
</head>
<body data-page="blog" data-root="../">
<main>
"""
FOOT = """</main>
<script src="../js/data.js"></script>
<script src="../js/site.js"></script>
</body>
</html>
"""

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])", r"<em>\1</em>", t)
    t = re.sub(r"\[(.+?)\]\((https?://[^)\s]+|[\w./#-]+)\)",
               lambda m: '<a href="%s"%s>%s</a>' % (m.group(2), ' target="_blank" rel="noopener"' if m.group(2).startswith("http") else "", m.group(1)), t)
    return t

def md(src):
    out, para, lst = [], [], None
    def flush():
        nonlocal para, lst
        if para: out.append("<p>%s</p>" % inline(" ".join(para))); para = []
        if lst: out.append("<%s>%s</%s>" % (lst[0], "".join("<li>%s</li>" % inline(i) for i in lst[1]), lst[0])); lst = None
    for line in src.splitlines():
        s = line.strip()
        if not s: flush(); continue
        h = re.match(r"^(#{2,3})\s+(.*)", s)
        if h: flush(); out.append("<h%d>%s</h%d>" % (len(h.group(1)), inline(h.group(2)), len(h.group(1)))); continue
        b = re.match(r"^[-*]\s+(.*)", s); n = re.match(r"^\d+\.\s+(.*)", s)
        if b or n:
            if para: flush()
            tag = "ul" if b else "ol"
            if not lst or lst[0] != tag: flush(); lst = (tag, [])
            lst[1].append((b or n).group(1)); continue
        if lst: flush()
        para.append(s)
    flush()
    return "\n".join(out)

def read_post(path):
    raw = open(path, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, re.S)
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1); meta[k.strip()] = v.strip().strip('"')
    meta["body"] = m.group(2)
    meta["slug"] = meta.get("slug") or os.path.splitext(os.path.basename(path))[0]
    meta["sources"] = [s.strip() for s in meta.get("sources", "").split("|") if s.strip()]
    return meta

def nice(d):
    return datetime.date.fromisoformat(d).strftime("%-d %B %Y")

CALC = ("dubai-property-buying-costs-calculator.html", "Calculator", "Dubai property fees calculator", "Every fee on your purchase, including the 4% DLD fee, in seconds.")
INDIA = ("buy-property-in-dubai-from-india.html", "India / NRI", "Buying in Dubai from India", "LRS limit, TCS, documents and the steps, in one guide.")
GV = ("golden-visa-property-dubai.html", "Checker", "Golden Visa eligibility checker", "See whether your budget reaches the AED 2 million 10-year visa.")
TOOLS = ("tools.html", "Calculators", "Mortgage, yield and off-plan ROI", "Run the numbers on any unit before you view it.")
AREAS = ("areas.html", "Areas", "Dubai and Abu Dhabi, area by area", "Who each community suits, with price and rent context.")
DEVS = ("developers.html", "Developers", "Emaar, Aldar, Sobha and more", "Projects from the UAE's leading developers.")
NEXT = {"India / NRI": [INDIA, CALC], "Visas": [GV, CALC], "Buying costs": [CALC, TOOLS], "Off-plan": [DEVS, TOOLS],
        "Market data": [AREAS, TOOLS], "_": [CALC, TOOLS]}

def build():
    os.makedirs(BLOG, exist_ok=True)
    posts = sorted((read_post(os.path.join(POSTS, f)) for f in os.listdir(POSTS) if f.endswith(".md")),
                   key=lambda p: p["date"], reverse=True)
    for p in posts:
        url = "%s/blog/%s.html" % (SITE, p["slug"])
        ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["description"],
              "image": "%s/img/photos/%s.jpg" % (SITE, re.sub(r"[^a-z0-9-]", "", p.get("image", "blog")) or "blog"), "datePublished": p["date"], "dateModified": p.get("updated", p["date"]), "mainEntityOfPage": url,
              "author": {"@type": "Person", "name": "Wilfred Panakkal", "url": SITE + "/about.html"},
              "publisher": {"@type": "Organization", "name": "Lovino For Realestate Brokerage LLC", "url": "https://www.lovinorealestate.com"}}
        lds = [ld, {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Insights", "item": SITE + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]}]
        fm = re.search(r"^##\s+Frequently asked questions\s*$(.*?)(?=^##\s|\Z)", p["body"], re.S | re.M | re.I)
        if fm:
            qa = re.findall(r"^###\s+(.+?)\s*$\n+(.+?)(?=^###\s|\Z)", fm.group(1), re.S | re.M)
            if qa:
                lds.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    {"@type": "Question", "name": q.strip(), "acceptedAnswer": {"@type": "Answer", "text": re.sub(r"[*\[\]]|\(.*?\)", "", " ".join(a.split())).strip()}} for q, a in qa]})
        src = "".join('<li><a href="%s" target="_blank" rel="noopener nofollow">%s</a></li>' % (html.escape(s), html.escape(re.sub(r"^https?://(www\.)?", "", s).split("/")[0])) for s in p["sources"])
        cta = WA + urllib.parse.quote("Hi Wilfred, I read your article \"%s\" and have a question." % p["title"])
        page = HEAD.format(title=html.escape(p["title"]) + (" — Realtor Advise" if len(p["title"]) <= 44 else ""), desc=html.escape(p["description"]), url=url, ogtype="article",
                           ld="".join('<script type="application/ld+json">%s</script>' % json.dumps(x) for x in lds))
        page += ('<article>\n<section class="page-hero ph"><img src="../img/photos/%s.jpg" alt="" fetchpriority="high"><div class="wrap reveal"><span class="kicker"><a href="index.html">Insights</a> · %s</span><h1>%s</h1><p class="lead">%s</p>'
                 '<p class="note">By Wilfred Panakkal, UAE Property Advisor · %s · %s min read</p></div></section>\n'
                 '<section class="band"><div class="wrap post">%s\n%s</div></section>\n</article>\n'
                 '<section class="band wine cta-band"><div class="wrap reveal"><h2>Questions about this?</h2><p class="lead">Message me and I\'ll walk you through the numbers for your situation.</p>'
                 '<div class="btns"><a class="btn solid" href="%s" target="_blank" rel="noopener">Ask me on WhatsApp</a><a class="btn ghost" href="index.html">More insights</a></div></div></section>\n') % (
                     re.sub(r"[^a-z0-9-]", "", p.get("image", "blog")) or "blog", html.escape(p.get("category", "Guide")), html.escape(p["title"]), html.escape(p["description"]), nice(p["date"]),
                     max(1, round(len(p["body"].split()) / 200)), md(p["body"]),
                     ('<aside class="sources"><h4>Sources</h4><ul>%s</ul><p class="note">Facts checked on %s. Rules can change — confirm current requirements before you act.</p></aside>' % (src, nice(p.get("updated", p["date"])))) if src else "",
                     cta)
        tools_for = NEXT.get(p.get("category", ""), NEXT["_"])
        rel = [q for q in posts if q is not p][:2]
        nxt = "".join('<a class="card" href="../%s"><span class="tag">%s</span><h3>%s</h3><p>%s</p></a>' % t for t in tools_for)
        nxt += "".join('<a class="card" href="%s.html"><span class="tag">%s</span><h3>%s</h3><p>%s</p></a>' % (
            q["slug"], html.escape(q.get("category", "Guide")), html.escape(q["title"]), html.escape(q["description"])) for q in rel)
        page = page.replace('<section class="band wine cta-band">', '<section class="band alt"><div class="wrap"><h2>Your next step</h2><div class="grid reveal" style="margin-top:24px">%s</div></div></section>\n<section class="band wine cta-band">' % nxt, 1)
        page += FOOT
        open(os.path.join(BLOG, p["slug"] + ".html"), "w", encoding="utf-8").write(page)

    cards = "".join('<a class="card" href="%s.html"><span class="tag">%s · %s</span><h3>%s</h3><p>%s</p></a>' % (
        p["slug"], html.escape(p.get("category", "Guide")), nice(p["date"]), html.escape(p["title"]), html.escape(p["description"])) for p in posts)
    idx = HEAD.format(title="Insights — UAE property guides by Wilfred Panakkal", desc="Plain-English guides to buying UAE property from a RERA-licensed advisor: DLD fees, Golden Visa rules, off-plan payment plans, NRI steps and monthly market data.",
                      url=SITE + "/blog/", ogtype="website", ld='<script type="application/ld+json">%s</script>' % json.dumps({"@context": "https://schema.org", "@type": "CollectionPage", "name": "Insights", "url": SITE + "/blog/", "about": "UAE property buying, investing and market data", "author": {"@type": "Person", "name": "Wilfred Panakkal", "url": SITE + "/about.html"}, "hasPart": [{"@type": "BlogPosting", "headline": q["title"], "url": "%s/blog/%s.html" % (SITE, q["slug"])} for q in posts]}))
    idx += ('<section class="page-hero ph"><img src="../img/photos/blog.jpg" alt="Dubai skyline at night" fetchpriority="high"><div class="wrap reveal"><span class="kicker">Insights</span><h1>UAE property, explained in facts and figures</h1>'
            '<p class="lead">Guides on fees, visas, off-plan rules and the numbers behind Dubai and Abu Dhabi property. Every fact checked against official or primary sources.</p></div></section>\n'
            '<section class="band"><div class="wrap"><div class="grid reveal">%s</div></div></section>\n') % cards
    idx += FOOT
    open(os.path.join(BLOG, "index.html"), "w", encoding="utf-8").write(idx)

    home = os.path.join(ROOT, "index.html")
    h = open(home, encoding="utf-8").read()
    latest = "".join('<a class="card" href="blog/%s.html"><span class="tag">%s</span><h3>%s</h3><p>%s</p></a>' % (
        p["slug"], html.escape(p.get("category", "Guide")), html.escape(p["title"]), html.escape(p["description"])) for p in posts[:3])
    h = re.sub(r"<!--LATEST-->.*?<!--/LATEST-->", "<!--LATEST-->" + latest + "<!--/LATEST-->", h, flags=re.S)
    open(home, "w", encoding="utf-8").write(h)

    llms = os.path.join(ROOT, "llms.txt")
    if os.path.exists(llms):
        t = open(llms, encoding="utf-8").read()
        block = "<!-- guides -->\n## Latest guides\n" + "".join("- [%s](%s/blog/%s.html): %s\n" % (q["title"], SITE, q["slug"], q["description"]) for q in posts) + "<!-- /guides -->"
        t = re.sub(r"<!-- guides -->.*?<!-- /guides -->", block, t, flags=re.S) if "<!-- guides -->" in t else t.rstrip() + "\n\n" + block + "\n"
        open(llms, "w", encoding="utf-8").write(t)

    today = datetime.date.today().isoformat()
    urls = ["<url><loc>%s/%s</loc><lastmod>%s</lastmod></url>" % (SITE, u, today) for u in PAGES]
    urls += ["<url><loc>%s/blog/%s.html</loc><lastmod>%s</lastmod></url>" % (SITE, p["slug"], p.get("updated", p["date"])) for p in posts]
    open(os.path.join(ROOT, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s\n</urlset>\n' % "\n".join(urls))
    print("built %d posts" % len(posts))

if __name__ == "__main__":
    build()

# keep one identity for Wilfred + author boxes after every build (AIO)
import runpy as _rp, os as _os
_rp.run_path(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'entity.py'), run_name='__main__')
