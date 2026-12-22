---
name: "CivicLens Design System"
description: "Liquid Glass civic-tech design system with translucent frosted surfaces, specular highlights, deep indigo primary actions, and luminous ambient depth."
---

## Overview

CivicLens is a civic issue reporting and municipal operations platform designed for both city residents and local government teams. The interface pairs **Liquid Glass** translucency with institutional clarity: frosted-glass panels with crisp specular top borders, pill-shaped navigation and action controls, geometric sans-serif typography, and a focused indigo-and-navy palette over a soft luminous ambient mesh.

The design style is **Liquid Glass** — translucent light-first glass surfaces (`backdrop-filter: blur(22px–28px) saturate(180%)`), high-contrast ink typography (`#0F172A` / `#475569`), specular white borders instead of flat solid cards, and deliberate emerald and amber status accents reserved strictly for live issue states.

## Colors

The palette anchors on **Electric Cobalt Blue** (`#0047FF` / `#0035C5`) for primary calls to action, active navigation states, and live map highlights, paired with **Vibrant Neon Yellow** (`#EFFF00` / `#ECFC00`) for high-visibility accent badges and highlights, **Midnight Cobalt-Navy** (`#0B1228`) for high-contrast dark conversion banners, and crisp slate surfaces for effortless scanning.

- **Primary (Electric Cobalt Blue):** Drives primary CTAs ("Report an Issue", "Sign In"), active navigation states, and live map route highlights.
- **Secondary / Neon Yellow (`neon-yellow` / `light-secondary-container`):** Provides vibrant neon yellow energy for featured badges, active highlights, and dark-banner accents, always paired with deep ink (`#191B25` / `#1B1D00`) for high contrast.
- **Navy Surface:** Used for the high-contrast dark conversion banner and secondary dark header controls.
- **Success / Warning:** Reserved strictly for issue resolution states ("Resolved", "Active", "In Progress") and never used decoratively.

```yaml
colors:
  success: "#059669"
  on-success: "#1C1C1C"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  warning: "#D97706"
  on-warning: "#2A2A2A"
  warning-container: "#FEF3C7"
  on-warning-container: "#92400E"
  neon-yellow: "#EFFF00"
  on-neon-yellow: "#191B25"
  navy-surface: "#0B1228"
  on-navy-surface: "#F8FAFC"
  navy-muted: "#94A3B8"
  light:
    primary: "#0035C5"
    on-primary: "#FFFFFF"
    primary-container: "#0047FF"
    on-primary-container: "#FFFFFF"
    primary-tint: "#E8EDFF"
    on-primary-tint: "#00228A"
    secondary: "#5C6300"
    on-secondary: "#FFFFFF"
    secondary-container: "#ECFC00"
    on-secondary-container: "#1B1D00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8FF"
    on-background: "#191B25"
    surface: "#FFFFFF"
    surface-dim: "#F0EFFE"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FF"
    surface-container: "#EDEDFB"
    surface-container-high: "#E2E1F0"
    surface-container-highest: "#D9D9E7"
    on-surface: "#191B25"
    on-surface-variant: "#434657"
    outline: "#747688"
    outline-variant: "#D5D7E6"
    inverse-surface: "#191B25"
    inverse-on-surface: "#F0EFFE"
    inverse-primary: "#B9C3FF"
  dark:
    primary: "#B9C3FF"
    on-primary: "#00228A"
    primary-container: "#0047FF"
    on-primary-container: "#FFFFFF"
    primary-tint: "#001866"
    on-primary-tint: "#DDE1FF"
    secondary: "#ECFC00"
    on-secondary: "#1B1D00"
    secondary-container: "#DEED00"
    on-secondary-container: "#1B1D00"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B0F1D"
    on-background: "#E2E1F0"
    surface: "#0B0F1D"
    surface-dim: "#0B0F1D"
    surface-bright: "#1D1F29"
    surface-container-lowest: "#070912"
    surface-container-low: "#11131D"
    surface-container: "#1D1F29"
    surface-container-high: "#282934"
    surface-container-highest: "#33343F"
    on-surface: "#E2E1F0"
    on-surface-variant: "#C4C5DA"
    outline: "#8E8FA3"
    outline-variant: "#434657"
    inverse-surface: "#E2E1F0"
    inverse-on-surface: "#191B25"
    inverse-primary: "#0046FA"
```

## Typography

CivicLens uses **DM Sans** (closest Google Font match to Pinterest's Pin Sans) across display headlines, card titles, body copy, and navigation controls for a unified, friendly geometric-humanist voice, paired with **JetBrains Mono** for step indices, coordinates, and technical badges.

```yaml
typography:
  display-lg:
    fontFamily: "DM Sans"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.4px
  display-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.8px
  headline-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "DM Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

Desktop layouts use a centered **Fixed-Max-Width Grid** (`max-w-7xl`, ~1200px–1280px) with 24px–32px horizontal page gutters and generous 80px–96px vertical section rhythm. Mobile viewports collapse multi-column grids to single-column stacks with 16px horizontal padding. All spacing follows a 4px/8px base step.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 88px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **Low-Contrast Outlines** (`1px solid` hairline borders in `outline-variant`) paired with subtle surface stepping (`surface` vs. `surface-container-low`) rather than heavy drop shadows. Elevated floating overlays—such as the interactive Live Civic Map card and its pinned issue summary—use soft, diffused ambient shadows (`shadow-lg` / `shadow-xl` tinted in slate) to lift cleanly off the canvas.

## Shapes

Cards, map containers, and feature panels use generous rounded corners (`16px`–`24px`) for an approachable civic feel, while buttons, filter pills, and status badges use medium-to-pill radii (`10px`–`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Buttons and cards respond within 150ms using `ease-out` transitions on background color, border color, and subtle transform elevation. Status indicators and map pins remain calm and legible without distracting continuous loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, civic-minded, and direct. Avoid marketing buzzwords; speak in concrete street-level outcomes ("Report the issue clearly", "Routed to the right team", "Track every status update").
- **Capitalisation:** Sentence case for section headings and descriptions; Title Case for navigation items, button labels, and department names.
- **Button and action labels:** Action-oriented verb phrases ("Report an Issue", "Explore Categories", "Sign In", "Sign Up").
- **Numbers & identifiers:** Step labels use `STEP 01`, `STEP 02`, `STEP 03` in monospace uppercase; counts and metrics use tabular numerals.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
