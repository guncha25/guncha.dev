/* world.js: the 3D hero and the pinned service chapters.
   Plain deferred script, loaded after site.js. three is imported on demand from vendor/three.world.min.js.
   Contract with site.js: window.world.chapterScroll(i) returns the document scrollY where chapter i is settled.
   Chapters are the .svc articles inside #services, however many there are. */
(() => {
  'use strict';
  const d = document, root = d.documentElement, me = d.currentScript;
  const world = d.querySelector('[data-world]'), services = d.getElementById('services');
  const gsap = window.gsap, ST = window.ScrollTrigger;
  if (!world || !services || !gsap || !ST || !root.classList.contains('motion')) return;
  const hero = world.closest('.hero'), vp = world.querySelector('.world__vp'), canvas = vp.querySelector('canvas');
  const svcs = [...services.querySelectorAll('.svc')], N = svcs.length;
  if (!N) return;
  let gl = null;
  try { gl = canvas.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }); } catch (e) { /* poster stays */ }
  if (!gl) return;

  /* ---------- stage the services inside the viewport ---------- */
  vp.append(services);
  const rail = d.createElement('nav');
  rail.className = 'world__rail';
  const title = services.querySelector('.services__title');
  rail.setAttribute('aria-label', title ? title.textContent.trim() : 'Services');
  const links = svcs.map((s, i) => {
    const a = d.createElement('a'), t = d.createElement('span'), h = s.querySelector('h3').cloneNode(true);
    h.querySelectorAll('.balloon').forEach(b => b.remove());
    a.href = '#' + s.id; t.textContent = h.textContent.trim();
    a.append(t); rail.append(a);
    return a;
  });
  const cue = d.createElement('i');
  cue.className = 'world__cue'; cue.setAttribute('aria-hidden', 'true');
  vp.append(rail, cue);
  root.classList.add('is-world');
  world.style.setProperty('--chapters', N + 1);

  /* ---------- scroll: one coordinate c, 0 = hero, 1..N = chapters, N+1 = settled ---------- */
  const M = { w: 1, h: 1, start: 0, pin: 0, end: 1, x0: .4, y1: .5, mob: false };
  const measure = () => {
    const sy = window.scrollY, top = parseFloat(getComputedStyle(vp).top) || 0;
    M.w = canvas.clientWidth || 1; M.h = canvas.clientHeight || 1;
    M.start = hero.getBoundingClientRect().top + sy;
    M.pin = world.getBoundingClientRect().top + sy - top;
    M.end = M.pin + world.offsetHeight - M.h;
    M.mob = M.w < 700;
    M.x0 = (svcs[0].offsetLeft + svcs[0].offsetWidth) / M.w;
    M.y1 = 1 - Math.max(...svcs.map(s => s.offsetHeight - s.firstElementChild.offsetTop)) / M.h; // top of the tallest chapter text, whatever the frame is cut to
  };
  let cT = 0, active = -2, near = -2, cutPx = -1, onResize = null;
  const dom = st => {
    cT = st.progress * (N + 1);
    const cut = Math.max(0, Math.round(M.pin - st.scroll()));
    if (cut !== cutPx) { cutPx = cut; vp.style.setProperty('--cut', cut + 'px'); }
    const j = Math.round(cT) - 1, inRange = j >= 0 && j < N;
    vp.classList.toggle('is-route', cT > .16);
    const on = inRange && Math.abs(cT - j - 1) < .34 ? j : -1, nr = inRange ? j : -1;
    if (on !== active) {
      active = on;
      svcs.forEach((s, i) => s.classList.toggle('is-on', i === on));
      vp.classList.toggle('is-chapter', on > -1);
    }
    if (nr !== near) {
      near = nr;
      links.forEach((a, i) => i === nr ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    }
  };
  measure();
  ST.addEventListener('refreshInit', measure);
  dom(ST.create({ start: () => M.start, end: () => M.end, onUpdate: dom, onRefresh: st => { dom(st); if (onResize) onResize(); } }));

  const chapterScroll = i => Math.round(M.start + (Math.min(N - 1, Math.max(0, i | 0)) + 1) / (N + 1) * (M.end - M.start));
  window.world = { chapterScroll };
  // keyboard: a link inside a chapter that is not showing brings its chapter in
  svcs.forEach((s, i) => s.addEventListener('focusin', () => {
    if (active === i) return;
    const y = chapterScroll(i);
    if (window.siteLenis) window.siteLenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
  }));

  /* ---------- cast: real screens as slabs. kind b browser, p phone, t tablet, f film ----------
     h and m place the nearest panels of the hero cloud on wide and narrow frames: [u, v, distance, yaw, pitch, roll],
     u and v in -1..1 of the visible frame at that distance, angles in degrees. The rest trail away behind them
     in the order listed. Every slab keeps its real size, so the cloud reads as one stream of work coming out of the distance. */
  const SH = '/media/shots/', VD = '/media/video/';
  const CAST = {
    player: { k: 'p', src: SH + 'audia-l-player.webp',       h: [.37, -.03, 8.8, -16, 2, 4],     m: [.5, -.3, 9.4, -16, 2, 5] },
    film1:  { k: 'f', src: VD + 'audia-promo.webp', video: VD + 'audia-promo.mp4', h: [.78, .1, 10.8, -26, 3, 2], m: [.3, .62, 14, -18, 4, 3] },
    home:   { k: 'b', src: SH + 'mb-home.webp',              h: [0, -.08, 11.2, 14, -3, -1.5],   m: [-.14, .2, 12.5, 14, -4, -2] },
    today:  { k: 'p', src: SH + 'kettle-today.webp',         h: [-.31, .08, 10, 22, -3, -5],     m: [-.52, -.46, 11, 20, -3, -6] },
    ipad:   { k: 't', src: SH + 'audia-l-ipad-library.webp', h: [1.02, -.56, 13.5, -34, -4, -3] },
    look2:  { k: 'p', src: SH + 'kettle-look2.webp',         h: [.58, -.6, 14.5, -12, 6, -8],    m: [0, -.7, 15, 6, 4, -7] },
    cards:  { k: 'b', src: SH + 'mb-cards.webp',             h: [-.6, -.24, 15, 26, 0, 3] },
    look5:  { k: 'p', src: SH + 'kettle-look5.webp' },
    chart:  { k: 'b', src: SH + 'mb-chart.webp' },
    read:   { k: 'p', src: SH + 'audia-l-read_along.webp' },
    pulse:  { k: 'b', src: SH + 'mb-pulse.webp' },
    look4:  { k: 'p', src: SH + 'kettle-look4.webp' },
    map:    { k: 'b', src: SH + 'mb-map.webp' },
    lib:    { k: 'p', src: SH + 'audia-l-library.webp' },
    flow:   { k: 'b', src: SH + 'ex-flow.webp' },
    film2:  { k: 'f', src: VD + 'kettle-promo.webp', video: VD + 'kettle-promo.mp4', lazy: 1 },
    details:{ k: 'p', src: SH + 'kettle-details.webp' },
    chat:   { k: 'b', src: SH + 'ex-chat.webp' },
    list:   { k: 'b', src: SH + 'mb-list.webp' },
    dash:   { k: 'b', src: SH + 'ex-dash.webp' },
    sec:    { k: 'b', src: SH + 'ex-sec.webp' }
  };
  /* formations: what lines up in each chapter, keyed by the article id after "svc-".
     box is the room the group needs inside the free part of the frame. items are [id, x, y, z, height, yaw, pitch, roll]:
     x, y and height are as seen on screen, z only moves a slab nearer or further (parallax, overlap order). */
  const FORM = {
    web:   { box: [2.44, 1.62], yaw: -15, pitch: 2,  items: [['home', -.22, -.14, 0, 1.25], ['cards', .5, .38, -.9, 1.05], ['chart', .8, .76, -1.8, .8]] },
    apps:  { box: [1.75, 1.9], yaw: -15, pitch: 2,  items: [['today', -.56, -.28, .2, 1, 5], ['player', 0, -.3, 0, 1], ['look2', .56, -.28, -.2, 1, -5], ['look5', -.42, .5, -1.7, .82, 3], ['lib', .14, .52, -1.9, .82], ['look4', .7, .5, -2.1, .82, -4]] },
    ai:    { box: [2.5, 1.62], yaw: -14, pitch: 2,   items: [['chat', -.22, .04, 0, 1.25], ['read', .9, -.2, .5, 1.05, 10]] },
    auto:  { box: [2.44, 1.72], yaw: -16, pitch: -2, items: [['flow', -.22, .1, 0, 1.25], ['map', .6, -.34, -.9, .9]] },
    data:  { box: [2.44, 1.62], yaw: -15, pitch: 3,  items: [['pulse', -.2, -.12, 0, 1.25], ['dash', .5, .32, -.9, 1]] },
    sec:   { box: [2.44, 1.72], yaw: -15, pitch: -2, items: [['sec', -.22, .1, 0, 1.25], ['list', .6, -.34, -.9, .9]] },
    video: { box: [2.5, 1.62], yaw: -16, pitch: 2,   items: [['film1', -.2, .12, 0, 1.15], ['film2', .62, -.4, .5, .66, 8]] }
  };
  /* the calm arrangement after the last chapter: justified rows */
  const WALL = [['cards', 'home', 'chart', 'pulse', 'list', 'map'], ['today', 'player', 'look2', 'ipad', 'look5', 'lib', 'look4', 'read', 'details'], ['chat', 'flow', 'film1', 'film2', 'sec', 'dash']];
  const WALL_M = [['home', 'cards'], ['today', 'player', 'look2', 'look5', 'lib'], ['film1', 'chart'], ['look4', 'read', 'chat', 'list'], ['pulse', 'film2'], ['flow', 'sec', 'dash']];
  // per kind: slab depth, corner radius, bezel, browser bar (all in panel heights), body finish, height in the hero cloud
  const KIND = {
    b: { dep: .08, r: .045, bez: .013, bar: .058, body: 'white', H: 2.1 },
    p: { dep: .07, r: .08, bez: .016, bar: 0, body: 'black', H: 2.5 },
    t: { dep: .055, r: .055, bez: .03, bar: 0, body: 'black', H: 2.2 },
    f: { dep: .09, r: .045, bez: .02, bar: 0, body: 'black', H: 1.9 }
  };
  const SP = 16, DIST = 10; // station spacing along z, viewing distance of a formation

  // the backdrop, and fog that fades each slab into the backdrop behind it instead of into one flat colour
  const BACKDROP = `
    uniform float uBgAsp; uniform vec2 uBgC, uBgRes;
    vec3 backdrop(vec2 uv){
      vec2 p = (uv - uBgC) * vec2(uBgAsp, 1.);
      float g = smoothstep(1.05, 0., length(p * vec2(.8, 1.25)));
      return mix(vec3(.031, .043, .063), vec3(.07, .105, .215), g * g) + vec3(.02, .035, .09) * smoothstep(.55, 0., length(p));
    }`;
  const FOG = 'gl_FragColor.rgb = mix(gl_FragColor.rgb, backdrop(gl_FragCoord.xy / uBgRes), smoothstep(fogNear, fogFar, vFogDepth));';
  const SCREEN_VS = `
    varying vec2 vUv; varying vec3 vView; varying vec3 vN;
    #include <fog_pars_vertex>
    void main(){
      vUv = uv;
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
      vView = -mvPosition.xyz; vN = normalMatrix * normal;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`;
  const RBOX = 'float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }';
  // unlit, so screenshots keep their colours; rounded by an sdf mask; a thin glass sheen on top
  const SCREEN_FS = `
    uniform sampler2D map; uniform vec2 uSize; uniform float uR, uDim, uBar, uVideo; uniform vec3 uBarCol, uBarInk, uBarPill;
    varying vec2 vUv; varying vec3 vView; varying vec3 vN;
    #include <fog_pars_fragment>
    ${RBOX}
    ${BACKDROP}
    void main(){
      float dd = rbox((vUv - .5) * uSize, uSize * .5, uR), aa = max(fwidth(dd), 1e-5);
      float alpha = clamp(.5 - dd / aa, 0., 1.);
      #ifdef NO_MSAA
        if (alpha < .5) discard;
      #else
        if (alpha <= 0.) discard;
      #endif
      vec3 col; float top = 1. - uBar;
      if (vUv.y > top) {
        float bh = uBar * uSize.y; vec2 bp = vec2(vUv.x * uSize.x, (vUv.y - top) * uSize.y); float a2 = max(fwidth(bp.x), 1e-5);
        col = uBarCol;
        for (int i = 0; i < 3; i++) col = mix(uBarInk, col, smoothstep(-a2, a2, length(bp - vec2(bh * (.78 + float(i) * .6), bh * .5)) - bh * .14));
        col = mix(uBarPill, col, smoothstep(-a2, a2, rbox(bp - vec2(uSize.x * .5, bh * .5), vec2(uSize.x * .19, bh * .3), bh * .3)));
        col = mix(uBarInk, col, smoothstep(0., a2 * 1.5, bp.y));
      } else {
        vec4 t = texture2D(map, vec2(vUv.x, vUv.y / top));
        if (uVideo > .5) t = sRGBTransferEOTF(t);
        col = t.rgb;
      }
      col *= mix(.5, 1., smoothstep(0., 2.5 * aa, -dd)); // hairline where glass meets the body
      vec3 n = normalize(vN), v = normalize(vView), r = reflect(-v, n);
      float fres = pow(1. - max(dot(n, v), 0.), 3.);
      float soft = smoothstep(.4, 1., r.y * .55 + .5 + r.x * .25);
      col = col * uDim + (fres * .32 + soft * .06) * vec3(.72, .8, 1.) * (.35 + .65 * uDim);
      gl_FragColor = vec4(col, alpha);
      #include <colorspace_fragment>
      ${FOG}
    }`;
  // soft contact shadow: only lands on other slabs (stencil), never on the empty backdrop
  const SHADE_FS = `
    uniform vec2 uSize; uniform float uR, uBlur; varying vec2 vUv; varying float vD;
    ${RBOX}
    void main(){
      float a = 1. - smoothstep(-uBlur * .2, uBlur, rbox((vUv - .5) * (uSize + 2. * uBlur), uSize * .5, uR));
      gl_FragColor = vec4(0., 0., 0., a * a * .7 * (1. - smoothstep(12., 46., vD))); // fades with the fog
    }`;
  const UV_VS = 'varying vec2 vUv; varying float vD; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; }';
  const BG_FS = `
    varying vec2 vUv;
    ${BACKDROP}
    void main(){ gl_FragColor = vec4(backdrop(vUv) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.); }`;
  const DUST_VS = `
    attribute float aSize; uniform vec3 uCam, uBox; uniform float uTime, uPx; varying float vA;
    void main(){
      vec3 p = position * uBox; p.y += sin(uTime * .12 + position.x * 40.) * .4; p.x += cos(uTime * .09 + position.z * 31.) * .3;
      vec3 rel = mod(p - uCam + uBox * .5, uBox) - uBox * .5;
      vec4 mv = viewMatrix * vec4(uCam + rel, 1.);
      gl_Position = projectionMatrix * mv;
      float dist = max(-mv.z, .01);
      gl_PointSize = aSize * uPx / dist;
      vA = smoothstep(uBox.z * .5, uBox.z * .28, dist) * smoothstep(.8, 4., dist) * min(1., .05 / aSize);
    }`;
  const DUST_FS = `
    varying float vA;
    void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(.6, .7, 1., smoothstep(.5, .12, r) * vA * .85); }`;

  import(new URL('vendor/three.world.min.js', me.src).href).then(boot).catch(e => console.warn('world: 3D scene unavailable', e));

  // ponytail: one scene for the life of the page, so nothing is disposed. Add a teardown if the hero ever mounts and unmounts.
  function boot(T) {
    const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: false, stencil: true });
    renderer.toneMapping = T.NeutralToneMapping;
    renderer.setClearColor(0x080B10, 1);
    const msaa = gl.getParameter(gl.SAMPLES) > 0, aniso = renderer.capabilities.getMaxAnisotropy();
    let dpr = Math.min(window.devicePixelRatio || 1, M.mob ? 2 : 1.75);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(34, 1, .5, 160);
    scene.fog = new T.Fog(0x0B1019, 12, 46); // only near and far are used: slabs fade into the backdrop shader
    const env = () => { const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; pm.dispose(); };
    env();
    scene.environmentIntensity = .9;
    const key = new T.DirectionalLight(0xffffff, 1.8); key.position.set(-5, 7, 9); scene.add(key);
    const rim = new T.DirectionalLight(0x4D6BFF, 3.2); rim.position.set(7, 2, -6); scene.add(rim);

    // every slab marks the stencil so shadows know where a slab is; gl enums: ALWAYS 519, EQUAL 514, REPLACE 7681
    const MARK = { stencilWrite: true, stencilRef: 1, stencilFunc: 519, stencilZPass: 7681 };
    const bgU = { uBgAsp: { value: 1 }, uBgC: { value: new T.Vector2(.5, .5) }, uBgRes: { value: new T.Vector2(1, 1) } };
    const bgFog = sh => { Object.assign(sh.uniforms, bgU); sh.fragmentShader = BACKDROP + '\n' + sh.fragmentShader.replace('#include <fog_fragment>', FOG); };
    const bodies = {
      white: new T.MeshPhysicalMaterial({ color: 0xEEF1F6, roughness: .3, clearcoat: 1, clearcoatRoughness: .14, ...MARK }),
      black: new T.MeshPhysicalMaterial({ color: 0x14171D, roughness: .24, metalness: .75, clearcoat: 1, clearcoatRoughness: .08, ...MARK }),
      cobalt: new T.MeshPhysicalMaterial({ color: 0x1C3BFF, roughness: .2, clearcoat: 1, clearcoatRoughness: .08, ...MARK })
    };

    /* a slab: rounded rectangle outline swept round a filleted edge, with analytic normals */
    const slab = (w, h, dep, r, fil) => {
      const seg = 12, fs = 6, pos = [], nor = [], idx = [], ring = [];
      r = Math.min(r, w / 2, h / 2); fil = Math.min(fil, r * .9, dep / 2);
      [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sy, q]) => {
        for (let s = 0; s <= seg; s++) {
          const a = (q + s / seg) * Math.PI / 2, nx = Math.cos(a), ny = Math.sin(a);
          ring.push([sx * (w / 2 - r) + nx * (r - fil), sy * (h / 2 - r) + ny * (r - fil), nx, ny]);
        }
      });
      const P = ring.length, prof = [];
      for (let j = 0; j <= fs; j++) prof.push([Math.PI / 2 * (1 - j / fs), dep / 2 - fil]);
      for (let j = 0; j <= fs; j++) prof.push([-Math.PI / 2 * j / fs, -(dep / 2 - fil)]);
      prof.forEach(([ph, z0]) => ring.forEach(([x, y, nx, ny]) => {
        const c = Math.cos(ph), s = Math.sin(ph);
        pos.push(x + nx * fil * c, y + ny * fil * c, z0 + fil * s); nor.push(nx * c, ny * c, s);
      }));
      for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < P; i++) {
        const a = j * P + i, b = j * P + (i + 1) % P, c = a + P, e = b + P;
        idx.push(a, c, b, b, c, e);
      }
      [[0, 1], [prof.length - 1, -1]].forEach(([j, s]) => {
        const base = pos.length / 3, z = s * dep / 2;
        ring.forEach(([x, y]) => { pos.push(x, y, z); nor.push(0, 0, s); });
        pos.push(0, 0, z); nor.push(0, 0, s);
        for (let i = 0; i < P; i++) s > 0 ? idx.push(base + P, base + i, base + (i + 1) % P) : idx.push(base + P, base + (i + 1) % P, base + i);
      });
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
      g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3));
      g.setIndex(idx);
      return g;
    };
    Object.values(bodies).forEach(m => { m.onBeforeCompile = bgFog; });
    const geos = {};
    const slabFor = (w, K) => { const k = w.toFixed(3) + K.dep + K.r; return geos[k] || (geos[k] = slab(w, 1, K.dep, K.r, .024)); };

    /* textures: sRGB, mipmapped, anisotropic; sized to what the frame can show */
    const finish = t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; renderer.initTexture(t); return t; };
    const blank = () => { // stands in for a shot that is not on disk yet
      const c = d.createElement('canvas'), x = c.getContext('2d'); c.width = 800; c.height = 500;
      x.fillStyle = '#121924'; x.fillRect(0, 0, 800, 500); x.fillStyle = '#1C2532';
      [[40, 40, 220, 28], [40, 110, 720, 150], [40, 290, 340, 170], [420, 290, 340, 170]].forEach(r => x.fillRect(...r));
      return c;
    };
    const tone = src => { const c = d.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(src, 0, 0, src.width, Math.max(1, src.height * .08), 0, 0, 1, 1); const p = x.getImageData(0, 0, 1, 1).data; return (p[0] * .3 + p[1] * .59 + p[2] * .11) / 255; };
    const load = (src, max) => new Promise(res => {
      const im = new Image();
      im.onload = () => {
        let s = im; const big = Math.max(im.naturalWidth, im.naturalHeight);
        if (big > max) {
          const k = max / big; s = d.createElement('canvas'); s.width = Math.round(im.naturalWidth * k); s.height = Math.round(im.naturalHeight * k);
          const x = s.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, s.width, s.height);
        }
        res({ src: s, a: im.naturalWidth / im.naturalHeight });
      };
      im.onerror = () => res({ src: blank(), a: 1.6 });
      im.src = src;
    });

    /* panels */
    const pose = () => ({ p: new T.Vector3(), q: new T.Quaternion(), s: 1 });
    const panels = [], byId = {}, chapterOf = {};
    svcs.forEach((s, i) => { const f = FORM[s.id.replace(/^svc-/, '')]; if (f) f.items.forEach(it => { chapterOf[it[0]] = i; }); });
    const build = (id, def, img) => {
      const K = KIND[def.k], group = new T.Group();
      const top = 1 - K.bar, sh = 1 - 2 * K.bez, sw = img.a * sh * top, w = sw + 2 * K.bez;
      const dark = def.k === 'b' && tone(img.src) < .3;
      const mat = new T.ShaderMaterial({
        uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, {
          map: { value: null }, uSize: { value: new T.Vector2(sw, sh) }, uR: { value: K.r - K.bez }, uDim: { value: 1 }, uBar: { value: K.bar }, uVideo: { value: 0 },
          uBarCol: { value: new T.Color(dark ? 0x171E2A : 0xE8EBF1) }, uBarInk: { value: new T.Color(dark ? 0x3A4558 : 0xC2C8D3) }, uBarPill: { value: new T.Color(dark ? 0x0D1219 : 0xFFFFFF) }
        }]),
        vertexShader: SCREEN_VS, fragmentShader: SCREEN_FS, fog: true, alphaToCoverage: msaa, defines: msaa ? {} : { NO_MSAA: 1 }, ...MARK
      });
      Object.assign(mat.uniforms, bgU);
      mat.uniforms.map.value = finish(new T.Texture(img.src));
      const screen = new T.Mesh(new T.PlaneGeometry(sw, sh), mat);
      screen.position.z = K.dep / 2 + .0015;
      const blur = .17, shade = new T.Mesh(new T.PlaneGeometry(w + 2 * blur, 1 + 2 * blur), new T.ShaderMaterial({
        uniforms: { uSize: { value: new T.Vector2(w, 1) }, uR: { value: K.r }, uBlur: { value: blur } },
        vertexShader: UV_VS, fragmentShader: SHADE_FS, transparent: true, depthWrite: false, stencilWrite: true, stencilWriteMask: 0, stencilRef: 1, stencilFunc: 514
      }));
      shade.position.set(.02, -.05, -K.dep / 2 - .004);
      group.add(screen, new T.Mesh(slabFor(w, K), bodies[dark ? 'black' : K.body]), shade);
      scene.add(group);
      const P = { id, def, group, mat, w, ch: id in chapterOf ? chapterOf[id] : -1, H: pose(), S: pose(), F: pose(), E: pose(), o: new Float32Array(10), ph: 0, dl: 0, video: null, playing: false };
      panels.push(P); byId[id] = P;
    };

    /* dust and backdrop */
    const dustN = M.mob ? 320 : 900, dp = new Float32Array(dustN * 3), ds = new Float32Array(dustN);
    let seed = 7; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    for (let i = 0; i < dustN; i++) { dp[i * 3] = rnd(); dp[i * 3 + 1] = rnd(); dp[i * 3 + 2] = rnd(); ds[i] = i % 14 ? .014 + rnd() * rnd() * .05 : .16 + rnd() * .3; }
    const dg = new T.BufferGeometry();
    dg.setAttribute('position', new T.BufferAttribute(dp, 3)); dg.setAttribute('aSize', new T.BufferAttribute(ds, 1));
    const dustU = { uCam: { value: camera.position }, uBox: { value: new T.Vector3(44, 26, 60) }, uTime: { value: 0 }, uPx: { value: 1 } };
    const dust = new T.Points(dg, new T.ShaderMaterial({ uniforms: dustU, vertexShader: DUST_VS, fragmentShader: DUST_FS, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    dust.frustumCulled = false; dust.renderOrder = 10; scene.add(dust);
    const bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: bgU, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: BG_FS, depthTest: false, depthWrite: false }));
    bg.frustumCulled = false; bg.renderOrder = -1; scene.add(bg);

    /* layout: every pose, recomputed whenever the frame changes */
    const eu = new T.Euler(), rad = Math.PI / 180;
    let fov0 = 34, gx = .5, gy = .5;
    const layout = () => {
      const asp = M.w / M.h;
      fov0 = asp > 1.3 ? 34 : asp < .8 ? 50 : 50 - (asp - .8) / .5 * 16;
      const tf = Math.tan(fov0 * rad / 2), HH = z => z * tf, HW = z => z * tf * asp;
      const vf = Math.min(1, Math.max(.3, (M.h - (M.pin - M.start)) / M.h)); // share of the frame on screen before any scroll
      const ks = M.mob ? .74 : Math.min(.94, Math.max(.7, .26 + asp / vf * .2));   // narrower frames get smaller slabs
      seed = 11;
      // hero cloud
      let far = 0;
      panels.forEach(P => {
        const e = M.mob ? P.def.m : P.def.h;
        if (e) {
          P.H.p.set(e[0] * HW(e[2]) * .93, e[1] * HH(e[2]) * vf, -e[2]);
          P.H.q.setFromEuler(eu.set(e[4] * rad, e[3] * rad, e[5] * rad));
        } else { // the tail: further and further back, drifting off toward one side
          const z = 17 + far * 2.3, side = far % 2 ? 1 : -1, up = (far >> 1) % 2 ? 1 : -1; far++;
          P.H.p.set(M.mob ? .4 - (z - 9) * .05 + side * (1.2 + rnd()) : 2.2 - (z - 9) * .56 + side * (1.8 + rnd() * 2.4), (M.mob ? (z - 9) * .16 : 0) + up * (.6 + rnd() * 1.9), -z);
          P.H.q.setFromEuler(eu.set((rnd() - .5) * .4, -side * (.2 + rnd() * .4) + .25, (rnd() - .5) * .3));
        }
        P.H.s = KIND[P.def.k].H * ks;
        P.fly = !!e && P.ch !== 0; // a near slab of a later chapter: the camera flies past it
        P.ph = rnd() * 6.283; P.dl = rnd();
      });
      // stations: scattered ring, then the formation
      const x0 = M.mob ? .04 : M.x0 + .02, x1 = M.mob ? .96 : .985, y0 = M.mob ? .03 : .05, y1 = M.mob ? M.y1 - .03 : .84;
      const hw = HW(DIST), hh = HH(DIST), RW = (x1 - x0) * 2 * hw, RH = (y1 - y0) * 2 * hh, cx = (x0 + x1 - 1) * hw, cy = (1 - y0 - y1) * hh;
      gx = (x0 + x1) / 2; gy = 1 - (y0 + y1) / 2;
      svcs.forEach((sv, i) => {
        const f = FORM[sv.id.replace(/^svc-/, '')]; if (!f) return;
        const zc = -(i + 1) * SP - DIST, s = Math.min(RW / f.box[0], RH / f.box[1]);
        const yaw = -Math.atan2(cx, DIST) + f.yaw * rad, pitch = Math.atan2(cy, DIST) * .7 + f.pitch * rad;
        f.items.forEach((it, m) => {
          const P = byId[it[0]]; if (!P) return;
          const q = (DIST - s * it[3]) / DIST; // keep the on-screen place and size whatever the depth
          P.F.p.set((cx + s * it[1]) * q, (cy + s * it[2]) * q, zc + s * it[3]);
          P.F.q.setFromEuler(eu.set(pitch + (it[6] || 0) * rad, yaw + (it[5] || 0) * rad, (it[7] || 0) * rad));
          P.F.s = s * it[4] * q;
          const th = (m / f.items.length + rnd() * .12) * 6.283 + i * 1.3, c = Math.cos(th);
          P.S.p.set(c * (M.mob ? 2 + rnd() * 1.2 : 5.6 + rnd() * 3), Math.sin(th) * (M.mob ? 3.2 + rnd() * 2 : 2.1 + rnd() * 1.6), zc + (rnd() - .5) * 5);
          P.S.q.setFromEuler(eu.set((rnd() - .5) * .6, -Math.sign(c) * (.25 + rnd() * .5), (rnd() - .5) * .5));
          P.S.s = P.F.s * (.72 + rnd() * .2);
        });
      });
      // anything without a chapter drifts along the route
      const loose = panels.filter(P => P.ch < 0);
      loose.forEach((P, m) => {
        const th = rnd() * 6.283, z = -((m + .5) / loose.length) * (N + 1) * SP - 4;
        P.S.p.set(M.mob ? Math.cos(th) * 3.4 : (.3 + .7 * Math.abs(Math.cos(th))) * (7.5 + rnd() * 3), Math.sin(th) * (M.mob ? 5 : 3 + rnd() * 1.5), z); // wide of the flight path, and on wide frames never behind the text
        P.S.q.setFromEuler(eu.set(rnd() * 3, rnd() * 3, rnd() * 3));
        P.S.s = 1.6;
        P.F.p.copy(P.S.p); P.F.q.copy(P.S.q); P.F.s = P.S.s;
      });
      // the wall, on a shallow arc
      const rows = (M.mob ? WALL_M : WALL).map(r => r.map(id => byId[id]).filter(Boolean)).filter(r => r.length);
      const gap = .1, Wt = 10; let tot = gap * (rows.length - 1);
      const hs = rows.map(r => { const h = (Wt - gap * (r.length - 1)) / r.reduce((a, P) => a + P.w, 0); tot += h; return h; });
      const dW = DIST + 2, zw = -(N + 1) * SP - dW, sw = Math.min(HW(dW) * 2 * .92 / Wt, HH(dW) * 2 * (M.mob ? .78 : .8) / tot), R = HW(dW) * 3.2;
      let y = tot / 2; const yc = HH(dW) * (M.mob ? .1 : .05), placed = new Set();
      rows.forEach((r, k) => {
        let x = -Wt / 2;
        r.forEach(P => {
          const wx = (x + P.w * hs[k] / 2) * sw, a = wx / R;
          P.E.p.set(Math.sin(a) * R, (y - hs[k] / 2) * sw + yc, zw + (1 - Math.cos(a)) * R); P.E.q.setFromEuler(eu.set(0, -a, 0)); P.E.s = hs[k] * sw;
          x += P.w * hs[k] + gap; placed.add(P);
        });
        y -= hs[k] + gap;
      });
      panels.forEach(P => {
        if (placed.has(P)) return;
        const th = rnd() * 6.283;
        P.E.p.set(Math.cos(th) * HW(dW) * 1.2, Math.sin(th) * HH(dW) * 1.3, zw - 6 - rnd() * 8);
        P.E.q.setFromEuler(eu.set(rnd() * 3, rnd() * 3, rnd() * 3)); P.E.s = 1.4;
      });
    };

    let sized = '';
    const resize = () => {
      const key = M.w + 'x' + M.h + '@' + dpr;
      if (key !== sized) { sized = key; renderer.setPixelRatio(dpr); renderer.setSize(M.w, M.h, false); }
      camera.aspect = M.w / M.h;
      bgU.uBgAsp.value = camera.aspect; renderer.getDrawingBufferSize(bgU.uBgRes.value);
      layout();
    };
    onResize = () => { if (panels.length) resize(); };

    /* pointer: pushes nearby panels, leans the camera. Touch drags do the same while the page scrolls. */
    const ptr = { x: 0, y: 0, on: false, sp: 0 }; let rect = null;
    const move = (x, y) => {
      rect = rect || canvas.getBoundingClientRect();
      const nx = (x - rect.left) / rect.width * 2 - 1, ny = 1 - (y - rect.top) / rect.height * 2;
      if (ptr.on) ptr.sp = Math.min(2, ptr.sp + Math.hypot(nx - ptr.x, ny - ptr.y) * 3);
      ptr.x = nx; ptr.y = ny; ptr.on = Math.abs(nx) < 1.1 && Math.abs(ny) < 1.1;
    };
    window.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY); }, { passive: true });
    vp.addEventListener('touchstart', e => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    vp.addEventListener('touchmove', e => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    const leave = () => { ptr.on = false; };
    vp.addEventListener('touchend', leave); vp.addEventListener('touchcancel', leave);
    root.addEventListener('pointerleave', leave); window.addEventListener('blur', leave);

    /* frame */
    const tp = new T.Vector3(), tv = new T.Vector3(), tq = new T.Quaternion(), qe = new T.Quaternion(), look = new T.Vector3();
    const sst = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    // the camera rests at each station and rushes between them
    const stair = c => { const j = Math.round(c), r = c - j, a = Math.abs(r) * 2; return j + Math.sign(r) * .5 * (.14 * a + .86 * a * a * a * a); };
    let cs = cT, kPrev = stair(cs), px = 0, py = 0, fov = 34, tLast = 0, time = 0, slow = 0, viewOff = false, running = false, live = false;
    const KP = 42, CP = 9, KR = 34, CR = 7;
    const frame = now => {
      const dt = Math.min(.05, Math.max(.001, now - tLast)); tLast = now; time += dt;
      // adaptive resolution: step down when frames run long
      // ponytail: it only ever steps down. Add a way back up if a single hiccup leaves the scene soft for the whole visit.
      if (dt > .024 && dt < .05) { if (++slow > 50 && dpr > 1) { dpr = Math.max(1, dpr - .25); slow = 0; resize(); } } else if (slow > 0) slow--;
      rect = null;
      cs += (cT - cs) * (1 - Math.exp(-dt * 7));
      const k = stair(cs), vel = (k - kPrev) / dt, camZ = -k * SP; kPrev = k;
      const ease = 1 - Math.exp(-dt * 3.2);
      px += ((ptr.on ? ptr.x : 0) - px) * ease; py += ((ptr.on ? ptr.y : 0) - py) * ease;
      ptr.sp *= Math.exp(-dt * 4);
      // a weave between stations, a slow idle orbit, and the lean toward the cursor
      const sway = Math.sin(k * Math.PI) * (M.mob ? .3 : 1.1), idle = M.mob ? .12 : .3;
      camera.position.set(sway + px * .75 + Math.sin(time * .17) * idle, py * .42 + Math.cos(time * .13) * idle * .5, camZ);
      camera.lookAt(look.set(sway * .45, 0, camZ - DIST));
      camera.rotateZ(Math.max(-.07, Math.min(.07, -Math.cos(k * Math.PI) * vel * .035)));
      const fovT = fov0 + Math.min(10, Math.abs(vel) * 4.5); fov += (fovT - fov) * (1 - Math.exp(-dt * 6));
      camera.fov = fov;
      if (cutPx > 0) { camera.setViewOffset(M.w, M.h, 0, cutPx / 2, M.w, M.h); viewOff = true; }
      else { if (viewOff) { camera.clearViewOffset(); viewOff = false; } camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
      const tf = Math.tan(fov * rad / 2), asp = camera.aspect, reach = M.mob ? .7 : .5, push = 46 * (.3 + ptr.sp);
      const rest = cs > .5 && cs < N + .5 ? 1 - sst(.1, .4, Math.abs(cs - Math.round(cs))) : 0; // settled on a chapter: the rest of the cloud dims
      for (let i = 0; i < panels.length; i++) {
        const P = panels[i], o = P.o, j = P.ch + 1;
        let f = 0, back = 0; // back: a chapter still ahead waits deep in the fog and comes forward as the camera sets off toward it
        if (j > 0) { const a = cs - j; f = a < 0 ? sst(-.5, -.2, a) : 1 - sst(.3, .5, a); back = sst(-.5, -1, a) * 14; }
        const hW = 1 - sst(.2 + P.dl * .1, .56 + P.dl * .12, cs), eW = sst(N + .5 + P.dl * .12, N + .86 + P.dl * .12, cs);
        // leaving the hero, the near slabs of later chapters hold their depth and open outward while the camera flies past;
        // out of sight they move on, and grow back in at their own station
        const fly = P.fly && cs < .8 && camZ - P.H.p.z > -1.5;
        let ts = P.H.s;
        if (fly) { const g = 1 + sst(.1, .62, cs) * 1.3; tp.set(P.H.p.x * g, P.H.p.y * g, P.H.p.z); tq.copy(P.H.q); }
        else {
          tp.lerpVectors(P.S.p, P.F.p, f); tq.slerpQuaternions(P.S.q, P.F.q, f); ts = P.S.s + (P.F.s - P.S.s) * f;
          tp.z -= back;
          if (tp.z > camZ + 4) tp.z = camZ + 4; // once passed, a panel trails just behind the camera
          if (hW > 0 && !P.fly) { tp.lerp(P.H.p, hW); tq.slerp(P.H.q, hW); ts += (P.H.s - ts) * hW; }
          if (eW > 0) { tp.lerp(P.E.p, eW); tq.slerp(P.E.q, eW); ts += (P.E.s - ts) * eW; }
          if (P.fly) ts *= sst(.6, .8, cs);
        }
        const calm = Math.max(f, eW), depth = camZ - tp.z;
        const vis = depth > -1.5 && depth < 46 && ts > .002;
        P.group.visible = vis;
        const lit = Math.max(fly ? 1 : hW, f, eW), low = .58 - .26 * rest; P.mat.uniforms.uDim.value = low + (1 - low) * lit;
        if (P.video) { const want = running && vis && (f > .02 || eW > .05 || (fly || (hW > .05 && !P.fly && !P.def.lazy))); if (want !== P.playing) { P.playing = want; want ? P.video.play().catch(() => {}) : P.video.pause(); } }
        if (!vis) continue;
        // cursor: push away and tip, like a hand through hanging cards
        let fx = 0, fy = 0, fz = 0, ty = 0, tx = 0;
        if (ptr.on && depth > 1) {
          tv.copy(tp).project(camera);
          const dx = (tv.x - ptr.x) * asp, dy = tv.y - ptr.y, r2 = dx * dx + dy * dy;
          if (r2 < reach * reach) {
            const r = Math.sqrt(r2) + 1e-4, q = 1 - r / reach, F = q * q * push * (1 - .8 * calm), wu = depth * tf;
            fx = dx / r * F * wu * .22; fy = dy / r * F * wu * .22; fz = -F * wu * .1; ty = -dx / r * F * .11; tx = dy / r * F * .11;
          }
        }
        o[3] += (fx - KP * o[0] - CP * o[3]) * dt; o[4] += (fy - KP * o[1] - CP * o[4]) * dt; o[5] += (fz - KP * o[2] - CP * o[5]) * dt;
        o[8] += (tx - KR * o[6] - CR * o[8]) * dt; o[9] += (ty - KR * o[7] - CR * o[9]) * dt;
        o[0] += o[3] * dt; o[1] += o[4] * dt; o[2] += o[5] * dt; o[6] += o[8] * dt; o[7] += o[9] * dt;
        // slow drift, quieter when lined up
        const am = ts * (.085 - .065 * calm), ar = .06 - .048 * calm, ph = P.ph;
        P.group.position.set(tp.x + o[0] + Math.sin(time * .23 + ph) * am, tp.y + o[1] + Math.sin(time * .31 + ph * 1.7) * am, tp.z + o[2] + Math.sin(time * .19 + ph * 2.3) * am);
        qe.setFromEuler(eu.set(o[6] + Math.sin(time * .27 + ph * 1.3) * ar, o[7] + Math.sin(time * .21 + ph * .7) * ar * 1.4, Math.sin(time * .17 + ph) * ar * .5));
        P.group.quaternion.copy(tq).multiply(qe);
        P.group.scale.setScalar(ts);
      }
      dustU.uTime.value = time; dustU.uPx.value = M.h * dpr / (2 * tf);
      // the backdrop glow sits behind whatever is in focus
      const wc = sst(.3, .9, cs) * (1 - sst(N + .4, N + .9, cs));
      bgU.uBgC.value.set(.5 + (gx - .5) * wc, .5 + cutPx / 2 / M.h + (gy - .5) * wc);
      renderer.render(scene, camera);
    };

    /* run only while the hero is on screen and the tab is visible */
    let inView = true;
    const sync = () => {
      const want = live && inView && !d.hidden;
      if (want === running) return;
      running = want;
      if (want) { tLast = gsap.ticker.time; gsap.ticker.add(frame); } else { gsap.ticker.remove(frame); panels.forEach(P => { if (P.video && P.playing) { P.playing = false; P.video.pause(); } }); }
    };
    new IntersectionObserver(es => { inView = es[es.length - 1].isIntersecting; sync(); }).observe(world);
    d.addEventListener('visibilitychange', sync);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); live = false; vp.classList.remove('is-live'); sync(); });
    canvas.addEventListener('webglcontextrestored', () => { env(); live = true; vp.classList.add('is-live'); sync(); });

    /* films: the poster frame first, the video once it can play */
    const film = P => {
      const v = d.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'none';
      v.addEventListener('playing', () => {
        const t = new T.VideoTexture(v); t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso;
        P.mat.uniforms.map.value.dispose(); P.mat.uniforms.map.value = t; P.mat.uniforms.uVideo.value = 1;
      }, { once: true });
      v.src = P.def.video; P.video = v;
    };

    /* load the cast, then go live over the poster */
    const ids = Object.keys(CAST).filter(id => !M.mob || CAST[id].m || id in chapterOf);
    Promise.all(ids.map(id => load(CAST[id].src, M.mob ? 1024 : CAST[id].k === 'p' ? 1400 : 2400))).then(imgs => {
      ids.forEach((id, i) => build(id, CAST[id], imgs[i]));
      resize(); fov = fov0;
      panels.forEach(P => { P.o[2] = -(.4 + P.dl * 1.2) * P.H.s; if (P.def.video) film(P); }); // the still comes alive: each panel settles forward
      renderer.compile(scene, camera);
      live = true; sync();
      requestAnimationFrame(() => vp.classList.add('is-live'));
    });
  }
})();
