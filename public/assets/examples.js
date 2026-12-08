/* Sample builds. The markup and examples.css are the finished state; this file only animates towards it.
   Needs: <html class="motion"> (set by the page when reduced motion is not requested), gsap and ScrollTrigger as globals.
   Without them the mocks stay as they are, and only the chart crosshair is wired up.
   Pinning is CSS position:sticky (class is-pin), so nothing here depends on ScrollTrigger refresh order or on Lenis. */
(() => {
  const d = document, root = d.documentElement;

  const init = () => {
    const sec = d.getElementById('examples');
    if (!sec) return;
    const $ = (s, c = sec) => c.querySelector(s), $$ = (s, c = sec) => [...c.querySelectorAll(s)];
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    /* Dashboard: crosshair and tooltip. Pointer and arrow keys, no motion needed. */
    const chart = $('.dash-chart');
    if (chart) {
      const plot = $('.dash-plot', chart), cur = chart.dataset.cur.split(',').map(Number), prev = chart.dataset.prev.split(',').map(Number), max = +chart.dataset.max, last = cur.length - 1;
      const mk = (cls, tag = 'span') => { const e = d.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); plot.append(e); return e; };
      const line = mk('dash-cross'), dotA = mk('dash-hit'), dotB = mk('dash-hit dash-hit--prev'), tip = mk('dash-tip', 'div');
      const head = d.createElement('p'), rows = ['November', 'October'].map((name, k) => {
        const r = d.createElement('div'), key = d.createElement('i'), v = d.createElement('b'), n = d.createElement('span');
        if (k) key.className = 'is-prev';
        n.textContent = name; r.append(key, v, n); return { r, v };
      });
      tip.append(head, rows[0].r, rows[1].r);
      const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
      const eur = v => '€' + v.toLocaleString('en-US');
      let box = null, at = -1;
      const show = i => {
        if (!box) box = plot.getBoundingClientRect();
        if (i === at) return;
        at = i;
        const x = i / last * box.width, y = v => (1 - v / max) * box.height, left = i > last * .55;
        line.style.transform = `translateX(${x}px)`;
        dotA.style.transform = `translate(${x}px,${y(cur[i])}px)`;
        dotB.style.transform = `translate(${x}px,${y(prev[i])}px)`;
        tip.style.transform = `translate(${x + (left ? -14 : 14)}px,6px)` + (left ? ' translateX(-100%)' : '');
        head.textContent = day.format(Date.UTC(2026, 10, i + 1));
        rows[0].v.textContent = eur(cur[i]); rows[1].v.textContent = eur(prev[i]);
        plot.classList.add('is-on');
      };
      const hide = () => { plot.classList.remove('is-on'); at = -1; box = null; };
      plot.addEventListener('pointermove', e => { if (!box) box = plot.getBoundingClientRect(); show(clamp(Math.round((e.clientX - box.left) / box.width * last), 0, last)); });
      plot.addEventListener('pointerleave', hide);
      chart.addEventListener('blur', hide);
      chart.addEventListener('keydown', e => {
        const i = { ArrowLeft: at < 0 ? last : at - 1, ArrowRight: at < 0 ? last : at + 1, Home: 0, End: last }[e.key];
        if (e.key === 'Escape') return hide();
        if (i === undefined) return;
        e.preventDefault(); show(clamp(i, 0, last));
      });
      addEventListener('resize', hide);
    }

    if (!root.classList.contains('motion') || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    /* A run is one timeline. Pinned: scrubbed by scroll while its unit sticks under the nav.
       Not pinned (phones, short windows): played once when it comes into view. */
    const stage = (xb, tl, pin, seconds) => {
      const wrap = $('.xb__pin', xb), unit = $('.xb__unit', xb);
      if (pin) {
        xb.classList.add('is-pin');
        ScrollTrigger.create({
          animation: tl, trigger: wrap, scrub: .6, invalidateOnRefresh: true,
          start: () => 'top ' + parseFloat(getComputedStyle(unit).top) + 'px',
          end: () => '+=' + (wrap.offsetHeight - unit.offsetHeight)
        });
      } else ScrollTrigger.create({ trigger: $('[data-run]', xb), start: 'top 62%', once: true, onEnter: () => tl.timeScale(tl.duration() / seconds).play() });
    };
    // Lists are anchored to the bottom in CSS. While a run plays, keep the newest item in view if the list is taller than its box.
    const follow = (tl, box, list, items, when) => {
      const y = i => {
        const h = list.offsetHeight, pad = parseFloat(getComputedStyle(list).paddingBottom);
        return Math.min(h - box.clientHeight, Math.max(0, h - items[i].offsetTop - items[i].offsetHeight - pad));
      };
      items.forEach((it, i) => i && tl.fromTo(list, { y: () => y(i - 1) }, { y: () => y(i), duration: .2, ease: 'power1.inOut', immediateRender: i === 1 }, when(i)));
    };
    const use = (el, id) => $('use', el).setAttribute('href', id);
    const CHECK = '/assets/icons.svg#i-check', WARN = '/assets/icons.svg#i-warn';

    /* 1. Workflow: the order travels node by node */
    const flow = c => {
      const xb = $('[data-xb=flow]'), wf = $('.wf', xb), nodes = $$('.wf-node', wf), n = nodes.length;
      const wires = $$(`.wf-wires--${c.wide ? 'h' : 'v'} [data-to]`, wf), counts = $$('.wf-count', wf), rows = $$('.wf-log li', wf), outs = $$('.wf-json', wf);
      const name = $('[data-wf-name]', wf), count = $('[data-wf-count]', wf), status = $('[data-wf-status]', wf), label = $('span', status);
      const done = label.textContent, rest = nodes.findIndex(x => x.classList.contains('is-sel'));
      const secs = rows.map(r => { const [h, m, s] = $('time', r).textContent.split(':').map(Number); return h * 3600 + m * 60 + s; });
      const T = i => .3 + i, END = T(n) + .1, dots = [];
      let sel = -1, text = '';
      const sync = () => {
        const t = tl.time(), i = t >= END ? rest : clamp(Math.floor(t - T(0) - .34), 0, n - 1), k = clamp(Math.floor(t - T(0) - .84), 0, n - 1);
        const s = t >= END ? done : t < T(0) + .34 ? 'Waiting for an order' : 'Running, ' + (secs[k] - secs[0]).toFixed(1) + ' s';
        if (s !== text) { label.textContent = text = s; status.dataset.state = t >= END ? 'done' : t < T(0) + .34 ? 'idle' : 'run'; }
        if (i === sel) return;
        sel = i;
        nodes.forEach((x, j) => x.classList.toggle('is-sel', j === i));
        outs.forEach(o => { o.hidden = o.dataset.out !== nodes[i].dataset.n; });
        const o = outs.find(o => !o.hidden);
        name.textContent = o.dataset.name; count.textContent = o.dataset.count;
      };
      const tl = gsap.timeline({ paused: !c.pin, defaults: { ease: 'none' }, onUpdate: sync });
      nodes.forEach((node, i) => {
        const t = T(i), g = wires.find(w => w.dataset.to === node.dataset.n);
        if (g) {
          const on = $('.wf-wire--on', g), dot = on.cloneNode();
          dot.setAttribute('class', 'wf-wire wf-wire--dot'); g.append(dot); dots.push(dot);
          tl.fromTo(on, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .36 }, t)
            .set(dot, { opacity: 1 }, t).fromTo(dot, { strokeDashoffset: 0 }, { strokeDashoffset: -1, duration: .36 }, t).set(dot, { opacity: 0 }, t + .36)
            .fromTo(counts.find(x => x.dataset.to === node.dataset.n), { opacity: 0 }, { opacity: 1, duration: .1 }, t + .3);
        }
        tl.fromTo(node, { opacity: .62 }, { opacity: 1, duration: .12 }, t + .34)
          .fromTo($('.wf-node__ok', node), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .16, ease: 'back.out(2.4)' }, t + .84)
          .fromTo(rows[i], { opacity: 0 }, { opacity: 1, duration: .12 }, t + .84);
      });
      tl.fromTo(rows[n], { opacity: 0 }, { opacity: 1, duration: .12 }, END).to({}, { duration: 1.2 });
      follow(tl, $('.wf-log__box', wf), $('ol', $('.wf-log__box', wf)), rows, i => (i < n ? T(i) + .84 : END) - .08);
      sync();
      stage(xb, tl, c.pin, 7);
      return () => { dots.forEach(x => x.remove()); tl.progress(1); sync(); xb.classList.remove('is-pin'); };
    };

    /* 2. Dashboard: drawn once when it comes into view */
    const dash = () => {
      const el = $('.dash'), tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: el, start: 'top 68%', once: true } });
      $$('[data-count]', el).forEach(node => {
        const txt = node.textContent, m = txt.match(/^(\D*)([\d,]+)(.*)$/), to = +m[2].replace(/,/g, ''), o = { v: 0 };
        const put = () => { node.textContent = m[1] + Math.round(o.v).toLocaleString('en-US') + m[3]; };
        put();
        tl.to(o, { v: to, duration: 1.4, ease: 'power2.out', onUpdate: put, onComplete: () => { node.textContent = txt; } }, 0);
      });
      tl.fromTo($('.dash-series', el), { clipPath: 'inset(-5% 100% -5% -5%)' }, { clipPath: 'inset(-5% -5% -5% -5%)', duration: 1.6, ease: 'power2.inOut', clearProps: 'clipPath' }, .1)
        .fromTo($$('.dash-dot, .dash-note', el), { opacity: 0 }, { opacity: 1, duration: .4 }, 1.5)
        .fromTo($$('.dash-bars__t i', el), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.1, stagger: .09 }, .2)
        .fromTo($$('.dash-bars__t b', el), { opacity: 0 }, { opacity: 1, duration: .4, stagger: .09 }, .8)
        .fromTo($$('.dash-table tbody tr, .dash-alerts li', el), { opacity: 0 }, { opacity: 1, duration: .5, stagger: .05 }, .35)
        .fromTo($$('.dash-spark', el), { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', duration: .9, ease: 'power2.inOut', stagger: .06, clearProps: 'clipPath' }, .6);
    };

    /* 3. Shop assistant: the conversation arrives message by message */
    const chat = c => {
      const xb = $('[data-xb=chat]'), shop = $('.shop', xb), box = $('.ai-log', shop), list = $('.ai-log__in', box), msgs = $$('[data-m]', list);
      const tier = $('.is-tier', shop), typing = [], when = [];
      let quoteAt = 0, t = .3;
      const tl = gsap.timeline({ paused: !c.pin, defaults: { ease: 'power2.out' }, onUpdate: () => tier.classList.toggle('is-tier', tl.time() >= quoteAt) });
      msgs.forEach((m, i) => {
        when[i] = t;
        if (m.dataset.m === 'a') {
          const ty = d.createElement('span');
          ty.className = 'ai-typing'; ty.setAttribute('aria-hidden', 'true'); ty.append(d.createElement('i'), d.createElement('i'), d.createElement('i'));
          m.append(ty); typing.push(ty);
          const parts = [...m.children].flatMap(x => x === ty ? [] : x.classList.contains('ai-quote') ? [x, ...x.children] : [x]);
          tl.set(ty, { opacity: 1 }, t).set(ty, { opacity: 0 }, t + .8);
          [...ty.children].forEach((dot, j) => tl.fromTo(dot, { y: 0, opacity: .35 }, { y: -3, opacity: 1, duration: .11, ease: 'sine.inOut', repeat: 5, yoyo: true }, t + j * .07));
          parts.forEach((p, j) => tl.fromTo(p, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .22 }, t + .8 + j * .1));
          if ('tier' in m.dataset) quoteAt = t + 1.1;
          t += 1.9 + parts.length * .1;
        } else {
          tl.fromTo(m, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .25 }, t);
          if (m.dataset.m === 'd') tl.fromTo($('.ic', m), { scale: 0 }, { scale: 1, duration: .3, ease: 'back.out(3)' }, t + .1);
          t += .75;
        }
      });
      tl.to({}, { duration: 1 });
      follow(tl, box, list, msgs, i => when[i] - .1);
      tl.eventCallback('onUpdate')();
      stage(xb, tl, c.pin, 9);
      return () => { typing.forEach(x => x.remove()); tier.classList.add('is-tier'); xb.classList.remove('is-pin'); };
    };

    /* 4. Security review: each finding is fixed and tested again, the score follows */
    const review = c => {
      const xb = $('[data-xb=sec]'), el = $('.sec', xb), rows = $$('.sec-row', el), n = rows.length, evs = $$('.sec-evi', el);
      const scoreEl = $('[data-sec-score]', el), meter = $('[data-sec-meter]', el), state = $('[data-sec-state]', el), evId = $('[data-sec-ev-id]', el), tests = $('[data-sec-tests]', el);
      const open = $$('[data-sec-open]', el), hds = $$('[data-sec-hd]', el), pass = +el.dataset.pass, start = +el.dataset.start;
      const pts = rows.map(r => +r.dataset.pts), after = pts.map((p, i) => start + pts.slice(0, i + 1).reduce((a, b) => a + b, 0));
      const hdRow = rows.findIndex(r => /header/i.test($('b', r).textContent)), checks = tests.textContent.match(/\d+/g).map(Number);
      const score = { v: start }, T = i => .3 + i, FIX = .62, END = T(n) + .3;
      const set = (em, ok, yes, no, bad = WARN) => { em.dataset.s = ok ? 'pass' : 'fail'; use(em, ok ? CHECK : bad); $('span', em).textContent = ok ? yes : no; };
      let sel = -1, fixed = -1, shown = -1;
      const sync = () => {
        const t = tl.time(), i = t >= END ? 0 : clamp(Math.floor(t - T(0)), 0, n - 1), k = clamp(Math.floor(t - T(0) - FIX + 1), 0, n), s = Math.round(score.v);
        if (s !== shown) { shown = s; scoreEl.textContent = s; set(state, s >= pass, 'Passing', 'Failing', '#xi-x'); }
        if (i !== sel) {
          sel = i;
          rows.forEach((r, j) => r.classList.toggle('is-sel', j === i));
          evs.forEach((e, j) => { e.hidden = j !== i; });
          evId.textContent = $('code', rows[i]).textContent;
        }
        if (k === fixed) return;
        rows.forEach((r, j) => {
          const em = $('[data-sec-st]', r), ok = j < k;
          if (ok && em.dataset.s !== 'pass' && fixed > -1) gsap.fromTo(em, { scale: .7 }, { scale: 1, duration: .35, ease: 'back.out(3)' });
          set(em, ok, 'Fixed', 'Open');
          $('[data-sec-fix]', r).hidden = !ok;
        });
        open.forEach(b => { b.textContent = rows.filter((r, j) => j >= k && r.dataset.sev === b.dataset.secOpen).length; });
        hds.forEach(h => set(h, k > hdRow, 'Set', 'Missing', '#xi-x'));
        set(tests.parentNode, k === n, '', '', '#xi-x');
        tests.textContent = `${checks[1] - n + k} of ${checks[1]} checks passing`;
        fixed = k;
      };
      const tl = gsap.timeline({ paused: !c.pin, defaults: { ease: 'power2.out' }, onUpdate: sync });
      rows.forEach((r, i) => {
        const from = i ? after[i - 1] : start;
        $$('.sec-diff__add, .sec-fixmeta span, .sec-evi__b', evs[i]).forEach((x, j) => tl.fromTo(x, { opacity: 0 }, { opacity: 1, duration: .12 }, T(i) + .3 + j * .04));
        tl.fromTo(score, { v: from }, { v: after[i], duration: .3, immediateRender: !i }, T(i) + FIX)
          .fromTo(meter, { scaleX: from / 100 }, { scaleX: after[i] / 100, duration: .3, immediateRender: !i }, T(i) + FIX);
      });
      tl.to({}, { duration: 1.3 });
      sync();
      stage(xb, tl, c.pin, 8);
      return () => { tl.progress(1); sync(); gsap.set(meter, { clearProps: 'transform' }); xb.classList.remove('is-pin'); };
    };

    dash();
    gsap.matchMedia().add({ wide: '(min-width:1000px)', tall: '(min-height:680px)', any: '(min-width:0px)' }, ctx => {
      const c = { wide: ctx.conditions.wide, pin: ctx.conditions.wide && ctx.conditions.tall };
      const undo = [flow(c), chat(c), review(c)];
      return () => undo.forEach(f => f());
    });
  };

  d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', init) : init();
})();
