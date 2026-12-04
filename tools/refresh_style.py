#!/usr/bin/env python3
"""One-off refresh: new fonts, headlines in Wilfred's voice, fewer section labels."""
import glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

OLD_PRE = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
NEW_PRE = '<link rel="preconnect" href="https://api.fontshare.com" crossorigin><link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>'
OLD_FONT = '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;600&display=swap" rel="stylesheet">'
NEW_FONT = '<link href="https://api.fontshare.com/v2/css?f[]=gambetta@500,600&display=swap" rel="stylesheet"><link href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap" rel="stylesheet">'

HEADLINES = {
    "UAE property, decided on facts and figures.": "Buy in the UAE with every number in front of you",
    "Your advisor, backed by a licensed brokerage.": "One advisor you can call, backed by Lovino Real Estate",
    "The addresses buyers ask about most.": "The neighbourhoods I get asked about most",
    "Advice first. Property second.": "What I actually do for you",
    "Where your next address could be.": "Life in Dubai and Abu Dhabi",
    "Run the numbers before the viewing.": "Run the numbers before you view anything",
    "Latest guides.": "Fresh from my desk",
    "Common questions, straight answers.": "Questions I answer every week",
    "Hear about new launches first.": "New launches, straight to your WhatsApp",
    "Start with the numbers.": "Start here if you're buying",
    "Wilfred Panakkal, UAE property advisor.": "Hi, I'm Wilfred",
    "From showrooms to skylines.": "From car showrooms to property",
    "Four principles.": "How I work with you",
    "Personal advice, company strength.": "Why I work through Lovino",
    "Let's talk about your next property.": "Tell me what you're looking for",
    "Off-plan, ready or rent.": "Off-plan, ready or rental: what fits you",
    "Tell me what you're looking for.": "Tell me what you need and I'll shortlist it",
    "Buying UAE property from abroad.": "Buying in the UAE while you live abroad",
    "What buyers ask me most.": "What people ask me, country by country",
    "Frequently asked questions.": "The questions that come up most",
    "Dubai and Abu Dhabi, area by area.": "Dubai and Abu Dhabi, neighbourhood by neighbourhood",
    "The developers behind the addresses.": "The UAE's leading developers",
    "Run the numbers yourself.": "Do the maths before you call me",
    "Let's talk property.": "Message me and I'll take it from there",
    "UAE property, explained in facts and figures.": "UAE property, explained in facts and figures",
    "Buying property in Dubai from India.": "Buying property in Dubai from India",
    "Dubai buying costs calculator.": "Dubai buying costs calculator",
    "Golden Visa through property.": "Golden Visa through property",
    "Want this worked out for you?": "Want me to work this out for you?",
}

def strip_heading_periods(html):
    # drop the full stop at the end of h1/h2 text (template tell)
    return re.sub(r'(<h[12][^>]*>)([^<]*?[a-z\)])\.(</h[12]>)', r'\1\2\3', html)

def drop_section_kickers(html):
    # keep the label in the page hero only; remove the gold label above every other section
    parts = html.split('<span class="kicker">')
    if len(parts) <= 2:
        return html
    out = parts[0] + '<span class="kicker">' + parts[1]
    for p in parts[2:]:
        out += re.sub(r'^[^<]*</span>\s*', '', p, count=1)
    return out

files = glob.glob("*.html") + glob.glob("blog/*.html") + ["tools/build_blog.py", "tools/make_guides.py"]
for f in files:
    s = open(f).read(); o = s
    s = s.replace(OLD_PRE, NEW_PRE).replace(OLD_FONT, NEW_FONT)
    for a, b in HEADLINES.items():
        s = s.replace(a, b)
    if f.endswith(".html"):
        s = strip_heading_periods(s)
        if not f.startswith("blog/"):
            s = drop_section_kickers(s)
    if s != o:
        open(f, "w").write(s); print("updated", f)

css = open("css/style.css").read()
css = css.replace('--serif:"Cormorant Garamond",Georgia,"Times New Roman",serif;--sans:Manrope,"Segoe UI",system-ui,sans-serif}',
                  '--serif:"Gambetta",Georgia,"Times New Roman",serif;--sans:"General Sans","Segoe UI",system-ui,sans-serif}')
css = css.replace("Cormorant Garamond + Manrope", "Gambetta + General Sans")
css += """
/* refresh 4 Dec 2026: calmer type, less template feel */
h1{letter-spacing:-.015em;font-weight:500}
h2{letter-spacing:-.01em}
.kicker{letter-spacing:.06em;text-transform:none;font-weight:500;opacity:.9}
.band:nth-of-type(even) h2{max-width:22ch}
"""
open("css/style.css", "w").write(css)
print("css ok")
