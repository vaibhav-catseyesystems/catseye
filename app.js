// Navigation between pages, and the scroll-driven motion.
{
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const home = $('#home'), page = $('#page'), bar = $('#bar');
  gsap.registerPlugin(ScrollTrigger);
  history.scrollRestoration = 'manual';

  const main = PRACTICES.filter((p) => p.main);
  $('#track').innerHTML = main.map((p) => `<article class="panel" data-bar="${p.color}" style="--c:${p.color};--d:${p.deep}"><div class="text"><h2>${p.name}</h2><p class="lede">${p.line}</p><p>${p.summary}</p><p class="cta"><a class="btn ink" href="#${p.id}">Explore this practice</a></p></div>${MOCKS[p.mock]()}</article>`).join('');
  $('#dots').innerHTML = main.map((p, i) => `<button data-n="${i}">${p.name}</button>`).join('');
  $('#home .path').innerHTML = steps();
  $('#foot').innerHTML = `<div><b>Expertise</b>${PRACTICES.map((p) => `<a href="#${p.id}">${p.name}</a>`).join('')}</div><div><b>Company</b><a href="#industries">Industries</a><a href="#approach">Our Approach</a><a href="#insights">Insights</a><a href="#about">About</a></div><div><b>Contact</b><a href="#contact">Speak to a consultant</a><a href="mailto:${ENQUIRY.email}">${ENQUIRY.email}</a><a href="tel:+912241231340">+91 22 4123 1340</a></div><div><b>More</b><a href="#privacy">Privacy Notice</a><a href="https://www.linkedin.com/company/catseye-systems/">LinkedIn</a></div>`;

  // The header takes the colour of whatever section is beneath it.
  let ticking = false;
  const paintBar = () => {
    ticking = false;
    const under = $$('[data-bar]').find((s) => { const r = s.getBoundingClientRect(); return r.height && r.top <= 36 && r.bottom > 36; });
    if (!under) return;
    const hero = under.matches('.hero');
    const through = hero && (window.heroProgress || 0) > 0.66;
    bar.classList.toggle('dark', 'dark' in under.dataset && !through);
    bar.classList.toggle('veil', hero && !through);
    bar.style.backgroundColor = hero ? 'transparent' : under.dataset.bar;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paintBar); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  let motion;
  const animate = (root) => {
    motion?.revert();
    motion = gsap.matchMedia();
    motion.add({ calm: '(prefers-reduced-motion: reduce)', wide: '(min-width: 1000px) and (min-height: 560px)', any: 'all' }, ({ conditions }) => {
      const { calm, wide } = conditions;
      const worlds = $('.worlds', root);
      if (worlds) worlds.style.backgroundColor = INDUSTRIES[0].color;
      if (calm) {
        for (const w of $$('.world', root)) w.style.backgroundColor = w.dataset.color;
        return () => { for (const w of $$('.world', root)) w.style.backgroundColor = ''; };
      }

      for (const el of $$('.words', root)) {
        const text = el.textContent;
        el.innerHTML = text.split(' ').map((w) => `<span>${w}</span>`).join(' ');
        gsap.fromTo(el.children, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true } });
      }
      for (const w of $$('.world', root)) {
        const paint = () => gsap.to(worlds, { backgroundColor: w.dataset.color, duration: 0.6, overwrite: 'auto' });
        ScrollTrigger.create({ trigger: w, start: 'top 55%', end: 'bottom 55%', onEnter: paint, onEnterBack: paint });
        gsap.fromTo($('.art', w), { yPercent: 14, scale: 1.18 }, { yPercent: -14, scale: 1, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.fromTo($('h2', w), { xPercent: 7 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'top 20%', scrub: true } });
      }
      const path = $('.steps', root);
      if (path) gsap.fromTo(path, { '--go': 0 }, { '--go': 1, ease: 'none', scrollTrigger: { trigger: path, start: 'top 88%', end: 'top 35%', scrub: true } });
      const cover = $('.cover .mock', root);
      if (cover) gsap.fromTo(cover, { scale: 0.9, transformOrigin: '50% 0' }, { scale: 1, ease: 'none', scrollTrigger: { trigger: cover, start: 'top 85%', end: 'top 25%', scrub: true } });

      if (root !== home) return;
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => { window.heroProgress = s.progress; onScroll(); } } })
        .to('.pitch', { yPercent: -18, autoAlpha: 0, duration: 0.26, ease: 'power1.in' }, 0.02)
        .fromTo('.portal', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'power2.in' }, 0.38)
        .to('#eye', { autoAlpha: 0, duration: 0.08 }, 0.78)
        .to({}, { duration: 0.14 }, 0.86);

      if (!wide) return;
      const gallery = $('.gallery'), track = $('#track'), count = main.length;
      gallery.classList.add('slide');
      gallery.dataset.bar = 'transparent';
      gallery.style.height = `${100 + (count - 1) * 110}vh`;
      const dots = $$('#dots button');
      const mark = (n) => dots.forEach((d, i) => d.setAttribute('aria-current', i === n));
      mark(0);
      const trigger = gsap.to(track, { x: () => -(count - 1) * innerWidth, ease: 'none', scrollTrigger: { trigger: gallery, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true, onUpdate: (s) => mark(Math.round(s.progress * (count - 1))) } }).scrollTrigger;
      const jump = (n, smooth) => scrollTo({ top: trigger.start + ((trigger.end - trigger.start) * n) / (count - 1), behavior: smooth ? 'smooth' : 'auto' });
      const click = (e) => { const b = e.target.closest('button'); if (b) jump(+b.dataset.n, true); };
      const focus = (e) => { const n = $$('.panel').indexOf(e.target.closest('.panel')); track.parentNode.scrollLeft = 0; if (e.target.matches(':focus-visible') && Math.abs(trigger.progress * (count - 1) - n) > 0.4) jump(n); };
      $('#dots').addEventListener('click', click);
      track.addEventListener('focusin', focus);
      return () => { gallery.classList.remove('slide'); delete gallery.dataset.bar; gallery.style.height = ''; $('#dots').removeEventListener('click', click); track.removeEventListener('focusin', focus); };
    });
  };

  // Enquiry form. Answers are kept for this tab, so moving between pages doesn't lose them.
  const KEY = 'catseye-enquiry-2';
  let draft = { practice: [] };
  try { draft = { ...draft, ...JSON.parse(sessionStorage.getItem(KEY)) }; } catch {}
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(draft)); } catch {} };
  const summary = () => [
    ['Practice', draft.practice.join(', ')], ['Requirement', draft.brief], ['Name', draft.name], ['Organisation', draft.org],
    ['Work email', draft.email], ['Phone', draft.phone], ['Preferred contact', draft.via],
  ].filter(([, v]) => v && v.trim());

  const contact = () => {
    const form = $('#ask');
    if (!form) return;
    for (const box of $$('[name=practice]', form)) box.checked = draft.practice.includes(box.value);
    for (const el of $$('textarea, select, .pair input', form)) if (draft[el.name]) el.value = draft[el.name];
    form.addEventListener('input', (e) => {
      const { name, type } = e.target;
      if (e.target.hasAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); $('#wrong').textContent = ''; }
      if (type === 'checkbox') draft[name] = $$(`[name=${name}]:checked`, form).map((b) => b.value);
      else draft[name] = e.target.value;
      keep();
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      draft.via = $('#f-via').value;
      const email = (draft.email || '').trim();
      const checks = [['#f-name', (draft.name || '').trim(), 'Please add your name.'], ['#f-email', /^\S+@\S+\.\S+$/.test(email), 'Please add a work email we can reply to.']];
      checks.unshift(['#f-brief', (draft.brief || '').trim(), 'Please add a line or two about your requirement.']);
      if (draft.via === 'Phone') checks.push(['#f-phone', (draft.phone || '').trim(), 'Please add a phone number, or choose email.']);
      for (const el of $$('[aria-invalid]', form)) el.removeAttribute('aria-invalid');
      const bad = checks.find((c) => !c[1]);
      $('#wrong').textContent = bad ? bad[2] : '';
      if (bad) { $(bad[0], form).setAttribute('aria-invalid', 'true'); $(bad[0], form).focus(); return; }
      if (ENQUIRY.endpoint) {
        const button = $('button[type=submit]', form);
        button.disabled = true;
        try {
          const res = await fetch(ENQUIRY.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(summary())) });
          if (!res.ok) throw new Error(res.status);
          draft = { practice: [] };
          keep();
          finish('Thank you. Your enquiry has been sent.', false);
        } catch { $('#wrong').textContent = `Your enquiry wasn’t sent. Please try again, or email ${ENQUIRY.email}.`; }
        button.disabled = false;
      } else finish('Your enquiry is ready to send', true);
    });
  };
  const finish = (title, manual) => {
    const box = $('#ready'), lines = summary();
    const text = lines.map(([k, v]) => `${k}: ${v}`).join('\n');
    box.innerHTML = `<h2></h2>${manual ? `<p>It hasn’t been sent yet. Open it in your email app, or copy it and send it to ${ENQUIRY.email}.</p><dl></dl><p class="cta"><a class="btn ink" id="mail">Open in email</a><button class="btn ghost" id="copy">Copy</button><button class="btn ghost" id="edit">Change answers</button></p><p id="done" role="status"></p>` : ''}`;
    $('h2', box).textContent = title;
    $('#ask').hidden = true;
    box.hidden = false;
    if (manual) {
      for (const [k, v] of lines) { const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; row.append(dt, dd); $('dl', box).append(row); }
      $('#mail').href = `mailto:${ENQUIRY.email}?subject=${encodeURIComponent(`Website enquiry: ${draft.practice.join(', ') || 'General'}`)}&body=${encodeURIComponent(text)}`;
      $('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); $('#done').textContent = 'Copied.'; } catch { $('#done').textContent = 'Copying was blocked. Please select the text above instead.'; } });
      $('#edit').addEventListener('click', () => { box.hidden = true; $('#ask').hidden = false; $('[name=practice]').focus(); });
    }
    box.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'center' });
    ScrollTrigger.refresh();
  };
  document.addEventListener('click', (e) => { const name = e.target.closest('[data-about]')?.dataset.about; if (name && !draft.practice.includes(name)) { draft.practice.push(name); keep(); } });

  const show = (first) => {
    const hash = decodeURIComponent(location.hash.slice(1));
    const key = { products: 'expertise', innovation: 'approach' }[hash] || hash; // older links
    const industry = INDUSTRIES.some((i) => i.id === key);
    const name = industry ? 'industries' : PAGES[key] ? key : 'home';
    const isHome = name === 'home';
    motion?.revert();
    motion = null;
    home.hidden = !isHome;
    page.hidden = isHome;
    page.innerHTML = isHome ? '' : PAGES[name]();
    const root = isHome ? home : page;
    const practice = PRACTICES.find((p) => p.id === name);
    for (const a of $$('#nav a')) { const id = a.hash.slice(1); a.toggleAttribute('data-here', id === name || (id === 'expertise' && !!practice)); }
    closeMenu();
    contact();
    const columns = $$('.columns a');
    for (const c of columns) for (const ev of ['pointerenter', 'focus']) c.addEventListener(ev, () => columns.forEach((x) => x.classList.toggle('open', x === c)));
    scrollTo(0, 0);
    window.heroProgress = 0;
    animate(root);
    ScrollTrigger.refresh();
    if (industry) $(`[data-id="${key}"]`, page).scrollIntoView();
    if (!first) root.focus({ preventScroll: true });
    paintBar();
  };
  const menu = $('#menu');
  const closeMenu = () => { menu.setAttribute('aria-expanded', 'false'); bar.classList.remove('open'); };
  menu.addEventListener('click', () => { const open = bar.classList.toggle('open'); menu.setAttribute('aria-expanded', open); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  // A link to the page already showing should still take you to its top.
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === (location.hash || '#home')) { e.preventDefault(); show(); } });
  addEventListener('hashchange', () => show());
  show(true);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
