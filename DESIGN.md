---
name: gheryyan.dev
description: Portfolio of a developer who works in software and security, kept like a field log.
colors:
  graphite: "#0e0f11"
  graphite-raised: "#16181b"
  graphite-rule: "#26292d"
  graphite-rule-strong: "#5d6168"
  bone: "#ecebe6"
  bone-dim: "#a1a3a8"
  signal-amber: "#f0a43a"
  signal-amber-bright: "#f6b860"
  paper: "#f3f3f0"
  paper-raised: "#e8e8e4"
  paper-rule: "#d6d6d0"
  paper-rule-strong: "#8a8a84"
  ink: "#17181b"
  ink-dim: "#585b62"
  signal-amber-deep: "#9c5200"
  signal-amber-deeper: "#7f4300"
typography:
  display:
    fontFamily: "IBM Plex Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 8vw, 6.25rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "IBM Plex Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 6vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "IBM Plex Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.4vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "IBM Plex Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, Cascadia Mono, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  sm: "3px"
  md: "6px"
spacing:
  gutter: "clamp(20px, 5vw, 48px)"
  section: "clamp(48px, 8vw, 104px)"
  stack: "24px"
components:
  button-primary:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-amber-bright}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  tag:
    textColor: "{colors.bone-dim}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 9px"
  nav-button:
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "44px"
  contact-chip:
    textColor: "{colors.bone}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    height: "44px"
---

# Design System: gheryyan.dev

## Overview

**Creative North Star: "The Field Log"**

The site reads like a working engineer's field log: every entry numbered, every line ruled, nothing written that the work cannot back up. Projects and certificates are the entries; the interface is the notebook that holds them in order. It is technical in its bones (hairline rules, two-digit indexes, monospaced metadata) and warm in its materials (bone instead of white, graphite instead of black, one amber signal).

Density is moderate and calm. Large type carries the focal point on each screen (the name on home, the page title elsewhere) and everything else steps back. Sections differ in composition on purpose: an asymmetric hero, one lead project over two supporting ones, ruled rows for skills and certificates, a compact centered close for contact, where the email address is the one large target. Inner pages end on a one-line ruled close (the contact question, the email, a link to all options) above the footer.

Rejected on purpose: the default AI portfolio look of indigo or cyan gradients, glowing cards, glass panels everywhere, pill badges, and floating shadows.

**Key Characteristics:**
- Graphite and bone neutrals with a single Signal Amber accent.
- One type family, IBM Plex, with Mono reserved for small metadata.
- Hairline rules with a short amber tick and a two-digit index on every section head.
- Flat surfaces; depth comes from tone, never from shadow.
- Light and dark themes, both first-class, following the system and switchable.

## Colors

A neutral notebook in two lights (graphite at night, paper by day) with one amber signal that marks only what matters.

### Primary
- **Signal Amber** (dark theme, `signal-amber`): the only accent. Used for the primary call to action, the current navigation item's underline, the brand dot, the section tick and the loading bar. Text on it is graphite.
- **Signal Amber, bright** (`signal-amber-bright`): hover state of the primary button in the dark theme.
- **Signal Amber, deep** (light theme, `signal-amber-deep`): the same role on paper, darkened to keep 5:1 contrast. Text on it is white. Its hover is `signal-amber-deeper`.

### Neutral
- **Graphite** (`graphite`) / **Paper** (`paper`): page background, dark and light.
- **Graphite Raised** (`graphite-raised`) / **Paper Raised** (`paper-raised`): media frames, image placeholders, pressed states. The only "elevation" the system has.
- **Graphite Rule** (`graphite-rule`) / **Paper Rule** (`paper-rule`): hairline rules, card and tag borders, row dividers.
- **Graphite Rule, strong** (`graphite-rule-strong`) / **Paper Rule, strong** (`paper-rule-strong`): the border of every control (ghost buttons, nav buttons, contact chips), link underlines, "/" separators. At least 3:1 against the background. The faint Rule is for structure only (hairlines, card and image frames, tags), never the sole edge of something clickable.
- **Bone** (`bone`) / **Ink** (`ink`): primary text and headings.
- **Bone Dim** (`bone-dim`) / **Ink Dim** (`ink-dim`): secondary text, metadata, indexes. At least 4.5:1 on both background and raised surfaces.

### Named Rules
**The One Signal Rule.** Signal Amber appears only on the primary action, the current location and the motif tick. If amber marks a third thing on a screen, one of them is wrong.

**The Warm Neutral Rule.** Never pure black (#000) or pure white (#fff) as a surface. Graphite and paper sit close to neutral with only a trace of warmth, so the two themes read as one system and the amber stays the only warm signal. Paper is stone, not cream or beige.

## Typography

**Display Font:** IBM Plex Sans (with Segoe UI, system-ui)
**Body Font:** IBM Plex Sans (with Segoe UI, system-ui)
**Label/Mono Font:** IBM Plex Mono (with ui-monospace, Cascadia Mono)

**Character:** A plain, engineered grotesk drawn for an engineering company, set large and tight for headings and relaxed for reading. Mono plays the role of the log's margin notes: dates, indexes, counts, the domain-style brand.

### Hierarchy
- **Display** (600, clamp(2.5rem, 8vw, 6.25rem), 0.98, -0.035em): the name in the home hero only. Each word rises in once on load.
- **Headline** (600, clamp(2.2rem, 6vw, 4.25rem), 1, -0.03em): page titles on Projects, Certificates and Project detail.
- **Title** (600, clamp(1.6rem, 3.4vw, 2.5rem), 1.15): section headings next to their index. Contact keeps the same step; document sections on the detail page use clamp(1.4rem, 2.2vw, 1.8rem).
- **Card title** (600, 1.3rem; lead project clamp(1.5rem, 3vw, 2.25rem)): project names in cards.
- **Body** (400, 1rem, 1.6): running text. Long-form project prose uses 1.02rem at 1.75 line height, capped near 66ch.
- **Label** (Mono 400 to 500, 0.75 to 0.85rem, tabular figures): years, roles, indexes, counts, tags, the brand, the hero tagline (clamp(1rem, 1.6vw, 1.2rem)).

### Named Rules
**The Margin Note Rule.** Mono is for metadata and short labels only. No heading larger than the tagline is ever set in mono.

**The Sentence Case Rule.** No uppercase labels with wide letter-spacing. Labels are sentence case and earn attention by position, not by shouting.

## Layout

A single centered column (max 1240px) with fluid side gutters (clamp(20px, 5vw, 48px)). Section padding is fluid (clamp(48px, 8vw, 104px)) and varies per section so the rhythm breathes: the hero and contact get more air, document sections on the detail page get less.

Layouts are mobile-first and reflow at the widths where content breaks, not at device sizes:
- **Navigation:** links collapse into a "Menu" panel below 760px.
- **Hero:** stacks below 720px; above, text (1.6fr) and portrait (0.75fr, max 360px) sit side by side, bottom-aligned.
- **Featured projects:** the two supporting cards go side by side from 640px; the lead card splits into image and text from 880px.
- **Project archive:** auto-filling grid with a 320px minimum column.
- **Skills:** stacked, then name plus content from 640px, then three columns from 1000px.
- **Certificates:** index plus content, link moves to the right from 640px, four columns from 1040px.
- **Project detail:** text and gallery side by side from 940px; document sections become title column plus text column from 860px.

Every interactive target is at least 44px tall. The sticky header is 60px.

## Elevation & Depth

The system is flat. There are no shadows anywhere. Depth is conveyed by tone (raised surfaces are one step lighter than the page in dark mode, one step darker in light mode) and by hairline borders. The sticky header is the single translucent element: it blurs (12px) so text scrolling beneath it stays legible.

### Named Rules
**The Flat Page Rule.** Nothing floats. If an element needs separation, give it a rule or a raised tone, never a shadow or a glow.

## Shapes

Small, precise corners: 3px for tags and thumbnails, 6px for buttons, media frames, cards and chips. No pills. The theme swatch in the nav is the only circle. Hairlines (1px) structure everything: section heads, row dividers, media frames.

The signature shape is the **section tick**: a 40px by 2px Signal Amber segment sitting on the start of a section's top rule (centered on the contact section, on the bottom rule of page heads). On section heads it draws in from the left once, when the section scrolls into view.

## Components

### Buttons
Technical but warm: solid and compact, never glossy.
- **Shape:** gently squared corners (6px), 44px tall.
- **Primary:** Signal Amber fill with graphite text (white on paper theme), 18px side padding, Plex Sans 500 at 0.95rem.
- **Hover / Active:** fill brightens (dark) or deepens (light); press nudges down 1px.
- **Ghost:** transparent with a strong-rule border and primary text color; hover turns the border to the text color, press fills with the raised tone.
- **Icon button:** 44px square, no border at rest, strong-rule border on hover; used for gallery and lightbox arrows.

### Chips (tags and contact)
- **Tags:** 1px rule border, 3px corners, Mono 0.78rem in dim text. Static labels for tech stack, never clickable.
- **Contact email:** the address itself, set in Mono at clamp(1.25rem, 3.2vw, 1.85rem) with a 2px Signal Amber underline, breakable only after "@", next to a ghost Copy button that reads "Copied" for 2s.
- **Contact chips:** 44px tall, 6px corners, 1px rule border, a Mono kind label ("LinkedIn") followed by the value; each ends in a small ↗ that nudges up-right on hover. Centered and wrapping, secondary to the email.

### Cards / Containers
- **Project card:** no box. A 16:10 media frame (6px corners, 1px rule, raised tone behind) over Mono metadata, a title and a two-line summary. Hover scales the image to 1.03 and underlines the title.
- **Lead project card:** the same card split into a wide image and a bottom-aligned text column on larger screens.
- **Shadow Strategy:** none (see Elevation & Depth).

### Navigation
- Sticky 60px header with the translucent blur. Brand "gheryyan.dev" in Plex Mono 500 with an amber dot.
- Links in dim text, primary text on hover. The current page gets primary text plus a 2px Signal Amber underline offset 8px.
- Bordered Mono buttons on the right, each at least 44px square: a language switch showing the language it switches to ("ID" / "EN"), a theme switch with a small swatch previewing the next theme (below 420px only the swatch shows; its accessible name stays complete), and on small screens a labelled "Menu" button that opens a full-width panel of 48px rows; Escape closes it.
- Interface text exists in English and Bahasa Indonesia. Labels must fit both: Indonesian strings run longer, so test every new label in both languages at 360px.

### Section head (signature)
A 1px top rule, the amber tick on its start, a Mono two-digit index in dim text, then the section title. An optional link sits on the right (for example "All projects (05)").

### Ruled rows (skills, certificates, role points)
Entries separated by 1px rules, each led by a Mono index or a bold name. "/" separators between list items sit in the strong-rule color and stay attached to the preceding item so a wrapped line never starts with one.

### Gallery and lightbox
A 16:10 framed image that opens full size on click, with a control bar beneath it (arrows plus a Mono "02 / 05" counter) and square thumbnails; the current thumbnail is fully opaque with a text-color border, the rest at 55% opacity. The lightbox is always dark regardless of theme, traps focus, and closes with Escape.

### States
Loading shows a short 36px by 2px track with an amber segment sliding inside it plus "Loading {what}…". Errors name what failed and offer a ghost "Try again" button. Empty states say why nothing is there.

## Do's and Don'ts

### Do:
- **Do** keep Signal Amber to the primary action, the current location and the section tick (The One Signal Rule).
- **Do** start every section with the rule, tick and two-digit index.
- **Do** use Plex Mono with tabular figures for years, counts and indexes.
- **Do** separate with hairlines (1px) and raised tones; keep corners at 3px or 6px.
- **Do** verify both themes and every breakpoint; secondary text stays at 4.5:1 or better on page and raised surfaces.
- **Do** stop all motion under `prefers-reduced-motion`; motion only marks arrival (hero name, section tick) or responds to input.

### Don't:
- **Don't** use shadows, glows, glass panels (beyond the header) or gradients.
- **Don't** use pill shapes, uppercase wide-tracked labels or monospace headings.
- **Don't** add a second accent color or use amber for decoration.
- **Don't** put arrows on every link: ↗ only for links that open a new tab, ← and → only for direction.
- **Don't** use pure black or pure white surfaces.
