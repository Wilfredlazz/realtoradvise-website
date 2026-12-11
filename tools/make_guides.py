#!/usr/bin/env python3
"""Builds the SEO guide pages (India buyers, buying-costs calculator, Golden Visa checker)."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.realtoradvise.com"
tpl = open(os.path.join(ROOT, "international.html")).read()
HEAD_END = tpl.index("<script type=\"application/ld+json\">")
base_head = tpl[:HEAD_END]

def esc(s):
    return s.replace("&", "&amp;").replace('"', "&quot;")

def page(slug, title, desc, img, img_alt, kicker, h1, lead, wa, body, faqs, checked):
    h = base_head
    old_title = re.search(r"<title>(.*?)</title>", h).group(1)
    old_desc = re.search(r'<meta name="description" content="([^"]*)"', h).group(1)
    h = h.replace(old_title, esc(title)).replace(old_desc, esc(desc)).replace("international.html", slug)
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faqs]}
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": h1.rstrip("."), "item": "%s/%s" % (SITE, slug)}]}
    art = {"@context": "https://schema.org", "@type": "Article", "headline": title, "description": desc,
           "dateModified": "2026-12-02", "author": {"@type": "Person", "name": "Wilfred Panakkal", "url": SITE + "/about.html"},
           "publisher": {"@type": "Organization", "name": "Realtor Advise"}, "mainEntityOfPage": "%s/%s" % (SITE, slug)}
    ld = "".join('<script type="application/ld+json">%s</script>\n' % json.dumps(x, ensure_ascii=False) for x in (faq_ld, crumbs, art))
    faq_html = "".join("<details><summary>%s</summary><p>%s</p></details>\n" % (q, a) for q, a in faqs)
    html = h + ld + """</head>
<body data-page="guide">
<main>
<section class="page-hero ph"><img src="img/photos/%s.jpg" alt="%s" fetchpriority="high"><div class="wrap reveal"><span class="kicker">%s</span><h1>%s</h1><p class="lead">%s</p>
<div class="btns"><a class="btn solid" data-wa="%s">Talk to me on WhatsApp</a><a class="btn ghost" href="tools.html">Run the numbers</a></div></div></section>
%s
<section class="band"><div class="wrap">
 <span class="kicker">FAQ</span><h2>The questions that come up most</h2>
 <div class="faq reveal">
%s </div>
 <p class="note" style="margin-top:20px">By Wilfred Panakkal, RERA BRN 99506, Lovino For Realestate Brokerage LLC. %s Rules change, so I confirm current requirements for every client before they commit. This is general information, not legal or tax advice.</p>
</div></section>
<section class="band wine cta-band"><div class="wrap reveal"><h2>Want me to work this out for you?</h2><p class="lead">Tell me your budget, where you live and your timeline. I'll send you a shortlist with the full numbers and talk it through with you in English, Hindi, Malayalam, Tamil or Kannada.</p><div class="btns"><a class="btn solid" data-wa="%s">Message me on WhatsApp</a><a class="btn ghost" href="contact.html">Other ways to reach me</a></div></div></section>
</main>
<script src="js/data.js"></script>
<script src="js/site.js"></script>
</body>
</html>
""" % (img, esc(img_alt), kicker, h1, lead, esc(wa), body, faq_html, checked, esc(wa))
    open(os.path.join(ROOT, slug), "w").write(html)
    print("wrote", slug, len(title), len(desc))

# ---------------------------------------------------------------- India guide
INDIA_FAQ = [
 ("Can Indians buy property in Dubai?", "Yes. Indian citizens can own freehold property in Dubai's designated areas, whether they live in India or in the UAE. A valid passport is enough for registration with the Dubai Land Department, and no UAE residence visa is needed."),
 ("How much money can a resident Indian send abroad to buy property?", "Under the RBI's Liberalised Remittance Scheme, a resident Indian can send up to USD 250,000 per person per financial year, and buying property abroad is a permitted purpose. Family members resident in India can combine their limits for one property."),
 ("Is there TCS when sending money to buy Dubai property?", "Yes, for residents of India. Banks collect 20% TCS on LRS remittances above INR 10 lakh in a financial year. It is tax collected in advance, and you claim it as a credit in your income tax return."),
 ("Do NRIs living in the UAE pay TCS or need the LRS?", "No. An NRI working in the UAE pays from money earned abroad, so the LRS limit and TCS do not apply."),
 ("What does it cost to buy on top of the price?", "The main cost is the 4% Dubai Land Department transfer fee. Add a trustee office fee of AED 4,000 plus VAT for homes of AED 500,000 or more, a title deed fee, and, on resale homes, usually a 2% agency fee plus VAT."),
 ("Can Indians get a mortgage in Dubai?", "Yes. UAE residents and non-residents can borrow from UAE banks, but non-residents usually need a larger down payment and stricter income checks. Terms vary by bank."),
 ("Does Dubai property give Indians a Golden Visa?", "Property worth AED 2 million or more can qualify you to apply for the 10-year UAE Golden Visa, including off-plan and mortgaged homes, subject to the official valuation and current documents."),
]
INDIA_BODY = """<section class="band"><div class="wrap">
 <span class="kicker">Quick answer</span>
 <h2>Yes, and it can be done without leaving India.</h2>
 <p class="lead">Indian citizens can own freehold property in Dubai with just a passport. Residents of India send funds under the RBI's Liberalised Remittance Scheme, up to USD 250,000 per person a year, with 20% TCS above INR 10 lakh that counts as tax already paid. NRIs in the UAE pay from income earned abroad.</p>
</div></section>

<section class="band"><div class="wrap">
 <span class="kicker">Your situation</span>
 <h2>Resident in India or NRI in the Gulf?</h2>
 <div class="grid2 reveal">
  <div class="card"><h3>Living in India</h3><ul>
   <li><strong>LRS limit:</strong> up to USD 250,000 per person per financial year (April to March). Buying property abroad is a permitted purpose, and family members resident in India can pool their limits for one property.</li>
   <li><strong>TCS:</strong> your bank collects 20% on LRS remittances above INR 10 lakh in the year. It is credited against your income tax, so it is not a cost you lose.</li>
   <li><strong>Reporting:</strong> list the Dubai home in Schedule FA of your income tax return every year you hold it.</li></ul></div>
  <div class="card"><h3>NRI living in the UAE or GCC</h3><ul>
   <li><strong>No LRS, no TCS:</strong> you pay from money earned and held abroad.</li>
   <li><strong>Funds in India:</strong> money in an NRO account can be sent abroad up to USD 1 million per financial year, under RBI conditions.</li>
   <li><strong>Mortgage:</strong> as a UAE resident you can borrow from UAE banks on resident terms.</li></ul></div>
 </div>
 <p class="note" style="margin-top:16px">Indian rules as published by the RBI and the Income Tax Department. Have your chartered accountant confirm your own case before you send money.</p>
</div></section>

<section class="band"><div class="wrap">
 <span class="kicker">Step by step</span>
 <h2>How to buy property in Dubai from India.</h2>
 <ol class="steps reveal">
  <li><h3>Brief and shortlist</h3><p>A video call on your budget, goal (rental income, Golden Visa, a future home) and timeline, in the language you are most comfortable with. I send three to five options with price per sq ft, payment plan and expected yield.</p></li>
  <li><h3>Reserve and sign</h3><p>Off-plan reservations and sale and purchase agreements are signed digitally. For ready homes, a Power of Attorney or Dubai Land Department remote services cover the transfer.</p></li>
  <li><h3>Send the funds</h3><p>Residents of India remit through their bank under the LRS. Off-plan instalments go straight into the project's regulated escrow account, never to a personal account.</p></li>
  <li><h3>Register your ownership</h3><p>Off-plan homes are registered on the DLD's Oqood system; ready homes get a title deed in your name. A passport is enough. No residency is needed.</p></li>
 </ol>
</div></section>

<section class="band"><div class="wrap">
 <span class="kicker">Costs</span>
 <h2>What it costs on top of the price.</h2>
 <ul class="reveal">
  <li><strong>Dubai Land Department fee:</strong> 4% of the price. On an AED 2 million home that is AED 80,000.</li>
  <li><strong>Trustee office fee:</strong> AED 4,000 plus VAT for homes of AED 500,000 or more (AED 2,000 plus VAT below that).</li>
  <li><strong>Title deed:</strong> AED 250 for a ready home.</li>
  <li><strong>Agency fee:</strong> usually 2% plus VAT on resale homes. Off-plan bought from the developer normally has no buyer agency fee.</li>
  <li><strong>Mortgage, if any:</strong> 0.25% of the loan to register it, plus a bank valuation.</li>
 </ul>
 <p>Work out your own figure in the <a href="dubai-property-buying-costs-calculator.html">Dubai property fees calculator</a>, or see whether your budget reaches the <a href="golden-visa-property-dubai.html">Golden Visa through property</a>.</p>
</div></section>

<section class="band"><div class="wrap">
 <span class="kicker">Why buyers from India talk to me</span>
 <h2>Advice in your language, numbers in black and white.</h2>
 <p class="lead">I have worked with UAE buyers for more than 16 years and advise in English, Hindi, Malayalam, Tamil and Kannada. Many of my clients are families from Kerala, Karnataka, Tamil Nadu, Telangana and Maharashtra, and NRIs across the Gulf. I work with the UAE's leading developers through Lovino Real Estate, and every option comes with the full cost, the payment plan and the expected rent.</p>
 <p>Start with the <a href="areas.html">Dubai and Abu Dhabi area guide</a> or the <a href="developers.html">developer guide</a>.</p>
</div></section>
"""
page("buy-property-in-dubai-from-india.html",
     "How to Buy Property in Dubai from India: 2026 Guide",
     "How Indians and NRIs buy Dubai property: the LRS limit, 20% TCS, documents, the 4% DLD fee and the AED 2M Golden Visa, with advice in Malayalam, Hindi and Tamil.",
     "abroad", "View of a city from an aeroplane window", "Buyers from India and NRIs", "Buying property in Dubai from India",
     "Clear rules for residents of India and NRIs in the Gulf: how to send the money, what it costs, and how to register your home without leaving India.",
     "Hi Wilfred, I'm from India and would like to buy property in Dubai.", INDIA_BODY, INDIA_FAQ,
     "Facts checked December 2026 against RBI, Income Tax Department, Dubai Land Department and bank TCS schedules.")

# ---------------------------------------------------------------- Costs calculator
COST_FAQ = [
 ("How much are the fees when buying property in Dubai?", "Most buyers should budget around 6% to 8% on top of the price. The 4% Dubai Land Department fee is the largest part; trustee, title deed, agency and mortgage fees make up the rest."),
 ("What is the DLD fee in Dubai?", "The Dubai Land Department transfer fee is 4% of the property value, paid once when ownership is registered. It is usually paid by the buyer."),
 ("How much is the trustee fee in Dubai?", "AED 4,000 plus VAT for properties of AED 500,000 or more, and AED 2,000 plus VAT below that."),
 ("What does it cost to register a mortgage in Dubai?", "The Dubai Land Department charges 0.25% of the loan amount plus a small admin fee. The bank also charges for a valuation, usually a few thousand dirhams."),
 ("Do off-plan buyers pay the same fees?", "Off-plan buyers pay the 4% DLD fee when the unit is registered on Oqood, and there is normally no agency fee when buying from the developer. Some developers cover part or all of the DLD fee in launch offers."),
]
COST_BODY = """<section class="band"><div class="wrap">
 <span class="kicker">Calculator</span>
 <h2>Your buying costs in Dubai.</h2>
 <div class="calc reveal" data-calc="cost"><div class="in">
  <div class="slider"><div class="lbl"><label for="c-price">Property price</label><output for="c-price"></output></div><input type="range" id="c-price" min="300000" max="20000000" step="50000" value="2000000" data-u="aed"></div>
  <div class="slider"><div class="lbl"><label for="c-ltv">Mortgage (share of the price)</label><output for="c-ltv"></output></div><input type="range" id="c-ltv" min="0" max="80" step="5" value="0" data-u="%"></div>
  <div class="slider"><div class="lbl"><label for="c-agency">Agency fee (0% for off-plan from the developer)</label><output for="c-agency"></output></div><input type="range" id="c-agency" min="0" max="2" step="0.5" value="2" data-u="%"></div>
 </div><div class="out"><span>Fees on top of the price</span><div class="big" id="c-out"></div><span class="note" id="c-pct" style="color:#e2cfc0"></span>
  <dl><dt>DLD transfer fee (4%)</dt><dd id="c-dld"></dd><dt>Trustee office fee (incl. VAT)</dt><dd id="c-trustee"></dd><dt>Title deed</dt><dd id="c-deed"></dd><dt>Agency fee (incl. VAT)</dt><dd id="c-agency-o"></dd><dt>Mortgage registration (0.25% + AED 290)</dt><dd id="c-mort"></dd><dt>Bank valuation (estimate)</dt><dd id="c-val"></dd><dt>Cash you need at purchase</dt><dd id="c-cash"></dd></dl>
 </div></div>
 <p class="note" style="margin-top:16px">Estimates for a Dubai purchase. Small administration charges are not included, and bank fees vary. I confirm the exact figures for any unit you are considering.</p>
</div></section>

<section class="band"><div class="wrap">
 <span class="kicker">The fees explained</span>
 <h2>What each fee is.</h2>
 <ul class="reveal">
  <li><strong>DLD transfer fee, 4%:</strong> paid once to the Dubai Land Department when ownership is registered. It has been 4% since 2013. <a href="blog/dubai-dld-4-percent-fee-explained.html">Read the full explainer</a>.</li>
  <li><strong>Trustee office fee:</strong> the registration trustee processes the transfer: AED 4,000 plus VAT from AED 500,000, AED 2,000 plus VAT below.</li>
  <li><strong>Title deed:</strong> AED 250 for the electronic title deed on a ready home.</li>
  <li><strong>Agency fee:</strong> usually 2% plus VAT on resale homes; normally nothing on off-plan bought from the developer.</li>
  <li><strong>Mortgage registration:</strong> 0.25% of the loan plus about AED 290, and a bank valuation of a few thousand dirhams.</li>
 </ul>
 <p>Buying from India? See <a href="buy-property-in-dubai-from-india.html">how to send the funds and the TCS rules</a>. Close to AED 2 million? Check the <a href="golden-visa-property-dubai.html">Golden Visa through property</a>. For monthly payments and rental yield, use the <a href="tools.html">mortgage and ROI calculators</a>.</p>
</div></section>
"""
page("dubai-property-buying-costs-calculator.html",
     "Dubai Property Buying Costs Calculator: DLD Fee & More",
     "Free calculator for the full cost of buying property in Dubai: the 4% DLD fee, trustee and title deed fees, agency and mortgage registration. Updated for 2026.",
     "keys", "House keys on a table", "Free calculator", "Dubai property fees calculator",
     "Move the sliders to see every fee on a Dubai purchase, and the cash you need on the day, before you commit.",
     "Hi Wilfred, please confirm the full buying costs for a property I'm considering.", COST_BODY, COST_FAQ,
     "Fees checked December 2026 against Dubai Land Department schedules and published fee guides.")

# ---------------------------------------------------------------- Golden Visa checker
GV_FAQ = [
 ("How much property do I need to buy for a UAE Golden Visa?", "Property worth AED 2 million or more, based on the official valuation, can qualify you to apply for the 10-year Golden Visa. Several properties can be combined to reach the threshold."),
 ("Can I get a Golden Visa with an off-plan property?", "Yes, when it is bought from an approved developer, registered with the Dubai Land Department, and its value meets the AED 2 million threshold."),
 ("Can I get a Golden Visa with a mortgaged property?", "Yes. A property worth AED 2 million can qualify whether or not it is mortgaged, subject to the current documents, such as a bank letter."),
 ("What if my property is worth less than AED 2 million?", "Dubai also offers a 2-year property investor visa. Sole owners can qualify with any property value, and joint owners need a share of at least AED 400,000 each."),
 ("Who can I sponsor on a property Golden Visa?", "Golden Visa holders can sponsor their spouse and children, and the 10-year visa is renewable."),
]
GV_BODY = """<section class="band"><div class="wrap">
 <span class="kicker">Eligibility checker</span>
 <h2>Does your property reach the Golden Visa?</h2>
 <div class="calc reveal" data-calc="gv"><div class="in">
  <div class="slider"><div class="lbl"><label for="g-value">Property value (all your UAE properties combined)</label><output for="g-value"></output></div><input type="range" id="g-value" min="500000" max="10000000" step="50000" value="2000000" data-u="aed"></div>
  <div class="slider"><div class="lbl"><label for="g-share">Your ownership share</label><output for="g-share"></output></div><input type="range" id="g-share" min="10" max="100" step="5" value="100" data-u="%"></div>
 </div><div class="out"><span>Result</span><div class="big" id="g-out" style="font-size:1.6em"></div>
  <dl><dt>Value of your share</dt><dd id="g-mine"></dd></dl><p class="note" id="g-note" style="color:#e2cfc0"></p>
 </div></div>
 <p class="note" style="margin-top:16px">An indication only. The official valuation decides eligibility, and GDRFA and the Dubai Land Department decide every application.</p>
</div></section>

<section class="band"><div class="wrap">
 <span class="kicker">The rules</span>
 <h2>How the AED 2 million rule works.</h2>
 <ul class="reveal">
  <li><strong>Ready homes</strong> are the most straightforward route.</li>
  <li><strong>Off-plan homes</strong> count when bought from approved developers and registered with the DLD.</li>
  <li><strong>Mortgaged homes</strong> can qualify; the bank confirms your position.</li>
  <li><strong>Several properties</strong> can be combined to reach AED 2 million.</li>
  <li><strong>Joint owners</strong> are assessed on each person's share.</li>
  <li><strong>Below AED 2 million</strong>, the 2-year property investor visa is open to sole owners at any value, and to joint owners with at least AED 400,000 each.</li>
 </ul>
 <p>Buying close to the line? The official valuation matters more than the agreed price, so I check it before you commit. More detail in <a href="blog/uae-golden-visa-property-aed-2-million.html">the AED 2 million rule explained</a>, and the full cost of a purchase in the <a href="dubai-property-buying-costs-calculator.html">property fees calculator</a>. Buying from India? Read <a href="buy-property-in-dubai-from-india.html">how to send the funds</a>.</p>
</div></section>
"""
page("golden-visa-property-dubai.html",
     "UAE Golden Visa Through Property: Eligibility Checker",
     "Check if your Dubai property qualifies for the 10-year UAE Golden Visa: the AED 2 million rule, off-plan and mortgaged homes, joint owners and the 2-year visa.",
     "downtown", "Downtown Dubai skyline", "Residency through property", "Golden Visa through property",
     "A home worth AED 2 million or more can open 10-year UAE residency for you and your family. Check where your budget lands.",
     "Hi Wilfred, I'd like to check Golden Visa eligibility for my budget.", GV_BODY, GV_FAQ,
     "Rules checked December 2026 against Dubai Land Department and published Golden Visa guidance.")
