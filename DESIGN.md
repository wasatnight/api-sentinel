---
name: API Sentinel
description: StreamVox Violeta Líquida for local HTTP monitoring
colors:
  bg: "#0b0a0e"
  surface: "#28232f"
  rail: "rgba(25,21,30,.93)"
  field: "#0f0d14e8"
  raised: "#ece0ff12"
  line: "#e5ceff2b"
  text: "#fcf2ff"
  muted: "#e0d4e8"
  accent: "#f995d2"
  accent-ink: "#260f30"
  selected: "#f995d225"
  good: "#9ce5ca"
  caution: "#f2d090"
  bad: "#ffc4ce"
  missing: "#bcaec9"
  blue: "#cbabf8"
  glass-edge: "#e5ceff2b"
  glass-highlight: "#f3dcff15"
  popover: "#211b29f5"
  control-ring: "#f995d21f"
  bg-light: "#f5eff8"
  surface-light: "#fffaff"
  rail-light: "#fcf7ffe8"
  field-light: "#fff9ffeb"
  raised-light: "#67417e0e"
  line-light: "#76588338"
  text-light: "#291c35"
  muted-light: "#624b71"
  accent-light: "#873260"
  accent-ink-light: "#fff5fc"
  selected-light: "#b774a21b"
  good-light: "#18674f"
  caution-light: "#78510c"
  bad-light: "#aa304e"
  missing-light: "#735b81"
  blue-light: "#75489b"
  glass-edge-light: "#76588338"
  glass-highlight-light: "#ffffffcc"
  popover-light: "#fff9fff7"
  control-ring-light: "#87326018"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(2.5rem,3.6vw,3.3rem)"
    fontWeight: 700
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "25px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Barlow, Segoe UI, sans-serif"
    fontSize: "15px"
    lineHeight: 1.48
  action:
    fontFamily: "Barlow, sans-serif"
    fontSize: "14px"
    fontWeight: 700
rounded:
  control: "12px"
  panel: "16px"
  shell: "20px"
  capsule: "999px"
spacing:
  compact: "10px"
  grid: "12px"
  shell: "18px"
  panel: "20px"
components:
  button-primary:
    backgroundColor: "#f09bd9"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.capsule}"
    padding: "10px 17px"
    height: "42px"
  button-primary-light:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.accent-ink-light}"
    rounded: "{rounded.capsule}"
    padding: "10px 17px"
  button-secondary:
    backgroundColor: "{colors.field}"
    textColor: "{colors.text}"
    rounded: "{rounded.capsule}"
    padding: "10px 17px"
---

# Design System: API Sentinel

## Overview

**Creative North Star: “StreamVox · Violeta Líquida.”**

The user pinned the replacement: “cambiar el estilo visual al estilo visual que tiene streamvox”. Rose actions, graphite surfaces, violet ambient light and condensed headlines express StreamVox's visual language while retaining API Sentinel's name and existing AS logotype.

Reference: owner project 2026-12-03/files-pasted-by-the-user-directiva/outputs/StreamVox/DESIGN.md, apps/web/src/styles.css and docs/media/streamvox-panel-chat.png. Implemented authority: src/liquid.css, with src/site.css for the public presentation. src/theme.css retains styles/spectrum geometry in the legacy layer and loads glass then liquid overrides. Prior amber material is superseded where liquid overrides apply; preserve inherited interaction geometry and states.

**Key Characteristics:**
- Rose and violet ambient light above dark graphite; pale lilac and plum in light mode.
- Self-hosted Barlow body and control text; Barlow Condensed headings, brand and figures.
- Rounded panels, capsule actions, clear field boundaries and translucent floating bars.

Rendered refresh reviewed on desktop and 390px mobile in English/Spanish and both themes. Fresh actual-app screenshots use read-only fictional fixtures. Stable scrollbar gutters preserve mobile panel boundaries in full-page captures. Public headings render at 52px desktop and 38px mobile. Backend monitoring remains local.

## Colors

### Primary
Rose accent marks links, selection and focus. The primary action has a softer rose fill. Light mode deepens rose for pale action ink. Frontmatter values are normative.

### Secondary
Mint, amber, rose-red, muted lavender and violet distinguish healthy, degraded, failed, missing and informational content. Always pair monitoring color with a text label and existing spectrum shape.

### Neutral
Near-black canvas, graphite surfaces and pale violet text anchor dark mode. Pale lilac canvas, white-lilac surfaces and deep plum text anchor light mode. Thin translucent borders and inset highlights separate content.

## Typography

Barlow serves text and controls; Barlow Condensed serves headings, brand and metrics. Files in public/brand are self-hosted under OFL: Barlow 400/700 and Barlow Condensed 700. Bold faces are declared for weights 600–800. Preserve licenses; add no font dependencies.

Shared roles are normative in frontmatter. Metrics use condensed (30px, 700, line-height 1.1, tracking -0.015em). Supporting table text uses (12–14px). Mobile dashboard heading is (40px). Public hero scaling belongs to its surface brief.

## Layout

Desktop dashboard rail is (202px) wide with (18px) inset; canvas padding is (18px 18px 18px 238px), main horizontal padding (10px). Heading padding is (24px 26px), panel headers (19px 20px), metric gap (12px), metric padding (15px), minimum metric height (104px).

At (1280px), rail becomes (194px), inset (14px), canvas left padding (224px), heading actions stack below the introduction. At (950px), integration grid becomes one column, heading padding (22px). At (680px), canvas padding is (10px), rail uses the existing dismissible drawer with width min(270px, calc(100vw - 40px)), heading padding (22px 18px), metric gap (10px), minimum metric height (117px). Retain inherited internal table scrolling, aligned activity slots and smaller responsive rules.

## Elevation & Depth

**The Floating Bars Rule.** Main is transparent with no shadow/backdrop filter. Sidebar and topbar use blur (16px). Repeated panels use tonal layering and inset highlights; dialogs explicitly remove backdrop blur.

Dark fill: linear-gradient(155deg,#2d2736d9,#17141de8 76%); light: linear-gradient(155deg,#fffaffec,#f1e8f7e8 76%). Shadows are recorded exactly in the sidecar. Ambient radial gradients convey violet light, never operational status.

## Shapes

Use control radius (12px), panel radius (16px), floating bar/heading/dialog radius (20px), capsule action radius (999px). Preserve incumbent badge geometry and distinct spectrum marks. Public preview radius changes only in its surface composition.

## Components

### Buttons
Shared actions use capsule shape, bold Barlow and frontmatter padding/minimum height. Primary hover: dark #ffb0e6, light #a34379. Secondary uses field fill, visible border (dark #796786, light #9676a4), selected fill/accent border on hover. Preserve inherited active, disabled, loading and focus behavior.

### Cards / Containers
Graphite/lilac gradients, thin edges and inset highlights define panels. Metrics remain independent rounded cards. Preserve all local routes and existing operational content.

### Inputs / Fields
Use Barlow (14px), control radius, field fill and visible borders matching secondary actions. Preserve native select fallback, error/disabled states and focus rings. Dialogs use popover-backed gradients, existing native dismissal and sticky headers.

### Navigation and monitoring
Navigation rows have minimum height (44px), text (14px). Selected rows use violet borders and rose-tinted fills with light equivalents. Preserve drawer state, names, pressed/selected semantics, labeled badges and keyboard-accessible spectrum shapes.

### Motion and accessibility
Inherited feedback uses (180ms ease), transforms (250ms cubic-bezier(.16,1,.3,1)); overlays (280ms cubic-bezier(.16,1,.3,1)). Reduced motion disables application transitions/animations; preserve inherited static scrolling and reduced-transparency fallback. Forced colors use Canvas/CanvasText and visible principal boundaries. Keep focus (2px accent, 3px offset), native dialog semantics and contrast in both themes.

## Do's and Don'ts

### Do:
- Do preserve API Sentinel name/AS PNG, English/Spanish and light/dark.
- Do reuse liquid materials and Barlow families across existing components.
- Do preserve authorized GET/HEAD checks, collections, incidents, alerts, CSV reports, settings, integrations and profile/media.
- Do keep fictional examples separate from actual monitoring and private workspace data.

### Don't:
- Don't copy StreamVox name, logo or audio/chat product behavior.
- Don't imply Pages hosts the local monitoring backend or probes.
- Don't treat source documentation or passing builds as visual acceptance or real monitoring verification.
