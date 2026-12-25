// HTML for every page other than the homepage, plus the pieces both share.
const PAGES = {};
const COUNT = (list) => ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][list.length] || list.length;
const productsIn = (industry) => PRODUCTS.filter((p) => p.industry === industry);
const industryOf = (p) => INDUSTRIES.find((i) => i.id === p.industry);

const ART = {
  strands: Array.from({ length: 13 }, (_, i) => `<path d="M${i * 66 - 40} 820C${i * 66 + 60} 600 ${i * 66 - 130} 380 ${i * 66 + 40 + (i % 3) * 30} -20" stroke-width="${6 + (i * 7) % 17}"/>`).join(''),
  routes: [90, 210, 330, 450, 570, 690].map((y, i) => `<path stroke-width="14" d="M-20 ${y}H${180 + i * 50}Q${230 + i * 50} ${y} ${230 + i * 50} ${y + (i % 2 ? -60 : 60)}T${280 + i * 50} ${y + (i % 2 ? -120 : 120)}H840"/>`).join('') + [[180, 90], [430, 330], [600, 570], [330, 690]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="currentColor"/>`).join(''),
  sheets: Array.from({ length: 7 }, (_, i) => `<path stroke-width="8" d="M${90 + i * 62} ${560 - i * 74}H${400 + i * 62}L${470 + i * 62} ${630 - i * 74}V${900 - i * 74}H${90 + i * 62}Z" fill="var(--fill)"/>`).reverse().join(''),
  ripples: Array.from({ length: 9 }, (_, i) => `<circle cx="470" cy="400" r="${40 + i * 58}" stroke-width="${20 - i * 2}"/>`).join(''),
};
ART.steps = Array.from({ length: 8 }, (_, i) => `<path stroke-width="26" d="M${60 + i * 92} 900V${760 - i * 92}H900"/>`).join('');
const art = (name, color) => `<svg class="art" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--fill:${color}"><g fill="none" stroke="currentColor">${ART[name]}</g></svg>`;

const lanes = () => PRODUCTS.map((p) => `<a class="lane" href="#${p.id}" style="--c:${p.color}"><b>${p.short || p.name}</b><span>${p.flow[0]}</span><i></i><span class="act"><em>${p.kind}</em>${p.flow[1]}</span><i></i><span>${p.flow[2]}</span></a>`).join('');

const world = (w) => `<div class="world" data-color="${w.color}" data-bar="${w.color}" data-id="${w.id}">${art(w.art, w.color)}<div class="wrap"><h2>${w.name}</h2><p>${w.text}</p><p class="uses">${productsIn(w.id).map((p) => `<a href="#${p.id}">${p.name}</a>`).join('')}</p></div></div>`;

PAGES.products = () => `<section class="shelf" data-bar="#ffffff"><div class="wrap"><h1>Products</h1><p class="lede">${COUNT(PRODUCTS)} products, each built for one kind of work.</p></div>
  <div class="columns">${PRODUCTS.map((p, i) => `<a href="#${p.id}" class="${i ? '' : 'open'}" style="--c:${p.color};--d:${p.deep}"><h2>${p.short || p.name}</h2><div><p>${p.line}</p><p class="tag">${industryOf(p).name}</p><p class="go">Open ${p.short || p.name}</p></div></a>`).join('')}</div></section>
  <section class="calm" data-bar="#ffffff"><div class="wrap two"><h2>Different work, the same approach</h2><div><p>Each product takes in something messy, such as an image, a scan or a stack of documents. It works out what matters, then hands people something they can act on.</p><p class="cta"><a class="btn ink" href="#innovation">See how it works</a></p></div></div></section>`;

const productPage = (p) => {
  const next = PRODUCTS[(PRODUCTS.indexOf(p) + 1) % PRODUCTS.length];
  return `<article style="--c:${p.color};--d:${p.deep}"><section class="cover" data-bar="${p.color}"><div class="wrap"><div class="two"><h1>${p.name}</h1><div><p class="lede">${p.line}</p><p class="cta"><a class="btn ink" href="#contact" data-about="${p.name}">Ask for a demo</a>${p.site ? `<a class="plain" href="${p.site}">Visit ${p.site.replace(/https:\/\/(www\.)?|\/$/g, '')}</a>` : ''}</p></div></div>${MOCKS[p.mock]()}</div></section>
  <section class="calm" data-bar="#ffffff"><div class="wrap"><p class="words">${p.problem}</p></div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap two"><div><h2>What it does</h2>${p.draft ? '<p class="note">Draft description, waiting for confirmation from the product team.</p>' : ''}</div><ul>${p.does.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></div></section>
  <section class="worth" data-bar="${p.deep}" data-dark><div class="wrap two"><h2>${p.value}</h2><p>Built for <a href="#${p.industry}">${industryOf(p).name.toLowerCase()}</a>.</p></div></section>
  <a class="next" data-bar="${next.color}" href="#${next.id}" style="--c:${next.color}"><span class="wrap"><span>Next product</span><b>${next.name}</b></span></a></article>`;
};
for (const p of PRODUCTS) PAGES[p.id] = () => productPage(p);

PAGES.industries = () => `<section class="top" data-bar="#ffffff"><div class="wrap two"><h1>Industries</h1><p class="lede">We go deep in ${COUNT(INDUSTRIES).toLowerCase()} fields, with products made for the people who work in them.</p></div></section><div class="worlds">${INDUSTRIES.map(world).join('')}</div>`;

PAGES.innovation = () => `<section class="mind first" data-bar="#06130d" data-dark><div class="wrap"><h1>Innovation that shows its work</h1><p class="lede">Every product follows the same three steps. Something comes in, the software works on it, and a person gets a result they can use.</p><div class="lanes">${lanes()}</div></div></section>
  <section class="spot" data-bar="#b5e4ea" style="--c:#b5e4ea;--d:#06424c"><div class="wrap two"><div><h2>AI that drafts, people who decide</h2><p>The eqomOS catalogue engine reads a product photo, writes the listing and prepares the images. Nothing goes live until someone approves it.</p><ul class="facts"><li><b>Costs first</b>Bulk jobs show an estimate and wait for a yes.</li><li><b>On the record</b>Each AI call is logged with its model, version, time and cost.</li><li><b>Your choice</b>Pick the model provider for each task.</li></ul><p class="cta"><a class="btn ink" href="#eqomos">See eqomOS</a></p></div><div class="faceai">${MOCKS.eqomos()}</div></div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap two"><h2>The technology underneath</h2><ul><li><h3>Image analysis</h3><p>Caslite measures hair and scalp from microscope images. eqomOS reads products, labels and barcodes from photos.</p></li><li><h3>Workflow automation</h3><p>7Rights flags shipments past their turnaround time. eqomOS sends messages when customers act.</p></li><li><h3>Search</h3><p>Titanium retrieves business records. eqomOS lets shoppers search by meaning or with an image.</p></li><li><h3>Open connections</h3><p>7Rights and eqomOS connect to other systems through APIs.</p></li></ul></div></section>`;

PAGES.about = () => `<section class="top" data-bar="#ffffff"><div class="wrap"><h1 class="long">We are a product company that likes hard, specific problems.</h1></div></section>
  <section class="calm" data-bar="#ffffff"><div class="wrap"><p class="words">A cat sees well in the dark. That’s the idea behind our name: help people see clearly where the work is complicated.</p></div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap two"><h2>How we build</h2><ul><li><h3>Start with the work</h3><p>We learn how a clinic, a hub or an office really runs before we design a screen.</p></li><li><h3>Keep it plain</h3><p>Simple technology, explained without jargon.</p></li><li><h3>Leave people in charge</h3><p>Software should do the measuring, sorting and drafting. People make the decisions.</p></li><li><h3>Own what we make</h3><p>The team that builds a product also supports it.</p></li></ul></div></section>
  <section class="worth" data-bar="#0c3f2a" data-dark style="--d:#0c3f2a"><div class="wrap two"><h2>Our aim is a family of products that each do one job very well.</h2><p><a href="#products">See the products</a></p></div></section>`;

PAGES.contact = () => `<section class="top" data-bar="#ffffff"><div class="wrap two"><div><h1>Contact</h1><p class="lede">Tell us which product you’re interested in and what you need it to do.</p><p class="mail"><a href="mailto:chai@catseyetech.in">chai@catseyetech.in</a></p></div>
  <form id="ask"><label for="about">Product</label><select id="about"><option>Not sure yet</option>${PRODUCTS.map((p) => `<option>${p.name}</option>`).join('')}</select><label for="need">What do you need?</label><textarea id="need" rows="5" placeholder="A few lines about your work"></textarea><p class="cta"><button class="btn ink" type="submit">Copy message</button><a class="plain" id="send" href="mailto:chai@catseyetech.in">Open in email</a></p><p id="done" role="status"></p></form></div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap offices"><address><h2>Navi Mumbai</h2>PH 3, Labdhi CHS, Sector 8<br>Koperkhairane 400709, India<br><a href="tel:+912241231340">+91 22 4123 1340</a></address><address><h2>Georgia, USA</h2>5840 Lanier Valley Parkway<br>Sugar Hill, GA 30518<br><a href="tel:+16789408858">+1 678 940 8858</a></address><address><h2>Muscat</h2>Flat 404, Al-Asfoor Plaza<br>Al-Nadha Street, Al-Qurum, Oman<br><a href="tel:+96824572882">+968 2457 2882</a></address></div></section>`;
