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
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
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
 + '<a class="btn solid cta" href="' + waLink('Hi Wilfred, I would like a free consultation.\nBudget (AED): \nArea / project: \nBased in: \nTimeline: ') + '" target="_blank" rel="noopener">Free consultation</a>'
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
 + '<div><h4>Guides</h4><ul><li><a href="' + R + 'buy-property-in-dubai-from-india.html">Buy in Dubai from India</a></li><li><a href="' + R + 'dubai-property-buying-costs-calculator.html">Buying costs calculator</a></li><li><a href="' + R + 'golden-visa-property-dubai.html">Golden Visa through property</a></li></ul></div>'
 + '<div><h4>Follow</h4><ul><li><a href="https://www.instagram.com/realtoradvise/" target="_blank" rel="noopener">Instagram · @realtoradvise</a></li><li><a href="https://x.com/realtor_advise" target="_blank" rel="noopener">X · @realtor_advise</a></li><li><a href="https://www.youtube.com/@realtoradvise" target="_blank" rel="noopener">YouTube · Realtor Advise</a></li><li><a href="https://www.linkedin.com/in/wilfredpanakkal/" target="_blank" rel="noopener">LinkedIn · Wilfred Panakkal</a></li><li><a href="https://www.tiktok.com/@realtoradvise" target="_blank" rel="noopener">TikTok · @realtoradvise</a></li><li><a href="https://www.lovinorealestate.com" target="_blank" rel="noopener">lovinorealestate.com</a></li></ul></div>'
 + '<div><h4>Contact</h4><ul><li><a href="' + waLink('Hi Wilfred') + '" target="_blank" rel="noopener">WhatsApp +971 56 881 9090</a></li><li><a href="mailto:wilfred@lovinorealestate.com">wilfred@lovinorealestate.com</a></li><li>908 Apricot Tower, Dubai Silicon Oasis, Dubai</li><li>Office <a href="tel:+97142358433">+971 4 235 8433</a> · <a href="tel:+97143357651">+971 4 335 7651</a></li></ul></div>'
 + '</div><div class="legal"><span>Wilfred Panakkal · RERA broker BRN 99506 · a Lovino For Realestate Brokerage LLC advisor</span><span>© ' + yr + ' Realtor Advise. Figures on this site are illustrative, not financial advice.</span></div></div>';
document.body.append(footer);

const fl = document.createElement('a');
fl.className = 'wa-float'; fl.href = waLink('Hi Wilfred, I found you on realtoradvise.com.\nBudget (AED): \nArea / project: \nBased in: \nTimeline: '); fl.target = '_blank'; fl.rel = 'noopener';
fl.setAttribute('aria-label', 'Chat on WhatsApp'); fl.innerHTML = waIcon;
document.body.append(fl);

const menu = document.getElementById('menu'), nav = document.getElementById('nav');
menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });

const QUAL = '\nBudget (AED): \nBased in: \nTimeline: ';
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
 btns.forEach(b => b.addEventListener('click', () => { show(b.dataset.tab); history.replaceState(null, '', '#' + b.dataset.tab); }));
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

/* calculators */
const aed = n => 'AED ' + Math.round(n).toLocaleString('en-US');
const pct = n => (isFinite(n) ? n.toFixed(1) : '0.0') + '%';
document.querySelectorAll('.calc').forEach(c => {
 const ins = [...c.querySelectorAll('input[type=range]')];
 const v = id => +c.querySelector('#' + id).value;
 const set = (id, t) => { const el = c.querySelector('#' + id); if (el) el.textContent = t; };
 const fmt = el => { const o = el.parentElement.querySelector('output'); const u = el.dataset.u; o.textContent = u === 'aed' ? aed(el.value) : u === '%' ? el.value + '%' : el.value + (u ? ' ' + u : ''); };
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
   else if (sh >= 1 || mine >= 400000) { set('g-out', '2-year investor visa range'); set('g-note', 'Below AED 2 million you may still qualify for the 2-year property investor visa. You need ' + aed(2000000 - mine) + ' more in property value for the Golden Visa.'); }
   else { set('g-out', 'Below the visa thresholds'); set('g-note', 'Joint owners need a share of at least AED 400,000 for the 2-year investor visa, and AED 2 million for the Golden Visa.'); }
  }
 };
 ins.forEach(i => i.addEventListener('input', run)); run();
});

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
 const a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
 if (a) track('whatsapp_click', { link_text: (a.textContent || 'floating button').trim().slice(0, 60), page_path: location.pathname });
});
document.querySelectorAll('form[data-wa-form]').forEach(f => f.addEventListener('submit', () => {
 const g = n => (f.elements[n] && f.elements[n].value) || '';
 track('generate_lead', { form_name: f.dataset.waForm, budget: g('Budget'), based_in: g('Based in'), timeline: g('Timeline'), page_path: location.pathname });
}));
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
