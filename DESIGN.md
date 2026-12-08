---
name: guncha.dev
description: A light lavender sheet with dark rounded viewports where one engineer's real shipped work is flown through, cobalt as the single accent.
colors:
  sheet: "#EEF0F6"
  white: "#FFFFFF"
  ink: "#0C1524"
  ink-soft: "#363F4E"
  ink-muted: "#565F70"
  hairline: "rgba(12,21,36,0.12)"
  hairline-strong: "rgba(12,21,36,0.28)"
  cobalt: "#2140FF"
  sky: "#93A2FF"
  viewport: "#0A0E14"
  on-viewport: "#E6EAF0"
  on-viewport-muted: "#A2ADBE"
  viewport-hairline: "rgba(230,234,240,0.14)"
  tint-mezabirza: "#123524"
  tint-audia: "#F2E4E0"
  tint-kettle: "#0D4F5C"
  sample-ok: "#45D097"
  sample-warn: "#F2B53F"
  sample-high: "#FF9F5A"
  sample-crit: "#FF7A70"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3rem, 1rem + 6.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 112"
  section-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 1rem + 8vw, 12rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1rem + 3.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 112"
  case-name:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 1rem + 4.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 1rem + 1.6vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  mono:
    fontFamily: "Martian Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.9
rounded:
  md: "14px"
  lg: "clamp(18px, 1.6vw, 30px)"
  sample-stage: "clamp(16px, 1.4vw, 28px)"
  pill: "999px"
spacing:
  gutter: "clamp(18px, 3.4vw, 72px)"
  nav: "68px"
  case-gap: "clamp(80px, 12vh, 160px)"
  stage-gap: "clamp(14px, 2vw, 32px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3.1rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3.1rem"
  button-small:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.5rem"
  button-on-dark:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  nav:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    height: "{spacing.nav}"
  nav-dark:
    backgroundColor: "{colors.viewport}"
    textColor: "{colors.on-viewport}"
  world-viewport:
    backgroundColor: "{colors.viewport}"
    rounded: "{rounded.lg}"
  showcase-mezabirza:
    backgroundColor: "{colors.tint-mezabirza}"
    rounded: "{rounded.lg}"
  showcase-audia:
    backgroundColor: "{colors.tint-audia}"
    rounded: "{rounded.lg}"
  showcase-kettle:
    backgroundColor: "{colors.tint-kettle}"
    rounded: "{rounded.lg}"
  sample-stage:
    backgroundColor: "{colors.viewport}"
    textColor: "{colors.on-viewport}"
    rounded: "{rounded.sample-stage}"
  contact-slab:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-viewport}"
    rounded: "{rounded.lg}"
---

# Design System: guncha.dev

<!-- impeccable:design-map -->
Name: guncha.dev
Colors: primary: cobalt #2140FF; secondary: sky #93A2FF; tertiary: tint-mezabirza #123524; neutral: sheet #EEF0F6; tertiary: tint-audia #F2E4E0; tertiary: tint-kettle #0D4F5C (+11 more in the sidecar)
Fonts: Archivo (display, section-title, headline, case-name, title, lede, body, label); Martian Mono (mono)
Spacing: gutter clamp(18px, 3.4vw, 72px), nav 68px, case-gap clamp(80px, 12vh, 160px), stage-gap clamp(14px, 2vw, 32px)
Radius: md 14px, lg clamp(18px, 1.6vw, 30px), sample-stage clamp(16px, 1.4vw, 28px), pill 999px
North Star: "The Lit Viewport"
Rules:
- The One Cobalt Rule. Cobalt is the only accent on the sheet.
- The Sky On Dark Rule. On any dark surface, interactive colour is Sky Glow, not cobalt.
- The Sheet Is Quiet Rule. The lavender sheet holds type and hairlines only.
- The Never Tighter Rule. Display letter-spacing is -0.04em at the tightest.
- The Fit-To-Stage Rule. The hero h1 stays on one line and is sized so its width equals the stage below it: font-size is the container width divided by --fit.
- The Mono Is Evidence Rule. Martian Mono marks things a machine produced: code, logs, URLs.
- (+2 more)
Elevation:
- Browser frame: 0 0 0 1px rgba(255,255,255,.08), 0 50px 90px -40px rgba(0,0,0,.6)
- Phone: 0 0 0 1px rgba(255,255,255,.08) inset, 0 50px 80px -30px rgba(0,0,0,.55)
- Sample window: 0 50px 90px -60px rgba(12,21,36,.55)
- Selection ring: 0 0 0 .2em rgba(147,162,255,.2)
- Nav hairline: 0 1px 0 hairline
Don't:
- Don't use em dashes, eyebrows over headings, arrows or middle-dot lists in visible copy.
- Don't list technology as chips or tags.
- Don't add stat rows, counter grids or number tiles.
- Don't claim a number that cannot be linked or counted, or invent prices, years, logos or testimonials.
- Don't call Guntis a "vibecoder" or write that AI builds the work.
- Don't put a sample build on the page without its "Sample data" tag.
- Don't repeat one case layout three times, or tighten display tracking below -0.04em.
- Don't put cobalt text on a dark surface, or shadows, gradients and colour on the bare sheet.
- Don't return to graphite and amber, robot or warehouse imagery, or a drafting-sheet look.
- Don't wrap Work or Sample builds titles onto two lines on desktop.
- Don't run a second smooth scroller.
Full: .impeccable/design-full.md (read a section when you need its detail)
