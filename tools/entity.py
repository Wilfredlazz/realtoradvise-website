"""AIO / E-E-A-T pass (13-14 Dec 2026): one identity for Wilfred across the whole site.

- Every Person author object gets the same @id, so Google and AI engines join all pages to one person.
- about.html's Person and index.html's RealEstateAgent get stable @ids; index.html gets a WebSite entity.
- Article-type pages get a visible, static "About the author" box (readable by AI crawlers without JavaScript).
Idempotent: safe to run after every build.
"""
import glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.realtoradvise.com"
PID = SITE + "/#wilfred"
BID = SITE + "/#business"
LID = SITE + "/#lovino"

BOX = (
    '<!--author-box--><section class="band author-band"><div class="wrap"><aside class="author-box" aria-label="About the author">'
    '<img src="{R}img/wilfred-square.jpg" alt="Wilfred Panakkal" width="96" height="96" loading="lazy">'
    '<div><p class="ab-k">Written by</p><h2 class="ab-n"><a href="{R}about.html">Wilfred Panakkal</a></h2>'
    '<p class="ab-r">UAE Property Advisor · Lovino Real Estate · RERA licensed (BRN 99506)</p>'
    '<p>16+ years in UAE client sales. I help families and investors from India and across the Gulf buy off-plan and ready property '
    'in Dubai and Abu Dhabi, with every fee and figure shown up front. I speak English, Hindi, Malayalam, Tamil and Kannada.</p>'
    '<p class="ab-l"><a href="{R}about.html">About me</a> · <a href="https://wa.me/971568819090?text='
    'Hi%20Wilfred%2C%20I%20read%20your%20page%20on%20realtoradvise.com%20and%20have%20a%20question." target="_blank" rel="noopener">Ask me on WhatsApp</a></p>'
    '</div></aside></div></section><!--/author-box-->'
)

AUTHOR_OLD = '"author": {"@type": "Person", "name": "Wilfred Panakkal", "url": "https://www.realtoradvise.com/about.html"}'
AUTHOR_NEW = '"author": {"@type": "Person", "@id": "' + PID + '", "name": "Wilfred Panakkal", "url": "https://www.realtoradvise.com/about.html"}'


def ld_blocks(h):
    return list(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', h, re.S))


def patch_json(h, test, fn):
    for m in ld_blocks(h):
        try:
            d = json.loads(m.group(1))
        except ValueError:
            continue
        if test(d):
            fn(d)
            h = h.replace(m.group(1), json.dumps(d, ensure_ascii=False), 1)
    return h


def main():
    pages = sorted(glob.glob(os.path.join(ROOT, "*.html")) + glob.glob(os.path.join(ROOT, "blog", "*.html")))
    boxed = 0
    for p in pages:
        rel = os.path.relpath(p, ROOT)
        h = open(p, encoding="utf-8").read()
        o = h
        h = h.replace(AUTHOR_OLD, AUTHOR_NEW)
        if rel == "about.html":
            def fix(d):
                d["@id"] = PID
                d.setdefault("image", SITE + "/img/wilfred-square.jpg")
                d["worksFor"] = {"@id": LID} if not isinstance(d.get("worksFor"), dict) else {**d["worksFor"], "@id": LID}
            h = patch_json(h, lambda d: d.get("@type") == "Person", fix)
        if rel == "index.html":
            def fixb(d):
                d["@id"] = BID
                d["employee"] = {"@id": PID}
                if isinstance(d.get("parentOrganization"), dict):
                    d["parentOrganization"]["@id"] = LID
            h = patch_json(h, lambda d: d.get("@type") == "RealEstateAgent", fixb)
            if '"@type": "WebSite"' not in h:
                ws = {"@context": "https://schema.org", "@type": "WebSite", "@id": SITE + "/#website", "url": SITE + "/",
                      "name": "Realtor Advise", "alternateName": "Wilfred Panakkal, UAE Property Advisor",
                      "inLanguage": "en", "publisher": {"@id": PID}, "about": {"@id": BID}}
                h = h.replace("</head>", '<script type="application/ld+json">' + json.dumps(ws, ensure_ascii=False) + "</script>\n</head>", 1)
        # visible author box on article-type pages
        is_article = '"@type": "BlogPosting"' in h or '"@type": "Article"' in h
        if is_article and rel != "blog/index.html":
            R = "../" if rel.startswith("blog/") else ""
            box = BOX.replace("{R}", R)
            h = re.sub(r"<!--author-box-->.*?<!--/author-box-->", "", h, flags=re.S)
            h = h.replace("</main>", box + "\n</main>", 1)
            boxed += 1
        if h != o:
            open(p, "w", encoding="utf-8").write(h)
    print("entity.py: author box on", boxed, "pages")


if __name__ == "__main__":
    main()
