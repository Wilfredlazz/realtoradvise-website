{
const PH = {'Downtown Dubai':'downtown','Dubai Marina':'marina','Business Bay':'businessbay','Dubai Hills Estate':'hills','Jumeirah Village Circle':'jvc','Dubai Creek Harbour':'creek','Palm Jumeirah':'palm','Meydan':'meydan','Dubai South':'south','Yas Island':'yas','Saadiyat Island':'saadiyat','Al Reem Island':'reem','Al Raha Beach':'raha','Masdar City':'masdar'};
const R0 = document.body.dataset.root || '';
const AREAS = [
 ['Downtown Dubai','Dubai','Home of Burj Khalifa and The Dubai Mall; the city\'s central address for prime apartments.'],
 ['Dubai Marina','Dubai','Waterfront high-rises along a man-made canal, with strong short- and long-term rental demand.'],
 ['Business Bay','Dubai','Mixed office and residential district along the Dubai Water Canal, next to Downtown.'],
 ['Dubai Hills Estate','Dubai','Emaar master community built around an 18-hole golf course, with villas and apartments.'],
 ['Jumeirah Village Circle','Dubai','Nakheel community with one of the widest choices of off-plan and ready apartments.'],
 ['Dubai Creek Harbour','Dubai','Emaar waterfront development on Dubai Creek, beside the Ras Al Khor wildlife sanctuary.'],
 ['Palm Jumeirah','Dubai','The man-made palm-shaped island; beachfront apartments, villas and branded residences.'],
 ['Meydan','Dubai','Residential communities around Meydan Racecourse, minutes from Downtown.'],
 ['Dubai South','Dubai','Master-planned district around Al Maktoum International Airport and Expo City Dubai.'],
 ['Yas Island','Abu Dhabi','Leisure island with Ferrari World and Yas Marina Circuit, and a growing residential base.'],
 ['Saadiyat Island','Abu Dhabi','Cultural district home to Louvre Abu Dhabi, with beachfront villas and residences.'],
 ['Al Reem Island','Abu Dhabi','High-rise island community next to Abu Dhabi\'s city centre.'],
 ['Al Raha Beach','Abu Dhabi','Waterfront community between Abu Dhabi city and Yas Island.'],
 ['Masdar City','Abu Dhabi','Sustainability-led city district near Abu Dhabi International Airport.']
];
const DEVS = [
 ['Emaar','Dubai','Developer of Burj Khalifa, Downtown Dubai, Dubai Hills Estate and Dubai Creek Harbour.'],
 ['Aldar','Abu Dhabi','Abu Dhabi\'s leading developer, behind major communities on Yas, Saadiyat and Al Raha.'],
 ['Binghatti','Dubai','Known for distinctive architecture and branded residences, including Bugatti Residences.'],
 ['Damac','Dubai','Large Dubai developer with branded residences and master communities.'],
 ['Sobha Realty','Dubai','Known for in-house construction and the Sobha Hartland communities.'],
 ['Nakheel','Dubai','Master developer of Palm Jumeirah and Jumeirah Village.'],
 ['Meraas','Dubai','Lifestyle destinations including City Walk and Bluewaters.'],
 ['Ellington Properties','Dubai','Boutique, design-focused residential developer.']
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const art = i => { let x = 0, s = ''; const r = n => (Math.sin(i * 9.7 + n * 3.1) + 1) / 2;
 while (x < 400) { const w = 18 + r(x) * 26, h = 30 + r(x + 1) * 70; s += '<rect x="' + x.toFixed(0) + '" y="' + (120 - h).toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '" fill="#2f231d"/>'; x += w + 4; }
 const tx = 60 + r(7) * 280; s += '<path d="M' + tx + ' 120V' + (28 + r(3) * 20) + 'l9-12 9 12V120z" fill="#c9ab72" opacity=".85"/>';
 return '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="120" fill="#1d1513"/><circle cx="' + (330 - r(5) * 200) + '" cy="30" r="10" fill="#e6d3ad" opacity=".5"/>' + s + '<rect y="118" width="400" height="2" fill="#c9ab72" opacity=".5"/></svg>'; };
const areaCard = (a, i) => '<a class="card area" data-wa-area="' + esc(a[0]) + '"><div class="art">' + (PH[a[0]] ? '<img src="' + R0 + 'img/photos/' + PH[a[0]] + '.jpg" alt="' + esc(a[0]) + '" loading="lazy">' : art(i + 1)) + '</div><div class="txt"><span class="tag">' + esc(a[1]) + '</span><h3>' + esc(a[0]) + '</h3><p>' + esc(a[2]) + '</p></div></a>';
const wa = t => 'https://wa.me/971568819090?text=' + encodeURIComponent(t + '\nBudget (AED): \nBased in: \nTimeline: ');
const fill = (id, html) => { const el = document.getElementById(id); if (el && !el.children.length) el.innerHTML = html; };
fill('home-areas', AREAS.slice(0, 6).map(areaCard).join(''));
fill('dubai-areas', AREAS.filter(a => a[1] === 'Dubai').map(areaCard).join(''));
fill('ad-areas', AREAS.filter(a => a[1] === 'Abu Dhabi').map((a, i) => areaCard(a, i + 20)).join(''));
fill('dev-list', DEVS.map(d => '<a class="card" data-wa-dev="' + esc(d[0]) + '"><span class="tag">' + esc(d[1]) + '</span><h3>' + esc(d[0]) + '</h3><p>' + esc(d[2]) + '</p></a>').join(''));
document.querySelectorAll('[data-wa-area]').forEach(a => { a.href = wa('Hi Wilfred, I\'d like the latest prices and options in ' + a.dataset.waArea + '.'); a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-wa-dev]').forEach(a => { a.href = wa('Hi Wilfred, please share current ' + a.dataset.waDev + ' projects and payment plans.'); a.target = '_blank'; a.rel = 'noopener'; });
}
