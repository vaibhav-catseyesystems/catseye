// HTML for every page other than the homepage, plus the pieces both share.
const PAGES = {};
const practiceBy = (id) => PRACTICES.find((p) => p.id === id);
const capital = (s) => s[0].toUpperCase() + s.slice(1);

const ART = {
  strands: Array.from({ length: 13 }, (_, i) => `<path d="M${i * 66 - 40} 820C${i * 66 + 60} 600 ${i * 66 - 130} 380 ${i * 66 + 40 + (i % 3) * 30} -20" stroke-width="${6 + (i * 7) % 17}"/>`).join(''),
  routes: [90, 210, 330, 450, 570, 690].map((y, i) => `<path stroke-width="14" d="M-20 ${y}H${180 + i * 50}Q${230 + i * 50} ${y} ${230 + i * 50} ${y + (i % 2 ? -60 : 60)}T${280 + i * 50} ${y + (i % 2 ? -120 : 120)}H840"/>`).join('') + [[180, 90], [430, 330], [600, 570], [330, 690]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="currentColor"/>`).join(''),
  ripples: Array.from({ length: 9 }, (_, i) => `<circle cx="470" cy="400" r="${40 + i * 58}" stroke-width="${20 - i * 2}"/>`).join(''),
  blocks: Array.from({ length: 16 }, (_, i) => `<path stroke-width="10" d="M${70 + (i % 4) * 190} ${40 + Math.floor(i / 4) * 190}h130v130h-130Z"/>${(i * 7) % 5 < 2 ? `<circle cx="${135 + (i % 4) * 190}" cy="${105 + Math.floor(i / 4) * 190}" r="30" fill="currentColor"/>` : ''}`).join(''),
  bars: [220, 330, 280, 450, 390, 560, 640].map((h, i) => `<path stroke-width="58" d="M${110 + i * 105} 860V${800 - h}"/>`).join(''),
  fields: Array.from({ length: 12 }, (_, i) => `<path stroke-width="${8 + i}" d="M-20 ${130 + i * 62}Q220 ${40 + i * 62} 430 ${120 + i * 62}T840 ${90 + i * 62}"/>`).join(''),
};
const art = (name) => `<svg class="art" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor">${ART[name]}</g></svg>`;

const list = (rows) => `<ul>${rows.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`;
const steps = () => `<ol class="steps">${STEPS.map(([name]) => `<li>${name}</li>`).join('')}</ol>`;
const enquire = (title, text, button, about = '') => `<section class="worth" data-bar="#0c3f2a" data-dark style="--d:#0c3f2a"><div class="wrap two"><h2>${title}</h2><div>${text ? `<p>${text}</p>` : ''}<p class="cta"><a class="btn" href="#contact" data-about="${about}">${button}</a></p></div></div></section>`;

const world = (w) => `<div class="world" data-color="${w.color}" data-bar="${w.color}" data-id="${w.id}">${art(w.art)}<div class="wrap"><h2>${w.name}</h2><p>${w.text}</p><p class="uses">${w.practices.map((id) => `<a href="#${id}">${practiceBy(id).name}</a>`).join('')}</p></div></div>`;

PAGES.expertise = () => `<section class="shelf" data-bar="#ffffff"><div class="wrap two"><h1>Our expertise</h1><p class="lede">Advisory expertise combined with hands-on architecture, engineering and implementation.</p></div>
  <div class="wrap columns">${PRACTICES.map((p) => `<a href="#${p.id}" style="--c:${p.color}"><h2>${p.name}</h2><p class="tag">${p.line}</p><p>${p.summary}</p><p class="go">See this practice</p></a>`).join('')}</div></section>
  ${enquire('Let us solve your next technology challenge.', 'Speak with our team about your AI governance, autonomous systems or cybersecurity requirements.', 'Discuss your requirement')}`;

const practicePage = (p) => {
  const next = PRACTICES[(PRACTICES.indexOf(p) + 1) % PRACTICES.length];
  const [first, ...rest] = p.intro;
  return `<article style="--c:${p.color};--d:${p.deep}"><section class="cover" data-bar="${p.color}"><div class="wrap"><div class="two"><h1>${p.name}</h1><div><p class="lede">${p.line}</p><p class="cta"><a class="btn ink" href="#contact" data-about="${p.name}">${p.cta}</a></p></div></div>${MOCKS[p.mock]()}</div></section>
  <section class="calm lead" data-bar="#ffffff"><div class="wrap"><p class="words">${first}</p>${rest.map((t) => `<p class="lede after">${t}</p>`).join('')}${p.links ? `<p class="sources">Read the source: ${p.links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</p>` : ''}</div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap two"><h2>${p.listTitle}</h2>${list(p.does)}</div></section>
  ${p.id === 'cybersecurity' ? `<a class="next slim" data-bar="${practiceBy('dpdp').color}" href="#dpdp" style="--c:${practiceBy('dpdp').color}"><span class="wrap"><span>Data protection by design</span><b>DPDP & Data Privacy</b></span></a>` : ''}
  ${p.extra ? `<section class="spot" data-bar="${p.color}"><div class="wrap two"><h2>${p.extra[0]}</h2><div>${p.extra[1].map((t) => `<p>${t}</p>`).join('')}</div></div></section>` : ''}
  ${enquire(p.line, '', p.cta, p.name)}
  ${p.id === 'cybersecurity' ? '' : `<a class="next" data-bar="${next.color}" href="#${next.id}" style="--c:${next.color}"><span class="wrap"><span>Next</span><b>${next.name}</b></span></a>`}</article>`;
};
for (const p of PRACTICES) PAGES[p.id] = () => practicePage(p);

PAGES.industries = () => `<section class="top" data-bar="#ffffff"><div class="wrap"><h1 class="long">Specialised technology expertise across sectors</h1><p class="lede after">Our practices address sector-specific technology requirements while adapting to the operational, regulatory and security context of each organisation.</p></div></section><div class="worlds">${INDUSTRIES.map(world).join('')}</div>
  <section class="tellmore after-worlds" data-bar="#ffffff"><div class="wrap two"><h2>Sector-specific engagements</h2><div><p>We assess the business objective, operating environment and technical requirements before recommending an architecture or implementation approach. Our engagement may cover an independent assessment, a focused engineering assignment or an end-to-end implementation.</p><p class="cta"><a class="btn ink" href="#contact">Discuss a sector-specific requirement</a></p></div></div></section>`;

PAGES.approach = () => `<section class="mind first" data-bar="#06130d" data-dark><div class="wrap"><h1 class="long">From consulting to engineering and implementation</h1><p class="lede">Every engagement begins with understanding the business problem. Our consulting methodology establishes what needs to change, how the technology should work, how it will be validated and how it will remain governable over time.</p>
  <ol class="stages">${STEPS.map(([name, text, out]) => `<li><h2>${name}</h2><p>${text}</p><p class="out"><b>Deliverable</b>${capital(out)}</p></li>`).join('')}</ol></div></section>
  <section class="does after-dark" data-bar="#ffffff"><div class="wrap two"><h2>Engagement models</h2>${list(ENGAGEMENTS)}</div></section>
  ${enquire('Start with the problem you need to solve.', '', 'Speak to our consulting team')}`;

PAGES.insights = () => `<section class="top" data-bar="#ffffff"><div class="wrap"><h1 class="long">Perspectives on intelligent and secure technology</h1><p class="lede after">Explore practical perspectives on AI governance, autonomous systems, cybersecurity, privacy engineering and the evolving relationship between technology and risk.</p></div></section>
  <section class="topics" data-bar="#ffffff"><div class="wrap">${TOPICS.some((t) => !t[1]) ? '<p class="dim">Coming soon</p>' : ''}<ul>${TOPICS.map(([t, link]) => `<li>${link ? `<a href="${link}">${t}</a>` : t}</li>`).join('')}</ul></div></section>`;

PAGES.about = () => `<section class="top" data-bar="#ffffff"><div class="wrap about"><h1 class="long">Specialised expertise. Engineering depth.</h1><img src="eye.png" width="504" height="457" alt="Catseye eye logo"></div></section>
  <section class="calm lead" data-bar="#ffffff"><div class="wrap"><p class="words">${ABOUT[0]}</p><div class="prose">${ABOUT.slice(1).map((t) => `<p>${t}</p>`).join('')}</div></div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap two"><h2>What differentiates us</h2>${list(DIFFERENCES)}</div></section>
  <section class="worth" data-bar="#0c3f2a" data-dark style="--d:#0c3f2a"><div class="wrap two"><h2>Established in 2010</h2><div><p>With enterprise technology and systems integration experience across complex business and operational environments.</p><p class="cta"><a class="btn" href="#approach">Discover how we work</a></p></div></div></section>`;

PAGES.privacy = () => `<section class="top" data-bar="#ffffff"><div class="wrap"><h1>Privacy Notice</h1><p class="lede after">Our privacy notice is being prepared and will be published here before this website collects any enquiries.</p></div></section>`;

const chips = (name, options) => options.map((v) => `<label class="chip"><input type="checkbox" name="${name}" value="${v}"><span>${v}</span></label>`).join('');
PAGES.contact = () => `<section class="top" data-bar="#ffffff"><div class="wrap two enquiry"><div><h1>Let us discuss your technology challenge.</h1><p class="lede">Whether you are evaluating AI governance, developing mission-specific drone software or strengthening your cybersecurity and data privacy capabilities, our team can help identify a practical way forward.</p><p class="also">Consulting enquiries, technical partnerships and implementation opportunities are welcome.</p><p class="mail"><a href="mailto:${ENQUIRY.email}">${ENQUIRY.email}</a></p></div>
  <form id="ask" novalidate>
    <fieldset><legend>Consulting practice</legend><div class="chips">${chips('practice', [...PRACTICES.map((p) => p.name), 'Not sure yet'])}</div></fieldset>
    <label for="f-brief">Brief requirement</label><textarea id="f-brief" name="brief" rows="5" placeholder="What are you trying to do, and what is in the way?"></textarea>
    <div class="pair"><p><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name"></p><p><label for="f-org">Organisation</label><input id="f-org" name="org" autocomplete="organization"></p><p><label for="f-email">Work email</label><input id="f-email" name="email" type="email" autocomplete="email"></p><p><label for="f-phone">Phone (optional)</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></p></div>
    <label for="f-via">Preferred contact method</label><select id="f-via" name="via"><option>Email</option><option>Phone</option></select>
    <p id="wrong" role="alert"></p>
    <p class="cta"><button class="btn ink" type="submit">${ENQUIRY.endpoint ? 'Send enquiry' : 'Prepare enquiry'}</button></p>
    ${ENQUIRY.endpoint ? '' : '<p class="dim">This form doesn’t send by itself yet. It prepares an email for you to send.</p>'}
  </form><div id="ready" tabindex="-1" hidden></div></div></section>
  <section class="does" data-bar="#ffffff"><div class="wrap offices"><address><h2>Navi Mumbai</h2>Office No. 1603, 16th Floor, Building No. B1, Atrium B<br>Rupa Solitaire, Sector 1, Millennium Business Park<br>MIDC Industrial Area, Mahape<br>Navi Mumbai, Maharashtra 400710, India<br><a href="tel:+912241231340">+91 22 4123 1340</a></address><address><h2>Georgia, USA</h2>5840 Lanier Valley Parkway<br>Sugar Hill, GA 30518<br><a href="tel:+16789408858">+1 678 940 8858</a></address><address><h2>Tallinn, Estonia</h2>Sepapaja tn 6<br>Tallinn 15551, Estonia</address></div></section>`;
