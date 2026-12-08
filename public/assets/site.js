(() => {
  const d = document, root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const lv = root.lang === 'lv';
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const motion = root.classList.contains('motion') && hasGsap;
  if (!motion) root.classList.remove('motion');

  /* Latvian time (Europe/Riga zone), where the page shows one */
  const clock = $('[data-clock]');
  if (clock) {
    const f = new Intl.DateTimeFormat(lv ? 'lv-LV' : 'en-GB', { timeZone: 'Europe/Riga', hour: '2-digit', minute: '2-digit' });
    const tick = () => { clock.textContent = f.format(new Date()); };
    tick(); setInterval(tick, 20000);
  }

  /* Copy address */
  $$('[data-copy]').forEach(btn => {
    const label = $('[data-copy-label]', btn), idle = label.textContent;
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); }
      catch { location.href = 'mailto:' + btn.dataset.copy; return; }
      label.textContent = btn.dataset.copied || 'Copied';
      setTimeout(() => { label.textContent = idle; }, 2200);
    });
  });

  /* mailto: does nothing when the visitor has no mail app set up, so every email link also copies the address and says so */
  const toast = d.createElement('p');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  d.body.append(toast);
  let toastT;
  d.addEventListener('click', e => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a || !navigator.clipboard) return;
    const addr = a.getAttribute('href').slice(7);
    navigator.clipboard.writeText(addr).then(() => {
      toast.textContent = lv ? `Adrese ${addr} nokopēta. Ja e-pasta lietotne neatvērās, ielīmējiet to savā e-pastā.` : `${addr} copied. If no mail app opened, paste it into your email.`;
      toast.classList.add('is-on');
      clearTimeout(toastT);
      toastT = setTimeout(() => toast.classList.remove('is-on'), 6000);
    }, () => {});
  });

  /* Films play while on screen; with reduced motion they wait for the viewer */
  const films = $$('video[data-film]').filter(v => !v.closest('.hero'));
  if (motion) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { threshold: .35 });
    films.forEach(v => io.observe(v));
  } else films.forEach(v => { v.controls = true; });

  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Nav: solid once past the first screen, dark over dark sections */
  const nav = $('[data-nav]');
  ScrollTrigger.create({ start: () => innerHeight * .8, end: 'max', onToggle: s => nav.classList.toggle('is-solid', s.isActive) });
  ScrollTrigger.create({ trigger: '.contact', start: 'top top+=30', end: 'max', onToggle: s => nav.classList.toggle('is-dark', s.isActive) });

  if (!motion) return;

  /* Smooth scroll, shared with the 3D hero through ScrollTrigger */
  const lenis = new Lenis({ lerp: .1 });
  window.siteLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  /* Headings rise line by line as they arrive */
  if (window.SplitText) {
    $$('.h2, .case__name').filter(h => !h.closest('.hero, .services')).forEach(h => SplitText.create(h, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: self => gsap.from(self.lines, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: h, start: 'top 88%', once: true } })
    }));
  }

  /* The contact slab opens out of the page the way the showcases do */
  const contact = $('.contact');
  if (contact) gsap.fromTo(contact, { clipPath: 'inset(10% 5% 0% 5% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: contact, start: 'top bottom', end: 'top 30%', scrub: true } });

  /* Showcases: the stage opens, devices drift at their own depth */
  $$('.showcase').forEach(sc => {
    gsap.fromTo(sc, { clipPath: 'inset(8% 6% 8% 6% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sc, start: 'top bottom', end: 'top 35%', scrub: true } });
    $$('[data-speed]', sc.closest('.showcase-wrap') || sc).forEach(el => {
      const v = parseFloat(el.dataset.speed);
      gsap.fromTo(el, { yPercent: v }, { yPercent: -v, ease: 'none', scrollTrigger: { trigger: sc, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  /* Magnetic buttons on fine pointers */
  if (matchMedia('(pointer:fine)').matches) {
    $$('.btn--primary, .mail').forEach(el => {
      const qx = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3' }), qy = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .25); qy((e.clientY - r.top - r.height / 2) * .35); });
      el.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  /* Anchors go through the smooth scroller; service links land on their chapter of the 3D hero */
  const svcIds = ['services', 'svc-web', 'svc-apps', 'svc-ai', 'svc-auto', 'svc-data', 'svc-sec', 'svc-video'];
  const scrollToId = (id, immediate) => {
    if (!id || id === 'top') return lenis.scrollTo(0, { immediate });
    const ch = svcIds.indexOf(id);
    if (ch > -1 && window.world && window.world.chapterScroll) return lenis.scrollTo(window.world.chapterScroll(Math.max(0, ch - 1)), { immediate, duration: 1.6 });
    const t = d.getElementById(id);
    if (t) lenis.scrollTo(t, { offset: -nav.offsetHeight + 1, immediate, duration: 1.4 });
  };
  window.siteScrollTo = scrollToId;
  d.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('skip')) return;
    const id = a.getAttribute('href').slice(1);
    if (id && !d.getElementById(id)) return;
    e.preventDefault();
    scrollToId(id);
    history.replaceState(null, '', id ? '#' + id : location.pathname);
  });

  const settle = () => ScrollTrigger.refresh();
  addEventListener('load', () => {
    settle();
    if (location.hash.length > 1) requestAnimationFrame(() => scrollToId(location.hash.slice(1), true));
  });
  d.fonts && d.fonts.ready.then(settle);
})();
