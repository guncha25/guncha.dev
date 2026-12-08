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

## Overview

**Creative North Star: "The Lit Viewport"**

A calm light lavender sheet carries ink type and almost nothing else. Cut into it are large dark rounded viewports, and everything that moves, glows or proves something lives inside them: a three.js stage where the real work floats as glossy panels, product-tinted showcases, and sample builds in dark windows. The sheet is the page, the viewports are the proof. This is the lusion.co and activetheory.net family the owner chose by name, translated into one engineer's portfolio: immersive and 2026, never a template.

The type does the shouting. Archivo at weight 800 and stretched wide is set huge and tight, so a section title can occupy a full line and the hero headline is fitted to the exact width of the stage beneath it. Everything else is quiet: one cobalt accent, hairline rules, pill buttons, no cards, no stat rows. Each case has its own composition rather than a repeated template, because the work is different each time.

The one voice is a developer who ships. AI appears as a tool in the headline, never as the author, and the interface follows suit: real screenshots, real numbers, and invented sample data that is always labelled as such.

**Key Characteristics:**
- Light lavender sheet, dark rounded viewports, one cobalt accent.
- Archivo variable, weight 800, stretched to 112 to 118 percent, tracking never below -0.04em.
- Martian Mono only for code, logs and URLs.
- Pill buttons, magnetic on fine pointers.
- One Lenis smooth scroller wired to GSAP ScrollTrigger.
- Every motion has a complete static state: reduced motion, no JavaScript and WebGL failure all show full content.

## Colors

A cool lavender-grey sheet, ink so dark it reads as navy, one electric cobalt, and a pale periwinkle that takes cobalt's place on dark surfaces.

### Primary
- **Cobalt Signal** (#2140FF): the single accent. Text selection, focus rings, links inside body copy and legal pages, the primary button's hover fill, and the chapter number balloons inside the stage.
- **Sky Glow** (#93A2FF): cobalt's counterpart on dark. Links and hover on the viewport, the contact slab and the footer, the selected-node ring and active tab line in sample builds, and the sweeping underline on the email address. Cobalt never sits on a dark surface as text.

### Neutral
- **Lavender Sheet** (#EEF0F6): the page. Also the translucent nav fill once scrolled (at 90 percent opacity, blurred).
- **Night Ink** (#0C1524): all headline and body type on the sheet, the primary button fill, and the contact slab. Reads as near-navy, never pure black.
- **Ink Soft** (#363F4E) and **Ink Muted** (#565F70): lede and secondary copy, then roles, captions and dates. Both pass AA on the sheet.
- **Hairline** (rgba 12,21,36 at 12 percent) and **Hairline Strong** (28 percent): section rules, the proof rule above each case sentence, outlines of the line button.
- **Viewport Black** (#0A0E14): the dark stages: hero viewport, sample builds, the films stage. **On Viewport** (#E6EAF0) and **On Viewport Muted** (#A2ADBE) are the type on it, with a 14 percent hairline.

### Tertiary (product tints, showcases only)
- **Meža Birža Forest** (#123524): the green stage behind the auction platform screens, lifted by a radial gradient towards #1C4A33.
- **Audia Blush** (#F2E4E0): the one light showcase, a warm blush behind the iPad and two phones.
- **Kettle Teal** (#0D4F5C): the deep teal stage behind Kettle's devices, lifted towards #12697A.

### Sample-build signals
Green (#45D097), amber (#F2B53F), orange (#FF9F5A) and coral (#FF7A70) carry status and severity inside the dark sample windows only. They never appear on the sheet.

### Named Rules
**The One Cobalt Rule.** Cobalt is the only accent on the sheet. Product tints belong to their showcase and sample signals to their window; neither leaks onto the page.

**The Sky On Dark Rule.** On any dark surface, interactive colour is Sky Glow, not cobalt. Cobalt on near-black fails contrast.

**The Sheet Is Quiet Rule.** The lavender sheet holds type and hairlines only. Colour, glow, gradient and depth live inside a viewport.

## Typography

**Display Font:** Archivo variable (with system-ui, sans-serif), self-hosted, weight axis 100 to 900, width axis 62 to 125 percent.
**Body Font:** Archivo, regular weight, unstretched.
**Label/Mono Font:** Martian Mono (with ui-monospace, Menlo), only for code, logs, URLs and the numerals inside chapter balloons.

**Character:** A wide, heavy grotesque pushed to its widest comfortable stretch for display, then relaxed to normal width for reading. Tight tracking and sub-1 line height make headlines feel like one block of ink.

### Hierarchy
- **Display** (800, clamp 3rem to 6rem, 0.92, tracking -0.04em, stretch 112%): the hero h1 only. See the fitting rule below.
- **Section title** (800, clamp 3.4rem to 12rem, 0.86, -0.04em, stretch 112%): Work and Sample builds. Set on one line above the case names, never wrapped on desktop.
- **Headline** (800, clamp 2.4rem to 6rem, 0.96, -0.035em, stretch 112%): About and the contact prompt.
- **Case name** (800, clamp 2.8rem to 6rem, 0.95, -0.04em, stretch 118%): Meža Birža, Audia, Kettle, Launch films. The widest stretch on the page. Also the email address in the contact slab, sized to the viewport width and never wrapped.
- **Title** (800, clamp 1.8rem to 3.4rem, 1.02, -0.03em, stretch 112%): the seven service chapter headings inside the stage.
- **Lede** (400, 1.2rem, 1.5, Ink Soft, max 34em): the sentence under a title.
- **Body** (400, 1.0625rem, 1.55): running text, capped near 30 to 40em. Case intros step up to clamp 1.15rem to 1.45rem.
- **Label** (600, 1rem): buttons and the nav. Case roles are 600 at 1rem in Ink Muted.
- **Mono** (500, about 0.72rem, 1.9): log lines, URLs in browser bars, JSON panes, balloon numerals.

### Named Rules
**The Never Tighter Rule.** Display letter-spacing is -0.04em at the tightest. Nothing goes below that, however large.

**The Fit-To-Stage Rule.** The hero h1 stays on one line and is sized so its width equals the stage below it: font-size is the container width divided by --fit. English "Any build, with AI." is 9.07em wide, so --fit is 9.12 (the width plus 0.05). On phones the headline wraps and --fit-m is its widest wrapped line (default 5.08). Any other headline must set both values inline; the Latvian page does (--fit 12.97, --fit-m 5.69).

**The Mono Is Evidence Rule.** Martian Mono marks things a machine produced: code, logs, URLs. Never use it for labels, eyebrows or decoration.

## Layout

One fluid gutter, clamp 18px to 72px (3.4vw), frames every full-width section; the root font size itself scales from 16px to 20px. Sections stack with generous vertical air: cases begin clamp 80 to 160px apart, the Work and Sample builds blocks clamp 100 to 200px from the previous section.

Section heads are a two-column grid (1fr 1fr, gap about 4rem): the one-line title spans both columns above, the lede sits in the right column. Case heads use the same two-column grid, name and role left, one intro paragraph, one proof sentence and the links right. About is a 3fr and 9fr split with the ID portrait small on the left. Services, when not staged in the hero, are an auto-fit grid of 24rem minimums.

Each case has its own composition. Meža Birža is the default: name left, copy right, three browser frames staggered at different depths in a green stage. Audia is mirrored: the head swaps sides and right-aligns, with an iPad centred and a phone on each flank in the blush stage. Kettle is stacked: the name takes a full row, the body spreads across two columns (1.1fr and 1fr, max 68rem), the portrait tablet and four fanned phones (rotated -5, -1.5, 2 and 5 degrees) sit in the teal stage, and the Apple Watch steps out of the stage's frame, overlapping its lower edge at 6 degrees of tilt. Launch films are a two-up grid of video in a viewport-black stage.

Case proof is one sentence with one inline heavy number, for example "92% of the platform's 3,235 commits since 2020 are mine." The number is bold at 2.3em, stretch 118%, Ink, preceded by a full Ink rule. There are no stat rows, grids of numbers or counters.

Breakpoints: 1180px collapses the chapter rail to numbers; 999px stacks sample builds into scrollable, unpinned layouts; 900px collapses every two-column head to one column, restores the Audia and Kettle compositions to the standard order, and makes showcases 4 by 5 with devices rearranged; 760px lowers the nav to 60px, hides section links, and switches the hero to its wrapped headline. The nav is fixed at 68px (60px on phones); anchors scroll with that offset.

## Elevation & Depth

The sheet is flat: no shadows, no cards, no borders other than 1px hairlines. Depth is tonal and spatial instead. A dark rounded viewport on the light sheet is the main depth cue, and inside it depth is literal: three.js panels at different distances, devices drifting at their own parallax speeds, and soft long shadows under device frames.

### Shadow Vocabulary
- **Browser frame** (`0 0 0 1px rgba(255,255,255,.08), 0 50px 90px -40px rgba(0,0,0,.6)`): screenshots in the Meža Birža stage.
- **Phone** (`0 0 0 1px rgba(255,255,255,.08) inset, 0 50px 80px -30px rgba(0,0,0,.55)`), **Tablet** (`... 0 60px 90px -40px rgba(0,0,0,.55)`), **Watch** (`0 30px 50px -20px rgba(0,0,0,.6)`): device bezels, always with an inner highlight hairline.
- **Sample window** (`0 50px 90px -60px rgba(12,21,36,.55)`): the only shadow that falls on the sheet, a diffuse ground shadow under each sample build.
- **Selection ring** (`0 0 0 .2em rgba(147,162,255,.2)`): the selected node in the workflow sample.
- **Nav hairline** (`0 1px 0 hairline`, plus blur 10px saturate 1.3): once scrolled, the nav turns translucent and blurred, solid dark over the contact slab.

### Named Rules
**The Flat Sheet Rule.** Nothing on the sheet casts a shadow except a sample window's ground shadow. Raised things are dark and rounded, not shadowed.

**The Scrim Only Where Text Sits Rule.** Dark gradients appear inside the viewport only along the bottom (chapter rail) and the left (chapter copy), and fade out when that text is gone.

## Shapes

Round, large, and few. The signature shape is the big rounded stage: radius clamp 18px to 30px (--r-lg) on the hero viewport, every showcase, the contact slab's top corners and the films stage. Sample windows use a slightly tighter clamp 16px to 28px with an inner bezel so the window inside is concentric. Controls are full pills (999px): buttons, the language switch, URL bars. Device frames use proportional radii (phone about 15 percent by 7 percent, tablet 4.5 percent, watch 30 percent) so they scale with the stage. Rounded 14px is the medium radius for small blocks; app icons in case names are 22 percent rounded squares with a 1px hairline ring.

Stages open on scroll: a showcase begins as an inset clip (8 percent top and bottom, 6 percent sides, 40px corners) and grows to full bleed as it arrives; the contact slab does the same from 10 percent. Shapes grow into place rather than fade.

## Components

### Buttons
- **Shape:** full pill (999px), minimum height 3.1rem (2.5rem small), horizontal padding 1.5rem (1.1rem small), 600 weight, 10px gap for icons.
- **Primary:** Night Ink fill, white text. Hover fills with Cobalt Signal over 0.3s on the expo-out ease. On dark surfaces (the nav over the contact slab) the primary inverts to white fill with ink text.
- **Line:** transparent, 1px Hairline Strong outline, ink text. Hover darkens the outline to full ink. On the contact slab the outline is a 30 percent light line that goes fully light on hover.
- **Small:** the line button at 2.5rem, used for case links (store badges, domains) and Copy address.
- **Magnetic:** on fine pointers, primary buttons and the email address follow the pointer within their box (0.25 horizontally, 0.35 vertically, 0.5s power3). Never on touch.
- **Focus:** a 2px cobalt outline offset 3px; white inside dark stages.

### Navigation
A fixed 68px bar: wordmark in 800 weight and 112 percent stretch at left, section links in 500 weight, an LV pill with a 1px outline, then the primary pill button "Email me". Transparent over the hero; solid sheet with blur after the first 80 percent of a viewport; dark variant over the contact slab. Links drop out below 900px, the wordmark and button remain.

### Hero viewport
A pinned dark rounded stage under the one-line h1. The three.js scene shows real work as glossy panels, white, black and cobalt materials with a cobalt rim light, and screenshots and video textures. Seven service chapters play inside it as the viewport stays pinned: copy rises in on the left over a scrim, and a hairline rail along the bottom indexes the chapters. A single falling hairline is the only scroll hint, gone once the route starts. Without WebGL, JavaScript, or with reduced motion the stage shows a static poster and the services become a plain section.

### Showcases
Tinted, rounded stages holding device frames positioned by percentage so they scale as one composition. Devices carry data-speed offsets so each drifts at its own depth. See Layout for the three compositions.

### Case head and proof
Name, one-line role in Ink Muted, one intro paragraph, one proof sentence with an inline heavy number under a full ink rule, then small line links.

### Sample builds
Four product UIs (workflow, sales dashboard, shop assistant, security review) in dark rounded windows with a bezel, a browser-style URL bar, and the tag "Sample data" always visible. Data is invented, and the pages are finished states that scripts only animate towards. The shop assistant window is the one light interior. Each pins with position:sticky while its sequence plays. Interior colour comes from the sample-build signals and an internal palette of dark layers.

### Contact slab
A dark Night Ink slab with rounded top corners, a huge email address in 800 weight at 118 percent stretch, sized to the viewport and never wrapped, with a Sky Glow underline that sweeps in on hover. Below it a hairline row of Copy address and profile links.

### Legal and 404
Plain pages: a 46rem column, Archivo 800 title, Ink Soft body, hairline-ruled tables, cobalt links. Boring on purpose.

## Do's and Don'ts

### Do:
- **Do** keep the sheet #EEF0F6 and type #0C1524, with cobalt #2140FF as the single accent and sky #93A2FF as its stand-in on dark, over a #0A0E14 viewport.
- **Do** set display type in Archivo 800 with stretch 112 to 118 percent and letter-spacing -0.04em at tightest.
- **Do** use Martian Mono only for code, logs and URLs.
- **Do** fit the hero h1 to one line with --fit and --fit-m, and override both inline on any page with a different headline.
- **Do** put the section titles (Work, Sample builds) on a single line above the case names.
- **Do** use pill buttons, magnetic on fine pointers only.
- **Do** put dark content in rounded stages (--r-lg) and tint each product showcase: Meža Birža green, Audia blush, Kettle teal.
- **Do** give each case its own composition: Meža Birža default, Audia mirrored, Kettle stacked with the watch stepping out of its frame.
- **Do** write case proof as one sentence with one inline heavy number that can be verified.
- **Do** run one Lenis scroller wired to GSAP ScrollTrigger, and nothing else that scrolls smoothly.
- **Do** make every motion degrade to complete content: reduced motion removes smooth scroll, pinning and scrubbing; no JavaScript shows the finished page; WebGL failure shows the poster.
- **Do** label every sample build "Sample data" and use invented data in them.
- **Do** frame the author as a developer: AI is a tool for speed, and the architecture, review and tests are Guntis's.

### Don't:
- **Don't** use em dashes, eyebrows over headings, arrows or middle-dot lists in visible copy.
- **Don't** list technology as chips or tags. No tech chip lists.
- **Don't** add stat rows, counter grids or number tiles. Proof is one sentence.
- **Don't** claim a number that cannot be linked or counted, or invent prices, years, logos or testimonials.
- **Don't** call Guntis a "vibecoder" or write that AI builds the work.
- **Don't** put a sample build on the page without its "Sample data" tag.
- **Don't** repeat one case layout three times, or tighten display tracking below -0.04em.
- **Don't** put cobalt text on a dark surface, or shadows, gradients and colour on the bare sheet.
- **Don't** return to graphite and amber, robot or warehouse imagery, or a drafting-sheet look. All were rejected.
- **Don't** wrap Work or Sample builds titles onto two lines on desktop.
- **Don't** run a second smooth scroller.
