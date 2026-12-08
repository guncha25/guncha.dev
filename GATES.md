# Gates: guncha.dev redesign (round 3)

Scope: an impressive, usable, research-grounded rebuild of guncha.dev about Guntis's real work (web, e-commerce, apps, automations, AI). No robots, no forest-only theme, no low-quality media.

- [x] G1: Research done and written down: scroll-film skills, Awwwards skills, real award-winning dev sites, with the chosen direction and sources
  CHECK: test -s .impeccable/DIRECTION.md && grep -c "http" .impeccable/DIRECTION.md
  EXPECT: /^([5-9]|[1-9][0-9]+)\s*$/
  EVIDENCE: 20

- [x] G2: Robot/warehouse media removed from the site
  CHECK: grep -rIl "hub.webp\|/media/film/" public | wc -l | tr -d ' '; test -e public/media/hub.webp && echo HUB-EXISTS || echo hub-gone
  EXPECT: /^0\nhub-gone/
  EVIDENCE: 0 | hub-gone

- [x] G3: Hero is an immersive 3D scene built from Guntis's real work (real product screens and films), and the first viewport says who they are, what they build ("Any build, with AI") and how to contact them, readable without scrolling
  EVIDENCE: three.js hero (public/assets/world.js) flies real panels: mezabirza, Audia light, Kettle variants, both launch films; first viewport at 2560 and 390 shows h1 "Any build, with AI.", lede naming Guntis, develop@guncha.dev button (/private/tmp/claude-501/-Users-guncha25-Sites-guncha-dev/5715e9ce-27c1-40ae-ad89-94fd47dd74c0/scratchpad/final/en-2560-top.jpg, /private/tmp/claude-501/-Users-guncha25-Sites-guncha-dev/5715e9ce-27c1-40ae-ad89-94fd47dd74c0/scratchpad/final/en-390-top.jpg)

- [x] G4: Above-the-fold rasters are sharp at 2560px wide (naturalWidth >= rendered CSS width at DPR 1)
  EVIDENCE: 2560x1206 DPR1: the only above-the-fold img is world-poster.webp, natural 2680 >= rendered 2416 (check.js g4)

- [x] G5: Wide screen (2560x1206) composition: every section fills the width deliberately, body text >= 16px, no half-empty sections (screenshot per section reviewed)
  EVIDENCE: 10 section screenshots at 2560x1206 reviewed in /private/tmp/claude-501/-Users-guncha25-Sites-guncha-dev/5715e9ce-27c1-40ae-ad89-94fd47dd74c0/scratchpad/final/sheet-en.jpg; smallest body text outside mocks 16.4px ("Registered users")

- [x] G6: Mobile (390px): no horizontal overflow, nav usable, hero readable, EN and LV
  EVIDENCE: 390x844 EN and LV: max scrollWidth 390 across a full scroll; nav shows brand, LV/EN, Email me/Rakstīt man; hero readable (sheet-mobile.jpg)

- [x] G7: No console errors on EN and LV after a full scroll
  EVIDENCE: full wheel scroll + jump to page end at 2560 on EN and LV, and at 390: pageerror/console error/requestfailed lists all empty (check.js)

- [x] G8: prefers-reduced-motion and no-JS show complete content (no hidden text, no blank hero)
  EVIDENCE: reducedMotion=reduce and javaScriptEnabled=false: world not staged, poster shown, 0 hidden text nodes in main, services render as a plain grid (sheet-fallback.jpg)

- [x] G9: Legacy URLs keep working: /#privacy and /#terms redirect; /audia/, /audia/privacy/, /app-ads.txt, /privacy/, /terms/, /lv/ return 200
  CHECK: for p in / /lv/ /privacy/ /terms/ /audia/ /audia/privacy/ /app-ads.txt /robots.txt /sitemap.xml; do curl -s -o /dev/null -w "%{http_code} " http://127.0.0.1:8787$p; done; grep -c "privacy|terms" public/index.html public/lv/index.html
  EXPECT: /^(200 ){9}/
  EVIDENCE: 200 200 200 200 200 200 200 200 200 public/index.html:1 | public/lv/index.html:1

- [x] G10: Every internal link and asset referenced by EN and LV pages resolves locally
  CHECK: python3 .impeccable/linkcheck.py
  EXPECT: BROKEN 0
  EVIDENCE: BROKEN 0

- [x] G11: LV page mirrors EN structure (same section ids) and is in Latvian
  CHECK: python3 .impeccable/parity.py
  EXPECT: PARITY OK
  EVIDENCE: english left [] | PARITY OK

- [x] G12: JSON-LD parses on EN and LV
  CHECK: python3 -c "import re,json;[json.loads(m) for p in ['public/index.html','public/lv/index.html'] for m in re.findall(r'<script type=\"application/ld\+json\">(.*?)</script>',open(p).read(),re.S)];print('JSONLD OK')"
  EXPECT: JSONLD OK
  EVIDENCE: JSONLD OK

- [x] G13: No contrast failures from the design detector
  CHECK: /Users/guncha25/.claude/skills/impeccable/scripts/impeccable detect --json public/index.html public/assets/site.css 2>/dev/null | grep -c '"low-contrast"'
  EXPECT: /^0\s*$/
  EVIDENCE: 0

- [x] G14: No placeholder copy in shipped pages
  CHECK: grep -rIiE "lorem|todo|placeholder|xxx" public --include=*.html | wc -l | tr -d ' '
  EXPECT: /^0\s*$/
  EVIDENCE: 0

- [x] G15: Higgsfield spend for this round logged and capped; total reported to the user from the log, not memory
  EVIDENCE: higgs_log.jsonl: 0 calls and $0.00 in this round (none after 2026-12-08 08:02); 5 calls today, $0.12 usd_est, all from the rejected robot round; the Seedance video entries log usd_est 0.0, so the log understates video cost

- [x] G16: WebGL hero has a complete fallback (reduced motion, no JS, WebGL failure show the poster and readable services) and holds frame rate (no long tasks over 50 ms while scrolling the hero at 2560x1206)
  EVIDENCE: --disable-webgl/--disable-3d-apis: window.world undefined, poster shown, 0 hidden text, services readable (nowebgl-top.jpg, nowebgl-services.jpg); wheel scroll through all 7 chapters at 2560x1206: 0 long tasks over 50 ms (EN and LV, headless Chromium on Metal; agent measured 16.67 ms avg, 16.8 ms p95 frames). Slower GPUs, Safari and Firefox untested

- [x] G17: No claudisms in visible copy: no em dashes, no slogan triads, no eyebrow labels, no tech chip lists, no "→" glyphs
  CHECK: python3 -c "import re;s=open('public/index.html').read();t=re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S);t=re.sub(r'<[^>]+>',' ',t);print(sum(t.count(x) for x in ['—','→',' · ']))"
  EXPECT: /^0\s*$/
  EVIDENCE: 0

- [x] G18: Security is a listed service with a verified proof, on EN and LV, and routed by the hero chapters
  CHECK: python3 -c "import re;e=open('public/index.html').read();l=open('public/lv/index.html').read();j=open('public/assets/site.js').read();print('SEC OK' if 'id=\"svc-sec\"' in e and 'id=\"svc-sec\"' in l and 'Drošība' in l and \"'svc-sec'\" in j and 'Security reviews and hardening' in e else 'SEC MISSING')"
  EXPECT: SEC OK
  EVIDENCE: SEC OK

- [x] G19: Positioned as a developer, not a vibecoder: no copy saying AI builds the work (EN and LV, incl. agent fragments and assets)
  CHECK: python3 -c "import re;n=0;exec(\"for p in ['public/index.html','public/lv/index.html']:\n t=re.sub(r'<[^>]+>',' ',open(p).read())\n n+=len(re.findall(r'(?i)vibe|AI at every step|built with AI|AI-built|AI-generated|generated by AI|prompted|veidoti ar (?:AI|MI)|ar (?:AI|MI) veidot',t))\");print(n)"
  EXPECT: /^0\s*$/
  EVIDENCE: 0

- [x] G20: Latvian page says MI, not AI; both pages place Guntis in Valmiera, Vidzeme; titles carry the service search terms
  CHECK: python3 -c "import re,json;e=open('public/index.html').read();l=open('public/lv/index.html').read();vis=lambda s:re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',s,flags=re.S));ok=not re.search(r'\\bAI\\b',vis(l)) and 'Rīg' not in l and all('\"addressLocality\": \"Valmiera\"' in x and 'Riga\"' not in x for x in (e,l)) and 'automation developer' in re.search(r'<title>(.*?)</title>',e).group(1) and 'izstrāde' in re.search(r'<title>(.*?)</title>',l).group(1);print('LOC OK' if ok else 'LOC FAIL')"
  EXPECT: LOC OK

- [x] G21: Every email link still works when the visitor has no mail app: clicking copies the address and shows a note, without blocking mailto
  EVIDENCE: Playwright at 1440, 390 and 2560 on EN and LV: nav mailto click leaves defaultPrevented false, clipboard reads develop@guncha.dev, .toast visible with the localized note, 0 console errors
