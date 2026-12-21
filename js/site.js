{
/* Google Analytics 4 — set the Measurement ID (G-XXXXXXX) to switch tracking on */
const GA_ID = 'G-LTVSV30V09';
window.dataLayer = window.dataLayer || [];
window.gtag = function(){ dataLayer.push(arguments); };
if (GA_ID) {
 const gs = document.createElement('script'); gs.async = true; gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.append(gs);
 gtag('js', new Date()); gtag('config', GA_ID);
}
const track = (name, params) => { try { if (GA_ID) gtag('event', name, params || {}); } catch (e) {} };
const WA = '971568819090';
const BOOK = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3_j5x3W1wmt8LLPI1LezE0pqrfmX5Bz6S-zNk8TzhwfWFymo6XVlCZJ9FYoehlpksOkzVG9VMe'; // Google Calendar booking page (free consultation, Google Meet)
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
/* 13 Dec 2026: one natural line instead of a blank form, so visitors actually press send */
const quickMsg = () => { const h = document.querySelector('h1'); const topic = h ? h.textContent.replace(/\s+/g, ' ').trim().slice(0, 70) : ''; return 'Hi Wilfred, I found you on realtoradvise.com' + (topic && !/wilfred/i.test(topic) ? ' (reading: ' + topic + ')' : '') + '. Can you help me with UAE property?'; };
const page = document.body.dataset.page || '';
const R = document.body.dataset.root || '';
const mono = '<img class="mono" src="' + R + 'img/brand/r-mark.png" alt="" width="53" height="44" decoding="async">';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1a1410" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.2-.2-.2-.4-.3Z"/></svg>';
const links = [['index.html','Home','home'],['about.html','About','about'],['properties.html','Properties','properties'],['areas.html','Areas','areas'],['developers.html','Developers','developers'],['tools.html','Tools','tools'],['blog/index.html','Insights','blog'],['contact.html','Contact','contact']];

if (!document.querySelector('link[rel=icon]')) { const fi = document.createElement('link'); fi.rel = 'icon'; fi.href = R + 'favicon.svg'; document.head.append(fi); }
const header = document.createElement('header');
header.className = 'top';
const coin = '<span class="logo3d" aria-hidden="true"><span class="coin">' + [6,5,4,3,2,1].map(z => '<span class="face sl" style="transform:translateZ(-' + z + 'px)">' + mono + '</span>').join('') + '<span class="face front">' + mono + '</span></span><span class="sheen"></span></span>';
header.innerHTML = '<div class="wrap"><a class="brand" href="' + R + 'index.html">' + coin + '<span class="wm"><img src="' + R + 'img/brand/wordmark.png" alt="Realtor Advise" width="160" height="34" decoding="async"><small>Wilfred Panakkal · Lovino</small></span></a>'
 + '<nav class="nav" id="nav" aria-label="Main">' + links.map(l => '<a href="' + R + l[0] + '"' + (l[2] === page ? ' aria-current="page"' : '') + '>' + l[1] + '</a>').join('') + '</nav>'
 + '<a class="btn solid cta" href="' + waLink('Hi Wilfred, I would like a free consultation about UAE property.') + '" target="_blank" rel="noopener">Free consultation</a>'
 + '<button class="menu" id="menu" aria-label="Open menu" aria-expanded="false" aria-controls="nav">☰</button></div>';
document.body.prepend(header);

/* market pulse ticker: slim bar above the header on every page, fed by data/market.json */
fetch(R + 'data/market.json').then(r => r.ok ? r.json() : null).then(d => {
 if (!d || !d.items || !d.items.length) return;
 const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const row = d.items.map(i => '<a class="tk" href="' + esc(i.url) + '" target="_blank" rel="noopener nofollow" title="Source: ' + esc(i.source) + ' (' + esc(i.period) + ')"><em class="tk-place">' + esc(i.place) + '</em><b>' + esc(i.figure) + '</b> ' + esc(i.text) + ' <small>' + esc(i.period) + ' · ' + esc(i.source) + '</small></a>').join('');
 const bar = document.createElement('div');
 bar.className = 'ticker'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'UAE property market figures');
 bar.innerHTML = '<div class="tk-head">UAE market pulse</div><div class="tk-view"><div class="tk-track">' + row + '<span class="tk-dup" aria-hidden="true">' + row + '</span></div></div>';
 document.body.prepend(bar);
}).catch(() => {});

const yr = new Date().getFullYear();
const footer = document.createElement('footer');
footer.innerHTML = '<div class="wrap"><div class="fgrid">'
 + '<div><a class="flogo" href="' + R + 'index.html"><img src="' + R + 'img/brand/logo.webp" alt="Realtor Advise by Wilfred Panakkal" width="300" height="156" loading="lazy" decoding="async"></a><p style="margin-top:14px">The personal advisory brand of Wilfred Panakkal, Business Development Partner at <a href="https://www.lovinorealestate.com" target="_blank" rel="noopener">Lovino Real Estate</a>. Facts and figures for buying, selling and investing in UAE property.</p></div>'
 + '<div><h4>Explore</h4><ul>' + links.slice(1).map(l => '<li><a href="' + R + l[0] + '">' + l[1] + '</a></li>').join('') + '<li><a href="' + R + 'international.html">Buying from abroad</a></li></ul></div>'
 + '<div><h4>Guides</h4><ul><li><a href="' + R + 'buy-property-in-dubai-from-india.html">Buy in Dubai from India</a></li><li><a href="' + R + 'dubai-property-buying-costs-calculator.html">Buying costs calculator</a></li><li><a href="' + R + 'tools.html#payplan">Off-plan payment plan calculator</a></li><li><a href="' + R + 'uae-off-plan-pipeline.html">UAE off-plan pipeline</a></li><li><a href="' + R + 'dubai-price-per-sq-ft-service-charge-calculator.html">Price per sq ft &amp; service charges</a></li><li><a href="' + R + 'golden-visa-property-dubai.html">Golden Visa through property</a></li></ul></div>'
 + '<div><h4>Follow</h4><ul><li><a href="https://www.instagram.com/realtoradvise/" target="_blank" rel="noopener">Instagram · @realtoradvise</a></li><li><a href="https://www.facebook.com/Realtoradvise/" target="_blank" rel="noopener">Facebook · Realtor Advise</a></li><li><a href="https://x.com/realtor_advise" target="_blank" rel="noopener">X · @realtor_advise</a></li><li><a href="https://www.youtube.com/@realtoradvise" target="_blank" rel="noopener">YouTube · Realtor Advise</a></li><li><a href="https://www.linkedin.com/in/wilfredpanakkal/" target="_blank" rel="noopener">LinkedIn · Wilfred Panakkal</a></li><li><a href="https://www.tiktok.com/@realtoradvise" target="_blank" rel="noopener">TikTok · @realtoradvise</a></li><li><a href="https://www.lovinorealestate.com" target="_blank" rel="noopener">lovinorealestate.com</a></li></ul></div>'
 + '<div><h4>Contact</h4><ul><li><a href="' + waLink('Hi Wilfred') + '" target="_blank" rel="noopener">WhatsApp +971 56 881 9090</a></li><li><a href="mailto:wilfred@lovinorealestate.com">wilfred@lovinorealestate.com</a></li><li>Dubai: Office 908, Apricot Tower, Dubai Silicon Oasis</li><li>Office <a href="tel:+97142358433">+971 4 235 8433</a> · <a href="tel:+97143357651">+971 4 335 7651</a></li><li>Abu Dhabi: Office 1202, ADCP Tower B, Electra</li><li>Office <a href="tel:+97125846522">+971 2 584 6522</a></li></ul></div>'
 + '</div><div class="legal"><span>Wilfred Panakkal · RERA broker BRN 99506 · Lovino For Realestate Brokerage LLC, RERA ORN 34526</span><span>© ' + yr + ' Realtor Advise. Figures on this site are illustrative, not financial advice.</span></div></div>';
document.body.append(footer);

const fl = document.createElement('a');
fl.className = 'wa-float'; fl.href = waLink(quickMsg()); fl.target = '_blank'; fl.rel = 'noopener';
fl.setAttribute('aria-label', 'Chat on WhatsApp'); fl.innerHTML = waIcon;
document.body.append(fl);

const menu = document.getElementById('menu'), nav = document.getElementById('nav');
menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });

const QUAL = ''; /* 13 Dec 2026: blank form lines removed from WhatsApp prefills */
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href*="uae-off-plan-pipeline"]'); if (a) track('pipeline_click', { from_page: location.pathname, link_place: a.classList.contains('ph-data') ? 'gold_link' : (a.closest('footer') ? 'footer' : 'card') }); });
document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa + QUAL); a.target = '_blank'; a.rel = 'noopener'; });

const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* brand film: loads only when scrolled into view, plays muted, sound on request, rests on the logo */
document.querySelectorAll('video.bfv').forEach(v => {
 const btn = v.parentElement.querySelector('.snd'), lb = btn && btn.querySelector('.lb');
 const REST = 13;
 const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const load = () => { if (!v.src) { v.src = v.dataset.src; } };
 const setBtn = () => { if (!btn) return; btn.setAttribute('aria-pressed', !v.muted && !v.paused); lb.textContent = (!v.muted && !v.paused) ? 'Sound off' : 'Play with sound'; };
 v.addEventListener('ended', () => { v.currentTime = REST; v.pause(); setBtn(); });
 v.addEventListener('pause', setBtn); v.addEventListener('play', setBtn);
 if (btn) btn.addEventListener('click', () => {
  load();
  if (!v.muted && !v.paused) { v.muted = true; setBtn(); return; }
  v.muted = false; if (v.ended || v.currentTime >= REST) v.currentTime = 0;
  v.play().catch(() => {}); track('brand_film_sound', {});
 });
 if (still || !('IntersectionObserver' in window)) { setBtn(); return; }
 let played = false;
 new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && e.intersectionRatio >= .5) { load(); if (!played) { played = true; v.play().catch(() => {}); } else if (v.currentTime > 0 && v.currentTime < REST) v.play().catch(() => {}); }
  else if (!v.paused) v.pause();
 }), { threshold: [0, .5] }).observe(v);
 setBtn();
});

/* tabs */
document.querySelectorAll('.tabs').forEach(tl => {
 const btns = [...tl.querySelectorAll('button')];
 const show = id => btns.forEach(b => { const on = b.dataset.tab === id; b.setAttribute('aria-selected', on); document.getElementById(b.dataset.tab).hidden = !on; });
 btns.forEach(b => b.addEventListener('click', () => { show(b.dataset.tab); history.replaceState(null, '', '#' + b.dataset.tab); if (tl.classList.contains('tool-grid') && innerWidth < 900) document.getElementById(b.dataset.tab).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
 const h = location.hash.slice(1); show(btns.some(b => b.dataset.tab === h) ? h : btns[0].dataset.tab);
});

/* forms → WhatsApp message (no server, no cost) */
document.querySelectorAll('form[data-wa-form]').forEach(f => f.addEventListener('submit', e => {
 e.preventDefault();
 const lines = [f.dataset.waForm];
 [...f.elements].forEach(el => { if (el.name && el.value.trim()) lines.push(el.name + ': ' + el.value.trim()); });
 const url = waLink(lines.join('\n'));
 const box = f.querySelector('.sent');
 box.innerHTML = 'Your message is ready. <a href="' + url + '" target="_blank" rel="noopener">Open WhatsApp to send it →</a>';
 box.classList.add('on');
 try { window.open(url, '_blank', 'noopener'); } catch (err) {}
}));

/* currency picker (6 Dec 2026): amounts are worked out in AED, then shown in the visitor's currency.
   USD, SAR, QAR, OMR and BHD use their fixed pegs; the others use a daily rate, with built-in rates as a fallback. */
const CUR = {
 AED: { s: 'AED ', n: 'UAE dirham', r: 1 },
 INR: { s: '₹', n: 'Indian rupee', r: 25.3155 },
 USD: { s: 'US$', n: 'US dollar', r: 1 / 3.6725, peg: 1 },
 GBP: { s: '£', n: 'British pound', r: 0.207836 },
 EUR: { s: '€', n: 'Euro', r: 0.248716 },
 SAR: { s: 'SAR ', n: 'Saudi riyal', r: 3.75 / 3.6725, peg: 1 },
 QAR: { s: 'QAR ', n: 'Qatari riyal', r: 3.64 / 3.6725, peg: 1 },
 KWD: { s: 'KWD ', n: 'Kuwaiti dinar', r: 0.0850564 },
 OMR: { s: 'OMR ', n: 'Omani rial', r: 0.3845 / 3.6725, peg: 1 },
 BHD: { s: 'BHD ', n: 'Bahraini dinar', r: 0.376 / 3.6725, peg: 1 },
 SGD: { s: 'S$', n: 'Singapore dollar', r: 0.351347 },
 CAD: { s: 'C$', n: 'Canadian dollar', r: 0.388373 },
 AUD: { s: 'A$', n: 'Australian dollar', r: 0.409336 }
};
let fxDate = '29 Nov 2026';
const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const guessCur = () => {
 let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
 const m = { 'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Asia/Riyadh': 'SAR', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD', 'Asia/Muscat': 'OMR', 'Asia/Bahrain': 'BHD', 'Europe/London': 'GBP', 'Asia/Singapore': 'SGD', 'America/Toronto': 'CAD', 'America/Vancouver': 'CAD', 'America/Edmonton': 'CAD', 'America/Winnipeg': 'CAD', 'America/Halifax': 'CAD' };
 if (m[tz]) return m[tz];
 if (tz.startsWith('Australia/')) return 'AUD';
 if (tz.startsWith('America/')) return 'USD';
 if (tz.startsWith('Europe/')) return 'EUR';
 return 'AED';
};
let cur = CUR[store.get('ra_cur')] ? store.get('ra_cur') : guessCur();
const money = (n, code, plain) => {
 code = code || cur; const c = CUR[code]; const v = n * c.r; const sym = plain ? code + ' ' : c.s;
 if (code === 'INR' && Math.abs(v) >= 1e5) { const cr = Math.abs(v) >= 1e7; return sym + (v / (cr ? 1e7 : 1e5)).toFixed(2) + (cr ? ' crore' : ' lakh'); }
 if (code === 'INR') return sym + Math.round(v).toLocaleString('en-IN');
 return sym + Math.round(v).toLocaleString('en-US');
};
const calcRuns = [];
const fxNote = () => cur === 'AED' ? 'Amounts in UAE dirhams (AED). Government and bank fees are paid in AED.'
 : 'Converted to ' + CUR[cur].n + 's at ' + (CUR[cur].peg ? 'the fixed rate' : 'an indicative rate (' + fxDate + ')') + ': AED 1 = ' + cur + ' ' + CUR[cur].r.toFixed(cur === 'INR' ? 2 : 4) + '. Fees are paid in AED.';
const setCur = code => { cur = code; store.set('ra_cur', code); document.querySelectorAll('select.cur-pick').forEach(s => s.value = code); calcRuns.forEach(f => f()); track('currency_change', { currency: code }); };
const fxUrls = ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/aed.json'];
const loadFx = (i = 0) => { if (i >= fxUrls.length) return; fetch(fxUrls[i]).then(r => r.ok ? r.json() : Promise.reject()).then(d => {
 const r = d && d.aed; if (!r) throw 0;
 Object.keys(CUR).forEach(k => { const x = r[k.toLowerCase()]; if (!CUR[k].peg && k !== 'AED' && x > 0) CUR[k].r = x; });
 if (d.date) { const dt = new Date(d.date + 'T00:00:00Z'); if (!isNaN(dt)) fxDate = dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); }
 calcRuns.forEach(f => f());
}).catch(() => loadFx(i + 1)); };

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const mIdx = v => { const m = /^(\d{4})-(\d{2})/.exec(v || ''); return m ? +m[1] * 12 + (+m[2] - 1) : null; };
const dDay = v => { const m = /^\d{4}-\d{2}-(\d{2})$/.exec(v || ''); return m ? +m[1] : 1; };
const dim = i => new Date(Date.UTC(Math.floor(i / 12), i % 12 + 1, 0)).getUTCDate();
const cDay = (i, d) => Math.min(d || 1, dim(i));
const mVal = (i, d) => Math.floor(i / 12) + '-' + String(i % 12 + 1).padStart(2, '0') + '-' + String(cDay(i, d)).padStart(2, '0');
const mTxt = (i, d) => (d ? cDay(i, d) + ' ' : '') + MON[i % 12] + ' ' + Math.floor(i / 12);
const FREQ = { 1: 'monthly', 3: 'quarterly', 6: 'every 6 months', 12: 'annual' };
/* calculators */
const aed = n => money(n, 'AED') + (cur !== 'AED' && n ? ' <span class="fx2">≈ ' + money(n) + '</span>' : '');
const aedText = n => money(n, 'AED') + (cur !== 'AED' && n ? ' (≈ ' + money(n) + ')' : '');
const pct = n => (isFinite(n) ? n.toFixed(1) : '0.0') + '%';
document.querySelectorAll('.calc').forEach(c => {
 const ins = [...c.querySelectorAll('input[type=range]')];
 const v = id => +c.querySelector('#' + id).value;
 const set = (id, t) => { const el = c.querySelector('#' + id); if (el) el.innerHTML = t; };
 const fmt = el => { const o = el.parentElement.querySelector('output'); const u = el.dataset.u; o.textContent = u === 'aed' ? money(+el.value, 'AED') : u === '%' ? el.value + '%' : el.value + (u ? ' ' + u : ''); };
 const run = () => {
  ins.forEach(fmt);
  const k = c.dataset.calc;
  if (k === 'mortgage') {
   const P = v('m-price'), dp = v('m-down') / 100, yrs = v('m-term'), r = v('m-rate') / 1200, n = yrs * 12;
   const L = P * (1 - dp), m = r ? L * r / (1 - (1 + r) ** -n) : L / n, tot = m * n, int = tot - L;
   set('m-out', aed(m)); set('m-loan', aed(L)); set('m-int', aed(int)); set('m-total', aed(tot + P * dp)); set('m-cash', aed(P * dp + P * .04));
   const pp = tot ? L / tot * 100 : 100; c.querySelector('#m-split').innerHTML = '<i style="width:' + pp + '%"></i><i style="width:' + (100 - pp) + '%"></i>';
  }
  if (k === 'roi') {
   const P = v('r-price'), costs = P * v('r-costs') / 100, rent = v('r-rent'), exp = v('r-exp'), vac = v('r-vac') / 100;
   const net = rent * (1 - vac) - exp, inv = P + costs;
   set('r-out', pct(net / inv * 100)); set('r-gross', pct(rent / P * 100)); set('r-net', aed(net)); set('r-inv', aed(inv)); set('r-pay', net > 0 ? (inv / net).toFixed(1) + ' years' : '—');
  }
  if (k === 'roe') {
   const P = v('e-price'), paid = P * v('e-paid') / 100, dld = P * .04, g = v('e-growth') / 100, yrs = v('e-years');
   const sale = P * (1 + g) ** yrs, profit = sale - P, eq = paid + dld, roe = (profit - dld) / eq * 100;
   set('e-out', pct(roe)); set('e-sale', aed(sale)); set('e-profit', aed(profit - dld)); set('e-eq', aed(eq)); set('e-yr', pct(yrs ? roe / yrs : 0));
  }
  if (k === 'cost') {
   const P = v('c-price'), ltv = v('c-ltv') / 100, ag = v('c-agency') / 100, L = P * ltv;
   const dld = P * .04, trustee = (P >= 500000 ? 4000 : 2000) * 1.05, deed = 250, agency = P * ag * 1.05;
   const mort = L > 0 ? L * .0025 + 290 : 0, val = L > 0 ? 3000 : 0, fees = dld + trustee + deed + agency + mort + val;
   set('c-out', aed(fees)); set('c-pct', pct(fees / P * 100) + ' of the price'); set('c-dld', aed(dld)); set('c-trustee', aed(trustee)); set('c-deed', aed(deed));
   set('c-agency-o', aed(agency)); set('c-mort', aed(mort)); set('c-val', aed(val)); set('c-cash', aed(P - L + fees));
  }
  if (k === 'gv') {
   const P = v('g-value'), sh = v('g-share') / 100, mine = P * sh;
   set('g-mine', aed(mine));
   if (mine >= 2000000) { set('g-out', 'Golden Visa range'); set('g-note', 'Your share is AED 2 million or more, so you can apply for the 10-year Golden Visa, subject to the official valuation and current documents.'); }
   else if (sh >= 1 || mine >= 400000) { set('g-out', '2-year investor visa range'); set('g-note', 'Below AED 2 million you may still qualify for the 2-year property investor visa. You need ' + aedText(2000000 - mine) + ' more in property value for the Golden Visa.'); }
   else { set('g-out', 'Below the visa thresholds'); set('g-note', 'Joint owners need a share of at least AED 400,000 for the 2-year investor visa, and AED 2 million for the Golden Visa.'); }
  }
  if (k === 'plan') runPlan(c, set);
  if (k === 'pipe') runPipe(c, set);
  if (k === 'psf') {
   const P = v('q-price'), raw = v('q-size'), ft = c.querySelector('#q-unit').value === 'm' ? raw * 10.7639 : raw, comp = v('q-comp');
   const psf = ft > 0 ? P / ft : 0;
   set('q-out', ft > 0 ? aed(psf) : '—'); set('q-sqm', ft > 0 ? aed(psf * 10.7639) : '—');
   set('q-sz', ft > 0 ? Math.round(ft).toLocaleString('en-US') + ' sq ft / ' + Math.round(ft / 10.7639).toLocaleString('en-US') + ' sq m' : '—');
   if (comp > 0 && ft > 0) { const d = (psf / comp - 1) * 100; set('q-vs', Math.abs(d) < 0.5 ? 'In line with the comparable ' + money(comp, 'AED') + ' per sq ft' : Math.abs(d).toFixed(1) + '% ' + (d < 0 ? 'below' : 'above') + ' the comparable ' + money(comp, 'AED') + ' per sq ft'); set('q-val', aed(comp * ft)); }
   else { set('q-vs', 'Add a comparable price per sq ft to compare'); set('q-val', '—'); }
  }
  if (k === 'sc') {
   const A = v('s-size'), r = v('s-rate'), cool = v('s-cool'), rent = v('s-rent'), yr = A * r, tot = yr + cool;
   set('s-out', aed(yr)); set('s-q', 'AED ' + (+r.toFixed(2)) + ' per sq ft × ' + Math.round(A).toLocaleString('en-US') + ' sq ft');
   set('s-qtr', aed(yr / 4)); set('s-mon', aed(yr / 12)); set('s-tot', cool > 0 ? aed(tot) : '—');
   set('s-pct', rent > 0 ? (tot / rent * 100).toFixed(1) + '%' : 'Add the annual rent'); set('s-net', rent > 0 ? aed(rent - tot) : '—');
  }
 };
 // currency picker, rate note, PDF download and "check it with Wilfred" button
 const inBox = c.querySelector('.in'), outBox = c.querySelector('.out');
 if (inBox && outBox) {
  const bar = document.createElement('div'); bar.className = 'cur-bar';
  bar.innerHTML = '<label>Show results in <select class="cur-pick" aria-label="Currency">' + Object.keys(CUR).map(k => '<option value="' + k + '">' + k + ' · ' + CUR[k].n + '</option>').join('') + '</select></label>';
  outBox.prepend(bar);
  const sel = bar.querySelector('select'); sel.value = cur; sel.addEventListener('change', () => setCur(sel.value));
  const note = document.createElement('p'); note.className = 'fx-note'; outBox.append(note);
  const acts = document.createElement('div'); acts.className = 'calc-acts';
  acts.innerHTML = '<button type="button" class="btn solid pdf-btn">Download as PDF</button><a class="btn ghost book-btn" href="' + BOOK + '" target="_blank" rel="noopener">Book a video call</a><a class="btn ghost wa-check" target="_blank" rel="noopener">Get Wilfred to check this</a>';
  outBox.append(acts);
  acts.querySelector('.pdf-btn').addEventListener('click', () => makePdf(c));
  const wa = acts.querySelector('.wa-check');
  const refreshWa = () => { wa.href = waLink('Hi Wilfred, I used the ' + calcTitle(c).toLowerCase() + ' on realtoradvise.com.\n' + calcLines(c).map(l => l[0] + ': ' + l[1]).join('\n') + '\nPlease check this for me.\nName: \nBased in: \nTimeline: '); };
  const run2 = () => { run(); note.textContent = fxNote(); refreshWa(); };
  ins.forEach(i => i.addEventListener('input', refreshWa));
  calcRuns.push(run2);
 }
 // calculators built from fields rather than sliders (the payment plan) recalculate on any field change
 const rerun = (inBox && outBox) ? calcRuns[calcRuns.length - 1] : run;
 ['input', 'change'].forEach(ev => c.addEventListener(ev, e => { if (e.target.type !== 'range' && !e.target.matches('.cur-pick')) rerun(); }));
 ins.forEach(i => i.addEventListener('input', run)); run();
 if (inBox && outBox) { calcRuns[calcRuns.length - 1](); }
});
/* enquiry-form budgets stay in AED; add an "Under AED 1M" option */
const budgetSels = [...document.querySelectorAll('select[name="Budget"]')];
budgetSels.forEach(s => {
 const first = [...s.options].find(o => /AED 1M/.test(o.text));
 if (first && ![...s.options].some(o => /Under/.test(o.text))) s.insertBefore(new Option('Under AED 1M'), first);
});
if (calcRuns.length) loadFx();


/* off-plan payment plan (6 Dec 2026): inputs in AED, results in AED plus the chosen currency */
function planInit(c) {
 if (c._planReady) return; c._planReady = true;
 const now = new Date(), n0 = now.getFullYear() * 12 + now.getMonth(), d0 = now.getDate();
 const st = c.querySelector('#p-start'), ho = c.querySelector('#p-ho');
 if (!st.value) st.value = mVal(n0, d0); if (!ho.value) ho.value = mVal(n0 + 36, 1);
 const box = c.querySelector('#p-bullets');
 const addRow = () => {
  if (box.children.length >= 6) return;
  const s = mIdx(st.value) || n0, h = mIdx(ho.value) || n0 + 36;
  const row = document.createElement('div'); row.className = 'pp-b';
  row.innerHTML = '<select aria-label="Lump-sum share">' + [5, 10, 15, 20, 25, 30].map(v => '<option value="' + v + '"' + (v === 10 ? ' selected' : '') + '>' + v + '%</option>').join('') + '</select><input type="date" aria-label="Lump-sum date" value="' + mVal(Math.min(s + 12 * (box.children.length + 1), h - 1), dDay(st.value)) + '"><button type="button" aria-label="Remove this payment">×</button>';
  row.querySelector('button').addEventListener('click', () => { row.remove(); c.dispatchEvent(new Event('input')); });
  box.append(row); c.dispatchEvent(new Event('input'));
 };
 c.querySelector('#p-addb').addEventListener('click', addRow);
 c._inLines = () => {
  const g = id => c.querySelector('#' + id), sel = id => g(id).options[g(id).selectedIndex].text;
  const L = [];
  if (g('p-name').value.trim()) L.push(['Project', g('p-name').value.trim()]);
  L.push(['Unit type', sel('p-type')], ['Property price', money(+g('p-price').value || 0, 'AED')], ['DLD registration fee', sel('p-dld')], ['Booking date', mTxt(mIdx(st.value), dDay(st.value))], ['Expected handover', mTxt(mIdx(ho.value), dDay(ho.value))]);
  return L;
 };
}
function runPlan(c, set) {
 planInit(c);
 const g = id => c.querySelector('#' + id), num = id => +g(id).value || 0;
 const P = Math.max(0, num('p-price')), book = num('p-book'), dldP = num('p-dld'), con = num('p-con'), cf = num('p-cfreq'), post = num('p-post'), pyrs = num('p-pyrs'), pf = num('p-pfreq');
 const s = mIdx(g('p-start').value), h = mIdx(g('p-ho').value), sd = dDay(g('p-start').value), hd = dDay(g('p-ho').value);
 const bullets = [...c.querySelectorAll('.pp-b')].map(r => ({ p: +r.querySelector('select').value, m: mIdx(r.querySelector('input').value), d: dDay(r.querySelector('input').value) })).filter(b => b.p > 0 && b.m != null);
 const bTot = bullets.reduce((a, b) => a + b.p, 0);
 const hoP = 100 - book - con - bTot - post;
 c.querySelector('.pp-postf').hidden = post === 0; g('p-pyrs').disabled = post === 0;
 g('p-hopct').textContent = hoP + '%';
 const warn = g('p-warn'); const W = [];
 if (s == null || h == null) W.push('Choose the booking date and the expected handover date.');
 else if (h * 40 + hd <= s * 40 + sd) W.push('The handover date must be after the booking date.');
 if (hoP < 0) W.push('The plan adds up to ' + (100 - hoP) + '%. Lower one of the shares so the total is 100%.');
 if (P < 100000) W.push('Enter the property price in AED.');
 warn.hidden = !W.length; warn.textContent = W.join(' ');
 if (W.length) { set('p-out', '—'); set('p-plan', ''); g('p-dl').innerHTML = ''; document.getElementById('p-rows').innerHTML = ''; c._table = null; return; }
 const rows = [], dld = P * dldP / 100;
 rows.push({ m: s, d: sd, t: 'Booking' + (dld ? ' + DLD fee (' + dldP + '%)' : ''), p: book, a: P * book / 100, x: dld });
 const cm = []; for (let m = s + cf; m * 40 + sd < h * 40 + hd; m += cf) cm.push(m);
 if (con > 0 && !cm.length) cm.push(Math.max(s, h - 1));
 const cAmt = con > 0 ? P * con / 100 / cm.length : 0;
 if (con > 0) cm.forEach((m, i) => rows.push({ m, d: sd, t: 'Instalment ' + (i + 1) + ' of ' + cm.length, p: con / cm.length, a: cAmt, x: 0 }));
 bullets.forEach(b => rows.push({ m: b.m, d: b.d, t: 'Lump-sum payment', p: b.p, a: P * b.p / 100, x: 0 }));
 if (hoP > 0) rows.push({ m: h, d: hd, t: 'On handover', p: hoP, a: P * hoP / 100, x: 0, ho: 1 });
 const pn = post > 0 ? Math.round(pyrs * 12 / pf) : 0, pAmt = pn ? P * post / 100 / pn : 0;
 for (let i = 1; i <= pn; i++) rows.push({ m: h + i * pf, d: hd, t: 'Post-handover ' + i + ' of ' + pn, p: post / pn, a: pAmt, x: 0 });
 rows.sort((a, b) => a.m - b.m || cDay(a.m, a.d) - cDay(b.m, b.d) || (a.ho ? 1 : 0) - (b.ho ? 1 : 0));
 let cum = 0; const fp = v => (+v.toFixed(2)) + '%';
 document.getElementById('p-rows').innerHTML = rows.map(r => { cum += r.p; return '<tr' + (r.ho ? ' class="ho"' : '') + '><td>' + mTxt(r.m, r.d) + '</td><td>' + r.t + '</td><td>' + fp(r.p) + '</td><td>' + aed(r.a + r.x) + '</td><td>' + fp(cum) + '</td></tr>'; }).join('');
 document.getElementById('p-sum').textContent = 'See the full payment schedule (' + rows.length + ' payments)';
 c._table = rows.map(r => [mTxt(r.m, r.d), r.t, fp(r.p), r.a + r.x]);
 const before = book + con + bTot;
 set('p-out', aed(P * book / 100 + dld));
 set('p-plan', (post ? before + '/' + hoP + '/' + post + ' plan: ' + before + '% before handover, ' + hoP + '% on handover, ' + post + '% after' : before + '/' + hoP + ' plan: ' + before + '% before handover, ' + hoP + '% on handover') + '. ' + (h - s) + ' months to handover.');
 const d = [['Booking amount (' + book + '%)', aed(P * book / 100)], ['DLD registration fee (' + dldP + '%)', aed(dld)]];
 if (con) d.push([cm.length + ' ' + FREQ[cf] + ' instalments (' + con + '% in total), each', aed(cAmt)]);
 if (bTot) d.push([bullets.length + ' lump-sum payment' + (bullets.length > 1 ? 's' : '') + ' (' + bTot + '%)', aed(P * bTot / 100)]);
 d.push(['On handover, ' + mTxt(h, hd) + ' (' + hoP + '%)', aed(P * hoP / 100)]);
 if (pn) d.push([pn + ' ' + FREQ[pf] + ' post-handover payments (' + post + '%), each', aed(pAmt)]);
 d.push(['Paid by handover, incl. DLD', aed(P * (before + hoP) / 100 + dld)], ['Total cost incl. DLD', aed(P + dld)]);
 g('p-dl').innerHTML = d.map(x => '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>').join('');
}

document.querySelectorAll('[data-book]').forEach(a => { a.href = BOOK; a.target = '_blank'; a.rel = 'noopener'; });
/* after a booking click: keep a bar on the site so the client can confirm on WhatsApp from their own number */
const bookBar = () => {
 if (document.querySelector('.book-bar')) return;
 const bar = document.createElement('div'); bar.className = 'book-bar'; bar.setAttribute('role', 'status');
 bar.innerHTML = '<span>Booked your video call? Confirm it with Wilfred on WhatsApp so he has your number.</span><a class="btn solid" target="_blank" rel="noopener" href="' + waLink('Hi Wilfred, I have just booked a video call with you on realtoradvise.com.\nDate and time (my time): \nMy name: \nWhat I am looking for: ') + '">Confirm on WhatsApp</a><button type="button" aria-label="Close">×</button>';
 bar.querySelector('button').addEventListener('click', () => bar.remove());
 bar.querySelector('a').addEventListener('click', () => { track('book_confirm_whatsapp', { page_path: location.pathname }); setTimeout(() => bar.remove(), 400); });
 document.body.append(bar);
};
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.book-btn, [data-book]'); if (b) { track('book_call_click', { page_path: location.pathname }); setTimeout(bookBar, 600); } });

/* UAE Off-Plan Pipeline: compare up to three communities (aggregate Reelly listing data, no project prices) */
function runPipe(c, set) {
 if (!c._pd) { try { c._pd = JSON.parse(document.getElementById('pipe-data').textContent); } catch (e) { return; }
  const A = c._pd.areas.slice().sort((x, y) => y.projects - x.projects); c._pa = A;
  const b = c.querySelector('#x-b'); if (b && b.options.length > 1 && !c._pinit) { b.selectedIndex = 1; c._pinit = 1; }
  c._inLines = () => [['Edition', c._pd.edition], ['Areas compared', sel().map(a => a.name).join(' vs ')]];
 }
 const A = c._pa, g = id => c.querySelector('#' + id);
 const sel = () => ['x-a', 'x-b', 'x-c'].map(id => g(id).value).filter(v => v !== '').map(v => A[+v]).filter((a, i, arr) => arr.indexOf(a) === i);
 const S = sel(), two = cur !== 'AED';
 const m = n => n ? money(n, 'AED') + (two ? ' (≈ ' + money(n) + ')' : '') : 'n/a';
 const row = (label, f) => '<dt>' + label + '</dt><dd>' + S.map(a => '<span class="x-v"><b>' + a.name.replace(/ \(.*\)/, '') + ':</b> ' + f(a) + '</span>').join('<i class="x-sep"> · </i>') + '</dd>';
 const yrs = [...new Set(S.flatMap(a => Object.keys(a.handovers || {})))].sort();
 set('x-out', S.map(a => a.name.replace(/ \(.*\)/, '')).join(' vs '));
 g('x-dl').innerHTML = row('Active off-plan projects', a => a.projects + (a.prev && a.prev.projects != null && a.projects !== a.prev.projects ? ' (' + (a.projects > a.prev.projects ? '+' : '') + (a.projects - a.prev.projects) + ' vs last month)' : ''))
  + row('Typical entry price per sq ft', a => a.psf && a.psf.median ? m(a.psf.median) + (a.psf.low && a.psf.high && a.psf.high > a.psf.low ? '; range ' + money(a.psf.low, 'AED') + '–' + Math.round(a.psf.high).toLocaleString('en-US') : '') : 'n/a')
  + row('Typical starting price', a => m(a.entry_price_median))
  + row('Projects with post-handover plans', a => a.post_handover_pct == null ? 'n/a' : a.post_handover_pct + '%')
  + yrs.map(y => row('Handovers in ' + y, a => (a.handovers || {})[y] || 0)).join('')
  + row('Most active developers', a => (a.top_developers || []).join(', ') || 'n/a');
}
/* calculator summary, used by the PDF and the WhatsApp message */
function calcTitle(c) { return ({ pipe: 'UAE off-plan area comparison', psf: 'Price per sq ft calculator', sc: 'Service charge calculator', plan: 'Off-plan payment plan', mortgage: 'Mortgage calculator', roi: 'Rental yield calculator', roe: 'Return on equity calculator', cost: 'Property fees calculator', gv: 'Golden Visa check' })[c.dataset.calc] || 'Property calculator'; }
function calcLines(c) {
 const t = el => (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
 const L = c._inLines ? c._inLines() : [];
 if (!c._inLines) c.querySelectorAll('.fld').forEach(f => { const i = f.querySelector('input,select'); if (!i || i.closest('.fr .fr') && i.tagName === 'SELECT') return; const lab = t(f.firstChild); let val = i.tagName === 'SELECT' ? i.options[i.selectedIndex].text : i.value; if (!val) return; if (i.type === 'number' && /AED/.test(lab)) val = money(+val, 'AED').replace(/^AED (\d)/, 'AED $1'); if (i.id === 's-size') val = (+val).toLocaleString('en-US'); else if (i.id === 's-rate') val = 'AED ' + (+(+i.value).toFixed(2)) + ' per sq ft a year'; else if (i.id === 'q-size') val = (+val).toLocaleString('en-US') + ' ' + c.querySelector('#q-unit').value.replace('ft', 'sq ft').replace(/^m$/, 'sq m'); L.push([lab.replace(/ \(AED[^)]*\)/, '').replace(/ \(optional\)/, ''), val]); });
 c.querySelectorAll('.slider').forEach(s => L.push([t(s.querySelector('label')), t(s.querySelector('output'))]));
 const head = c.querySelector('.out > span'), big = c.querySelector('.out .big');
 const extra = c.querySelector('.out .note'), pctNote = extra && /-pct$/.test(extra.id);
 if (head && big) L.push([t(head), t(big).replace(/ ≈ (.+)$/, ' (≈ $1)')]);
 if (pctNote && t(extra)) L.push(['Share of the property price', t(extra).replace(/ of the price$/, '')]);
 c.querySelectorAll('.out dl dt').forEach(dt => { const dd = dt.nextElementSibling, vs = dd && dd.querySelectorAll('.x-v'); if (vs && vs.length) vs.forEach(v => { const b = v.querySelector('b'); L.push([t(dt) + ': ' + t(b).replace(/:$/, ''), t(v).slice(t(b).length).trim()]); }); else L.push([t(dt), t(dd).replace(/ ≈ (.+)$/, ' (≈ $1)')]); });
 if (extra && !pctNote && t(extra)) L.push([c.dataset.calc === 'plan' ? 'Plan structure' : 'What this means', t(extra)]);
 return L.filter(l => l[0] && l[1]);
}
function makePdf(c) {
 const go = () => {
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const safe = s => String(s).replace(/US\$/g, 'USD ').replace(/S\$/g, 'SGD ').replace(/C\$/g, 'CAD ').replace(/A\$/g, 'AUD ').replace(/₹/g, 'INR ').replace(/£/g, 'GBP ').replace(/€/g, 'EUR ').replace(/≈/g, 'approx.').replace(/[—–]/g, '-').replace(/[^\x20-\x7E]/g, '');
  const W = 595, H = 842, M = 48, B = 16, TOP = 112, LIM = 760; let y = 0;
  const newPage = () => { doc.addPage(); y = TOP; };
  doc.setFillColor(91, 26, 42); doc.rect(B, B, W - B * 2, 88, 'F');
  doc.setTextColor(230, 211, 173); doc.setFont('times', 'normal'); doc.setFontSize(24); doc.text('Realtor Advise', M, 54);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text('Wilfred Panakkal  |  UAE Property Advisor  |  Lovino (ORN 34526)  |  RERA BRN 99506', M, 76);
  y = 136; doc.setTextColor(26, 20, 16); doc.setFont('times', 'normal'); doc.setFontSize(20); doc.text(calcTitle(c), M, y);
  y += 18; doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(110, 100, 90);
  doc.text('Prepared on www.realtoradvise.com on ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), M, y);
  y += 28;
  calcLines(c).forEach(([k, v], i) => {
   const kl = doc.splitTextToSize(safe(k), 250), vl = doc.splitTextToSize(safe(v), W - M * 2 - 262);
   const h = Math.max(kl.length, vl.length) * 13 + 10;
   if (y + h > LIM) newPage();
   if (i % 2 === 0) { doc.setFillColor(246, 241, 232); doc.rect(M - 8, y - 12, W - M * 2 + 16, h, 'F'); }
   doc.setFontSize(10.5); doc.setTextColor(60, 52, 45); doc.setFont('helvetica', 'normal'); doc.text(kl, M, y);
   doc.setTextColor(26, 20, 16); doc.setFont('helvetica', 'bold'); doc.text(vl, W - M, y, { align: 'right' });
   y += h;
  });
  if (c._table && c._table.length) {
   y += 18; if (y > LIM - 60) newPage();
   doc.setFont('times', 'normal'); doc.setFontSize(14); doc.setTextColor(26, 20, 16); doc.text('Payment schedule', M, y); y += 18;
   const cols = [M, M + 70, M + 230, M + 275, W - M], two = cur !== 'AED';
   const head = () => { doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor(91, 26, 42); doc.text('Date', cols[0], y); doc.text('Payment', cols[1], y); doc.text('Share', cols[2], y); doc.text('AED', cols[3] + 70, y, { align: 'right' }); if (two) doc.text(cur, cols[4], y, { align: 'right' }); y += 14; };
   head();
   c._table.forEach((r, i) => {
    if (y > LIM) { newPage(); head(); }
    if (i % 2 === 0) { doc.setFillColor(246, 241, 232); doc.rect(M - 6, y - 10, W - M * 2 + 12, 14, 'F'); }
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(40, 34, 30);
    doc.text(r[0], cols[0], y); doc.text(safe(r[1]), cols[1], y); doc.text(r[2], cols[2], y);
    doc.text(Math.round(r[3]).toLocaleString('en-US'), cols[3] + 70, y, { align: 'right' }); if (two) doc.text(safe(money(r[3]).replace(/^[^0-9]+/, '')), cols[4], y, { align: 'right' });
    y += 14;
   });
  }
  y += 14; if (y > LIM - 30) newPage(); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(110, 100, 90);
  doc.text(doc.splitTextToSize(safe(fxNote() + ' These are estimates for guidance only, not financial advice. Wilfred confirms the exact figures for any property you are considering.'), W - M * 2), M, y);
  y += 38; if (y > LIM - 34) newPage();
  doc.setFillColor(26, 20, 16); doc.rect(M - 8, y - 16, W - M * 2 + 16, 74, 'F');
  doc.setTextColor(230, 211, 173); doc.setFont('times', 'normal'); doc.setFontSize(14); doc.text('Free consultation with Wilfred', M + 6, y + 6);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(243, 236, 224);
  doc.textWithLink('WhatsApp +971 56 881 9090', M + 6, y + 26, { url: 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi Wilfred, I have your ' + calcTitle(c).toLowerCase() + ' PDF and would like a free consultation.') });
  doc.textWithLink('www.realtoradvise.com', M + 6, y + 42, { url: 'https://www.realtoradvise.com' });
  doc.text('English, Hindi, Malayalam, Tamil, Kannada', W - M - 6, y + 26, { align: 'right' });
  doc.setTextColor(230, 211, 173); doc.textWithLink('Book a free video call >', W - M - 6 - doc.getTextWidth('Book a free video call >'), y + 42, { url: BOOK });
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
   doc.setPage(i);
   doc.setDrawColor(201, 171, 114); doc.setLineWidth(0.6); doc.rect(B, B, W - B * 2, H - B * 2);
   if (i > 1) {
    doc.setFillColor(91, 26, 42); doc.rect(B, B, W - B * 2, 46, 'F');
    doc.setTextColor(230, 211, 173); doc.setFont('times', 'normal'); doc.setFontSize(15); doc.text('Realtor Advise', M, 44);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.text('Wilfred Panakkal  |  UAE Property Advisor  |  RERA BRN 99506', W - M, 44, { align: 'right' });
    doc.setFontSize(8.5); doc.setTextColor(110, 100, 90); doc.text(calcTitle(c) + ' (continued)', M, 80);
   }
   doc.setDrawColor(201, 171, 114); doc.setLineWidth(0.4); doc.line(M - 8, H - 54, W - M + 8, H - 54);
   doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(91, 26, 42);
   doc.text('Wilfred Panakkal  |  UAE Property Advisor  |  Lovino For Realestate Brokerage LLC (ORN 34526)  |  RERA BRN 99506', M - 8, H - 40);
   doc.setFont('helvetica', 'normal'); doc.setTextColor(70, 62, 55);
   let fx = M - 8; const sep = () => { doc.text('|', fx + 6, H - 28); fx += 18; };
   doc.textWithLink('WhatsApp +971 56 881 9090', fx, H - 28, { url: 'https://wa.me/' + WA }); fx += doc.getTextWidth('WhatsApp +971 56 881 9090'); sep();
   doc.textWithLink('www.realtoradvise.com', fx, H - 28, { url: 'https://www.realtoradvise.com' }); fx += doc.getTextWidth('www.realtoradvise.com'); sep();
   doc.text('wilfred@lovinorealestate.com', fx, H - 28);
   doc.text('Page ' + i + ' of ' + n, W - M + 8, H - 28, { align: 'right' });
  }
  doc.save('realtoradvise-' + (c.dataset.calc || 'calculator') + '.pdf');
  track('pdf_download', { calculator: c.dataset.calc, currency: cur, page_path: location.pathname });
 };
 if (window.jspdf) return go();
 const s = document.createElement('script'); s.src = R + 'js/vendor/jspdf.umd.min.js'; s.onload = go;
 s.onerror = () => alert('The PDF could not be prepared. Please check your connection and try again.');
 document.head.append(s);
}

/* gallery arrows */
document.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
 const g = b.closest('.wrap').querySelector('.gallery'); if (!g) return;
 const card = g.firstElementChild; const step = card ? card.getBoundingClientRect().width + 16 : 400;
 g.scrollBy({ left: step * +b.dataset.g, behavior: 'smooth' });
}));
/* lead tracking: WhatsApp clicks and form sends */
document.addEventListener('click', e => {
 const o = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="mailto:"]');
 if (o) track(o.href.startsWith('tel:') ? 'phone_click' : 'email_click', { page_path: location.pathname });
 const a = e.target.closest && e.target.closest('a[href*="wa.me/"]:not(.wa-float)');
 if (a) track('whatsapp_click', { link_text: (a.textContent || 'floating button').trim().slice(0, 60), page_path: location.pathname });
});
document.querySelectorAll('form[data-wa-form]').forEach(f => f.addEventListener('submit', () => {
 const g = n => (f.elements[n] && f.elements[n].value) || '';
 track('generate_lead', { form_name: f.dataset.waForm, budget: g('Budget'), based_in: g('Based in'), timeline: g('Timeline'), page_path: location.pathname });
}));

/* "Talk to Wilfred" assistant (6 Dec 2026): tap-to-answer questions in English, then a ready-written WhatsApp lead.
   The last question asks which language the visitor wants to talk in (calls / voice notes). It gives no advice of its own. */
const T = {
 en: { name: 'English', hi: 'Hi! A few quick questions, then Wilfred continues with you personally on WhatsApp.', goal: 'What are you looking for?', goals: ['A home to live in', 'An investment', 'Golden Visa', 'Selling a property', 'Just some questions'], budget: 'Budget / price range?', unsure: 'Not sure yet', city: 'Which city?', cities: ['Dubai', 'Abu Dhabi', 'Either', 'Not sure'], based: 'Where do you live now?', baseds: ['UAE', 'India', 'Another Gulf country', 'Elsewhere'], when: 'What is your timeline?', whens: ['Within 3 months', '3–6 months', '6–12 months', 'Just exploring'], nm: 'Your name (optional)', qq: 'Anything you want to ask Wilfred? (optional)', qph: 'e.g. Which areas suit a AED 1.5M budget? Can I get a Golden Visa?', qnext: 'Continue', next: 'Continue', pref: 'Which language would you like to talk in?', prefs: ['English', 'Malayalam', 'Hindi', 'Tamil', 'Kannada', 'Telugu'], prefNote: 'Wilfred speaks with you personally, on a call or a WhatsApp voice note.', day: 'Which day suits you for a call?', slot: 'What time suits you?', slots: ['Morning, 9 AM – 12 PM', 'Afternoon, 12 – 4 PM', 'Evening, 4 – 8 PM', 'Any time'], anyDay: 'Any day this week', done: 'Thank you! Tap below to send this to Wilfred on WhatsApp. He will get back to you personally.', send: 'Send on WhatsApp', again: 'Start again', back: 'Back', read: 'Worth reading meanwhile', skip: 'Skip and chat on WhatsApp now' },
};
const BANDS = [[0, 1e6], [1e6, 2e6], [2e6, 5e6], [5e6, 0]];
const bandText = (b, code, plain) => { const f = n => code === 'AED' ? 'AED ' + (n / 1e6) + 'M' : money(n, code, plain).replace(/\.00 /, ' '); return b[1] === 0 ? (code === 'AED' ? 'AED 5M+' : f(b[0]) + '+') : b[0] === 0 ? (code === 'AED' ? 'Under AED 1M' : '< ' + f(b[1])) : (code === 'AED' ? 'AED ' + b[0] / 1e6 + '–' + b[1] / 1e6 + 'M' : f(b[0]) + ' – ' + f(b[1])); };

/* best time to call: visitor picks a day and slot in their own time zone; the lead shows it in their time and in Dubai time */
const SLOTH = [[9, 12], [12, 16], [16, 20]];
const tzName = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } };
const gmt = dt => { const o = -dt.getTimezoneOffset(), h = Math.floor(Math.abs(o) / 60), m = Math.abs(o) % 60; return 'GMT' + (o < 0 ? '-' : '+') + h + (m ? ':' + String(m).padStart(2, '0') : ''); };
const tzLabel = () => { const n = tzName(), city = n.split('/').pop().replace(/_/g, ' '), nice = ({ Calcutta: 'India', Kolkata: 'India', Dubai: 'UAE' })[city] || city; return (n ? nice + ', ' : '') + gmt(new Date()); };
const callDays = () => {
 const now = new Date(), out = [];
 for (let i = 0; i < 4 && out.length < 3; i++) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
  if (i === 0 && now.getHours() >= 19) continue;
  const nm = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  out.push({ d, label: (i === 0 ? 'Today, ' : i === 1 ? 'Tomorrow, ' : '') + nm });
 }
 out.push({ d: null, label: T.en.anyDay });
 return out;
};
const fmtT = (dt, tz) => dt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: tz }).replace(':00', '');
const fmtD = (dt, tz) => dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: tz });
const callLines = () => {
 if (A.day == null || A.slot == null) return [];
 const day = (A._days || callDays())[A.day], sl = SLOTH[A.slot], here = tzName() || undefined;
 const their = 'their time, ' + tzLabel();
 if (!sl) return ['Best time to call: ' + (day && day.d ? fmtD(day.d, here) + ', any time' : 'any day, any time') + ' (' + their + ')'];
 if (!day || !day.d) {
  const ref = new Date(); const a = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate(), sl[0]), b = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate(), sl[1]);
  return ['Best time to call: any day, ' + T.en.slots[A.slot].split(', ')[1] + ' (' + their + ')', 'In Dubai time: ' + fmtT(a, 'Asia/Dubai') + ' – ' + fmtT(b, 'Asia/Dubai')];
 }
 const a = new Date(day.d.getFullYear(), day.d.getMonth(), day.d.getDate(), sl[0]), b = new Date(day.d.getFullYear(), day.d.getMonth(), day.d.getDate(), sl[1]);
 const dub = fmtD(a, 'Asia/Dubai') + ', ' + fmtT(a, 'Asia/Dubai') + ' – ' + fmtT(b, 'Asia/Dubai');
 return ['Best time to call: ' + fmtD(a, here) + ', ' + fmtT(a, here) + ' – ' + fmtT(b, here) + ' (' + their + ')', 'In Dubai time: ' + dub];
};

/* calendar reminder: a Google Calendar link for Wilfred in the lead, and an .ics file the visitor can save */
const callStart = () => {
 const days = A._days || callDays(), day = days[A.day], sl = SLOTH[A.slot], now = new Date();
 const dubai11 = d => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 7, 0));
 const tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
 if (day && day.d && sl) return new Date(day.d.getFullYear(), day.d.getMonth(), day.d.getDate(), sl[0]);
 if (day && day.d) return dubai11(day.d);
 if (sl) return new Date(tmr.getFullYear(), tmr.getMonth(), tmr.getDate(), sl[0]);
 return dubai11(tmr);
};
const icsT = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const calLink = () => {
 if (A.day == null) return '';
 const a = callStart(), b = new Date(a.getTime() + 30 * 60000), e = T.en;
 const title = 'Call ' + (A.name || 'website lead') + ' (' + (e.prefs[A.pref] || 'English') + ') · Realtor Advise lead';
 const det = [e.goals[A.goal], 'Budget: ' + (A.budget == null ? '' : A.budget === 4 ? e.unsure : bandText(BANDS[A.budget], 'AED')), 'City: ' + (e.cities[A.city] || ''), 'Living in: ' + (e.baseds[A.based] || ''), 'Timeline: ' + (e.whens[A.when] || '')].concat(callLines()).join('\n') + '\nReply on the WhatsApp chat this came from.';
 return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + icsT(a) + '/' + icsT(b) + '&ctz=Asia/Dubai&details=' + encodeURIComponent(det);
};
const icsHref = () => {
 const a = callStart(), b = new Date(a.getTime() + 30 * 60000);
 const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Realtor Advise//EN', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@realtoradvise.com', 'DTSTAMP:' + icsT(new Date()), 'DTSTART:' + icsT(a), 'DTEND:' + icsT(b), 'SUMMARY:Call with Wilfred Panakkal (Realtor Advise)', 'DESCRIPTION:Wilfred will call you about UAE property. WhatsApp +971 56 881 9090', 'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:Call with Wilfred', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
 return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
};
const ast = document.createElement('div'); ast.className = 'ast'; ast.hidden = true; ast.setAttribute('role', 'dialog'); ast.setAttribute('aria-label', 'Talk to Wilfred');
document.body.append(ast);
let A = {}, step = 0, lang = 'en';
const STEPS = ['goal', 'budget', 'based', 'pref', 'ask', 'done']; /* 13 Dec 2026: 9 steps cut to 4 taps; WhatsApp shows the name and the call time is agreed in chat */
const second = () => cur !== 'AED' ? cur : null;
const opts = (list, key) => '<div class="ast-opts">' + list.map((o, i) => '<button type="button" data-k="' + key + '" data-i="' + i + '">' + o + '</button>').join('') + '</div>';
const draw = () => {
 const t = T[lang], s = STEPS[step]; let body = '';
 if (s === 'goal') body = '<p class="ast-hi">' + t.hi + '</p><p class="ast-q">' + t.goal + '</p>' + opts(t.goals, 'goal');
 if (s === 'budget') { const sc = second(); body = '<p class="ast-q">' + t.budget + '</p>' + opts(BANDS.map(b => bandText(b, 'AED') + (sc ? ' <small>≈ ' + bandText(b, sc) + '</small>' : '')).concat(t.unsure), 'budget'); }
 if (s === 'city') body = '<p class="ast-q">' + t.city + '</p>' + opts(t.cities, 'city');
 if (s === 'based') body = '<p class="ast-q">' + t.based + '</p>' + opts(t.baseds, 'based');
 if (s === 'when') body = '<p class="ast-q">' + t.when + '</p>' + opts(t.whens, 'when');
 if (s === 'day') body = '<p class="ast-q">' + t.day + '</p><p class="ast-read">In your local time (' + tzLabel() + ').</p>' + opts(callDays().map(d => d.label), 'day');
 if (s === 'slot') body = '<p class="ast-q">' + t.slot + '</p><p class="ast-read">In your local time (' + tzLabel() + ').</p>' + opts(t.slots, 'slot');
 if (s === 'pref') body = '<p class="ast-q">' + t.pref + '</p><p class="ast-read">' + t.prefNote + '</p>' + opts(t.prefs, 'pref');
 if (s === 'ask') body = '<form class="ast-name"><label class="ast-q" for="ast-qq">' + t.qq + '</label><textarea id="ast-qq" name="qq" rows="3" maxlength="400" placeholder="' + t.qph + '">' + (A.q || '').replace(/</g, '&lt;') + '</textarea><button type="submit" class="btn solid">' + t.qnext + '</button></form>';
 if (s === 'name') body = '<form class="ast-name"><label class="ast-q" for="ast-nm">' + t.nm + '</label><input id="ast-nm" name="nm" autocomplete="name" maxlength="60" value="' + (A.name || '').replace(/"/g, '&quot;') + '"><button type="submit" class="btn solid">' + t.next + '</button></form>';
 if (s === 'done') {
  const reads = [];
  if (A.based === 1) reads.push(['buy-property-in-dubai-from-india.html', 'Buy in Dubai from India']);
  if (A.goal === 2 || A.budget === 2 || A.budget === 3) reads.push(['golden-visa-property-dubai.html', 'Golden Visa through property']);
  reads.push(['dubai-property-buying-costs-calculator.html', 'Buying costs calculator']);
  body = '<p class="ast-hi">' + t.done + '</p><a class="btn solid ast-send" target="_blank" rel="noopener" href="' + leadLink() + '">' + t.send + '</a>' + (A.day != null && (A.day < (A._days || []).length - 1 || A.slot < 3) ? '<a class="ast-ics" download="call-with-wilfred.ics" href="' + icsHref() + '">Add this call to my calendar</a>' : '') + '<a class="ast-ics book-btn" href="' + BOOK + '" target="_blank" rel="noopener">Prefer video? Book a Google Meet with Wilfred</a><p class="ast-read">' + t.read + ':</p><ul class="ast-links">' + reads.map(r => '<li><a href="' + R + r[0] + '">' + r[1] + ' →</a></li>').join('') + '</ul>';
 }
 ast.innerHTML = '<div class="ast-head"><div><b>Talk to Wilfred</b><small>UAE Property Advisor · RERA licensed</small></div><button type="button" class="ast-x" aria-label="Close">×</button></div>'
  + '<div class="ast-body" lang="' + lang + '">' + (s !== 'done' ? '<div class="ast-prog"><i style="width:' + ((step + 1) / (STEPS.length - 1) * 100) + '%"></i></div>' : '') + body + '</div>'
  + '<div class="ast-foot" lang="' + lang + '">' + (step > 0 ? '<button type="button" class="ast-back">' + (s === 'done' ? t.again : t.back) + '</button>' : '<span></span>') + '<a class="ast-skip" target="_blank" rel="noopener" href="' + waLink(quickMsg()) + '">' + t.skip + '</a></div>';
};
const leadLink = () => {
 const e = T.en, sc = second();
 const bud = A.budget == null ? '' : A.budget === 4 ? e.unsure : bandText(BANDS[A.budget], 'AED') + (sc ? ' (about ' + bandText(BANDS[A.budget], sc) + ')' : '');
 const lines = ['Hi Wilfred, I came from realtoradvise.com.'].concat([['Looking for', e.goals[A.goal]], ['Budget', bud], ['City', e.cities[A.city]], ['Living in', e.baseds[A.based]], ['Timeline', e.whens[A.when]], ['Preferred language', e.prefs[A.pref]]].filter(x => x[1]).map(x => x[0] + ': ' + x[1])).concat(A.q ? ['', 'My question: ' + A.q] : [], callLines(), ['', 'Can we talk?']);
 const cal = calLink(); if (cal) lines.push('', 'Add this call to your calendar: ' + cal);
 return waLink(lines.join('\n'));
};
const openAst = () => { ast.hidden = false; document.body.classList.add('ast-on'); if (!ast.innerHTML) draw(); track('assistant_open', { page_path: location.pathname }); const f = ast.querySelector('button, a'); if (f) f.focus(); };
const closeAst = () => { ast.hidden = true; document.body.classList.remove('ast-on'); fl.focus(); };
ast.addEventListener('click', e => {
 const b = e.target.closest('button, a'); if (!b) return;
 if (b.classList.contains('ast-x')) return closeAst();
 if (b.classList.contains('ast-back')) { if (STEPS[step] === 'done') { A = {}; step = 0; } else step--; return draw(); }
 if (b.classList.contains('ast-send')) { track('generate_lead', { form_name: 'assistant', language: T.en.prefs[A.pref], goal: T.en.goals[A.goal], based_in: T.en.baseds[A.based], timeline: T.en.whens[A.when], page_path: location.pathname }); return; }
 if (b.dataset.k) { if (b.dataset.k === 'day') A._days = callDays(); A[b.dataset.k] = +b.dataset.i; step++; return draw(); }
});
ast.addEventListener('submit', e => { e.preventDefault(); const nm = ast.querySelector('#ast-nm'), qq = ast.querySelector('#ast-qq'); if (nm) A.name = (nm.value || '').trim().slice(0, 60); if (qq) { A.q = (qq.value || '').trim().slice(0, 400); if (A.q) track('assistant_question', { page_path: location.pathname }); } step++; draw(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ast.hidden) closeAst(); });
fl.addEventListener('click', e => { e.preventDefault(); ast.hidden ? openAst() : closeAst(); });
fl.setAttribute('aria-label', 'Talk to Wilfred'); fl.setAttribute('aria-haspopup', 'dialog');
document.querySelectorAll('[data-assistant]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openAst(); }));
/* gentle nudge once per visit, after 25 seconds, never over an open panel */
/* timed nudge removed: identical page for every visitor */
}

/* scroll moments (4 Dec 2026): progress bar, header shadow, staggered reveals, hero parallax, count-up stats */
(() => {
 const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.append(bar);
 const hero = document.querySelector('.hero.hphoto .bgimg, .page-hero.ph > img');
 const top = document.querySelector('header.top');
 let ticking = false;
 const onScroll = () => {
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight, y = h.scrollTop;
  bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  if (top) top.classList.toggle('scrolled', y > 40);
  if (hero && !calm && y < innerHeight * 1.2) hero.style.transform = 'translate3d(0,' + (y * 0.25) + 'px,0) scale(1.06)';
  ticking = false;
 };
 addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
 onScroll();
 if (calm || !('IntersectionObserver' in window)) return;
 // reveal headings, cards, images and list items that were not already marked, with a small stagger inside groups
 const targets = document.querySelectorAll('main .band h2, main .band .lead, main .card, main .imgcard, main .area, main .faq details, main .steps li, main .stat, main .split-photo img, main .gallery > *');
 targets.forEach(el => {
  if (el.closest('.reveal') || el.classList.contains('reveal')) return;
  el.classList.add('sm');
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains('sm'));
  el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 80 + 'ms';
 });
 const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('sm-in'); io2.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
 document.querySelectorAll('.sm').forEach(el => io2.observe(el));
 // groups (cards, steps, stats, galleries) already marked .reveal: let their items arrive one after another
 document.querySelectorAll('.reveal').forEach(g => { const kids = [...g.children]; if (kids.length >= 3 && !g.matches('p,h1,h2,ul.reveal')) { g.classList.add('stagger'); kids.forEach((k, i) => k.style.transitionDelay = Math.min(i, 7) * 90 + 'ms'); } });
 // count up small whole numbers such as "16+" or "5+" when they come into view
 const cu = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cu.unobserve(e.target);
  const el = e.target, m = el.textContent.trim().match(/^(\d{1,3})(\+?)$/); if (!m) return;
  const end = +m[1], t0 = performance.now(), dur = 1100;
  const step = t => { const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v + m[2]; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
 }), { threshold: .6 });
 document.querySelectorAll('.stat b').forEach(b => cu.observe(b));
})();

/* champagne cursor + magnetic buttons (21 Dec 2026). Desktop mouse only: phones, tablets and reduced-motion users keep their normal cursor. */
(() => {
 if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const root = document.documentElement;
 const dot = document.createElement('div'); dot.className = 'cur-dot';
 const ring = document.createElement('div'); ring.className = 'cur-ring'; ring.innerHTML = '<span></span>';
 const txt = ring.firstChild;
 document.body.append(dot, ring); root.classList.add('cur-on');
 let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;
 const loop = () => {
  rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
  dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
  ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
  raf = (Math.abs(mx - rx) + Math.abs(my - ry) > 0.2) ? requestAnimationFrame(loop) : 0;
 };
 addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; root.classList.add('cur-live'); if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
 document.addEventListener('mouseleave', () => root.classList.remove('cur-live'));
 addEventListener('mousedown', () => ring.classList.add('is-down'));
 addEventListener('mouseup', () => ring.classList.remove('is-down'));
 // what the cursor says over each kind of target
 const labelFor = el => {
  if (el.closest('.wa-float') || el.closest('[data-wa], [data-wa-area], a[href*="wa.me"]')) return 'WhatsApp';
  if (el.closest('.film')) return 'Play';
  if (el.closest('.imgcard, .area, .gallery > *')) return 'Explore';
  if (el.closest('.guides-band .card')) return 'Open';
  if (el.closest('main a.card')) return 'Read';
  return '';
 };
 const set = el => {
  ring.classList.remove('is-link', 'is-label', 'is-text'); root.classList.remove('cur-label-on');
  if (!el || el.nodeType !== 1) return;
  if (el.closest('input, textarea, select, [contenteditable]')) { ring.classList.add('is-text'); return; }
  const lb = labelFor(el);
  if (lb && !el.closest('.btn')) { txt.textContent = lb; ring.classList.add('is-label'); root.classList.add('cur-label-on'); return; }
  if (el.closest('a, button, summary, label, [role=button], [role=tab], input[type=range]')) ring.classList.add('is-link');
 };
 document.addEventListener('mouseover', e => set(e.target));
 // magnetic pull on the main calls to action
 document.querySelectorAll('.btn.solid, .wa-float').forEach(b => {
  b.addEventListener('mousemove', e => {
   const r = b.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
   b.style.transform = 'translate(' + x * 0.18 + 'px,' + y * 0.28 + 'px)';
  });
  b.addEventListener('mouseleave', () => { b.style.transform = ''; });
 });
})();
