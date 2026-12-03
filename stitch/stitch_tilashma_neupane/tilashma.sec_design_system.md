---
name: "Tilashma.sec — Tactical Light"
description: "A sharp, high-contrast light-mode design system blending architectural grid precision with offensive security and red-team visual motifs."
---

## Overview

**Tilashma.sec — Tactical Light** is built for a cybersecurity practitioner, offensive security researcher, and full-stack developer. Instead of cliché dark-mode hacker tropes, it pairs a crisp daylight architectural canvas (`#FFFFFF` and `#F8FAFC`) with razor-sharp 1px slate borders (`#E2E8F0`), deep obsidian typography (`#0F172A`), and high-impact crimson red (`#DC2626` / `#B91C1C`) accents.

The aesthetic communicates precision, technical authority, and builder discipline: crosshair corner markers frame key cards, monospace terminal prefixes (`root@tilashma:~#`) anchor status metadata, and subtle tactical grid lines establish spatial order.

## Colors

The palette uses an obsidian-and-slate neutral foundation on pure white and cool off-white surfaces, punctuated by high-contrast crimson red for offensive security signals, primary actions, and active telemetry indicators.

- **Crimson Primary (`#DC2626`) & Crimson Deep (`#B91C1C`):** Drives primary CTAs, active status indicators, terminal prompts, and competition badges. Both clear WCAG AA (4.5:1+) with pure white (`#FFFFFF`) text.
- **Architectural Surfaces (`#FFFFFF`, `#F8FAFC`, `#F1F5F9`):** Pure white cards sit over an off-white `#F8FAFC` tactical grid canvas, separated by crisp `#E2E8F0` 1px borders.
- **Obsidian Ink (`#0F172A`) & Slate Muted (`#475569`):** High-legibility dark ink for headlines and body copy, with `#475569` for technical metadata and timestamps.

```yaml
colors:
  primary: "#DC2626"
  on-primary: "#FFFFFF"
  primary-hover: "#B91C1C"
  primary-container: "#FEF2F2"
  on-primary-container: "#991B1B"
  crimson: "#DC2626"
  crimson-dark: "#B91C1C"
  secondary: "#0F172A"
  on-secondary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  surface-canvas: "#F8FAFC"
  surface-container-low: "#F8FAFC"
  surface-container: "#F1F5F9"
  surface-container-high: "#E2E8F0"
  on-surface-variant: "#475569"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  error: "#B91C1C"
  on-error: "#FFFFFF"
  success: "#15803D"
  on-success: "#FFFFFF"
```

## Typography

A three-role typographic system pairs geometric authority with technical telemetry:

- **Headlines (`Space Grotesk`):** Sharp geometric sans-serif with tight tracking for section headers and display titles.
- **Body (`Inter`):** Clean, neutral sans-serif optimized for long-form technical summaries, blog excerpts, and timeline descriptions.
- **Monospace (`JetBrains Mono`):** Used for terminal command prefixes (`root@tilashma:~#`), status tags, dates, read times, and tech stack pills.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width Grid** (`1200px` max container) on desktop with `24px`–`32px` outer gutters, collapsing cleanly to single-column fluid stacks on mobile (`16px`–`20px` outer padding). A strict `4px` / `8px` base scale governs all spacing so card edges, terminal lines, and crosshair markers align to a rigid architectural grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **crisp 1px slate borders (`#E2E8F0`)** and **tonal contrast** (`#FFFFFF` cards over `#F8FAFC` grid canvas) rather than heavy drop shadows. Tactical cards feature subtle crosshair corner ticks (`+` or L-shaped 6px corner brackets in `#0F172A` or `#DC2626`) to reinforce precision framing without visual clutter. Interactive hover states sharpen borders to `#0F172A` or `#DC2626` with a minimal 2px hard offset or subtle surface tint.

## Shapes

The shape language is **architectural and razor-sharp**. Cards, terminal panels, and inputs use minimal corner radii (`0px` to `4px`) to evoke technical blueprints and security instrumentation. Only status indicators and timeline nodes use full circular geometry.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and immediate. Hover transitions on buttons, project cards, and navigation links land within `120ms` using a sharp `ease-out` curve. Tab switches and filter transitions use `180ms` opacity/color shifts. Nothing bounces, floats, or loops decoratively except a subtle cursor blink on terminal prompts if desired, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  panel-switch:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, technical, and practitioner-led. Position Tilashma Neupane strictly as a Cybersecurity Practitioner, Offensive Security Researcher, and Developer—never as a student in bio or hero copy.
- **Capitalisation:** Title Case for section headings, project names, and competition titles; uppercase monospace for status tags (`[ STATUS: OFFENSIVE SECURITY & DEVELOPMENT ]`, `OFFENSIVE SEC`, `LAB NOTES`, `DEV`).
- **Action labels:** Concrete and verb-led (`Explore Projects`, `Read Article ->`, `View Full Event Album ->`, `Send Message`).
- **Dates & numbers:** Use `tabular-nums` for all dates, read times, and BS/AD academic years.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
