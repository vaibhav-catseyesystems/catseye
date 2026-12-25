// Navigation between pages, and the scroll-driven motion.
{
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const home = $('#home'), page = $('#page'), bar = $('#bar');
  gsap.registerPlugin(ScrollTrigger);
  history.scrollRestoration = 'manual';

  $('.say .words').textContent = `${COUNT(PRODUCTS)} products. ${COUNT(INDUSTRIES)} industries. ${$('.say .words').textContent.trim()}`;
  $('#track').innerHTML = PRODUCTS.map((p) => `<article class="panel" data-bar="${p.color}" style="--c:${p.color};--d:${p.deep}"><div class="text"><p class="tag">${industryOf(p).name}</p><h2>${p.name}</h2><p class="lede">${p.line}</p><p>${p.problem}</p><p class="cta"><a class="btn ink" href="#${p.id}">Explore ${p.short || p.name}</a></p></div>${MOCKS[p.mock]()}</article>`).join('');
  $('#dots').innerHTML = PRODUCTS.map((p, i) => `<button data-n="${i}">${p.short || p.name}</button>`).join('');
  $('#worlds').innerHTML = INDUSTRIES.map(world).join('');
  $('#home .lanes').innerHTML = lanes();
  $('#foot').innerHTML = `<div><b>Products</b>${PRODUCTS.map((p) => `<a href="#${p.id}">${p.name}</a>`).join('')}</div><div><b>Industries</b>${INDUSTRIES.map((i) => `<a href="#${i.id}">${i.name}</a>`).join('')}</div><div><b>Company</b><a href="#innovation">Innovation</a><a href="#about">About</a><a href="#contact">Contact</a><a href="https://www.linkedin.com/company/catseye-systems/">LinkedIn</a></div><div><b>Contact</b><a href="mailto:chai@catseyetech.in">chai@catseyetech.in</a><a href="tel:+912241231340">+91 22 4123 1340</a></div>`;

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
      const cover = $('.cover .mock', root);
      if (cover) gsap.fromTo(cover, { scale: 0.9, transformOrigin: '50% 0' }, { scale: 1, ease: 'none', scrollTrigger: { trigger: cover, start: 'top 85%', end: 'top 25%', scrub: true } });

      if (root !== home) return;
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => { window.heroProgress = s.progress; onScroll(); } } })
        .to('.pitch', { yPercent: -18, autoAlpha: 0, duration: 0.26, ease: 'power1.in' }, 0.02)
        .fromTo('.portal', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'power2.in' }, 0.38)
        .to('#eye', { autoAlpha: 0, duration: 0.08 }, 0.78)
        .to({}, { duration: 0.14 }, 0.86);

      if (!wide) return;
      const gallery = $('.gallery'), track = $('#track'), count = PRODUCTS.length;
      gallery.classList.add('slide');
      gallery.dataset.bar = 'transparent';
      gallery.style.height = `${100 + (count - 1) * 75}vh`;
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

  const draft = { about: '', need: '' };
  const contact = () => {
    const about = $('#about'), need = $('#need');
    if (!about) return;
    if (draft.about) about.value = draft.about;
    need.value = draft.need;
    const text = () => `Product: ${about.value}\n\n${need.value}`;
    const sync = () => { draft.about = about.value; draft.need = need.value; $('#send').href = `mailto:chai@catseyetech.in?subject=${encodeURIComponent(`Catseye enquiry: ${about.value}`)}&body=${encodeURIComponent(text())}`; };
    sync();
    $('#ask').addEventListener('input', sync);
    $('#ask').addEventListener('submit', async (e) => {
      e.preventDefault();
      try { await navigator.clipboard.writeText(text()); $('#done').textContent = 'Copied. Paste it into an email to chai@catseyetech.in.'; }
      catch { $('#done').textContent = 'Copying was blocked. Please email chai@catseyetech.in.'; }
    });
  };
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-about]'); if (a) draft.about = a.dataset.about; });

  const show = (first) => {
    const key = decodeURIComponent(location.hash.slice(1));
    const industry = INDUSTRIES.some((i) => i.id === key);
    const name = industry ? 'industries' : PAGES[key] ? key : 'home';
    const isHome = name === 'home';
    motion?.revert();
    motion = null;
    home.hidden = !isHome;
    page.hidden = isHome;
    page.innerHTML = isHome ? '' : PAGES[name]();
    const root = isHome ? home : page;
    const product = PRODUCTS.find((p) => p.id === name);
    for (const a of $$('#nav a')) { const id = a.hash.slice(1); a.toggleAttribute('data-here', id === name || (id === 'products' && !!product)); }
    closeMenu();
    contact();
    if (name === 'innovation') $('[data-face="AI listing"]', page).click();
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
