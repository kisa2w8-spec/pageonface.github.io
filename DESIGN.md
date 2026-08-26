---
name: SYSTEM_ERR ARCHIVE
description: Cybernetic brutalist editorial portfolio with interactive kinetic grid and telemetry
colors:
  bg: "#F9F9F9"
  text: "#000000"
  text-secondary: "#5D5F5F"
  text-muted: "#8E9090"
  white: "#FFFFFF"
  accent-green: "#00E676"
  accent-green-subtle: "#00C853"
  accent-red: "#FF003C"
  border: "rgba(207, 196, 197, 0.4)"
  border-dark: "rgba(0, 0, 0, 0.16)"
  overlay: "rgba(249, 249, 249, 0.78)"
  overlay-solid: "rgba(249, 249, 249, 0.92)"
typography:
  display-large:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "72px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-2px"
  display-medium:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-1.5px"
  headline-large:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "42px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-1px"
  headline-medium:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-1px"
  title-large:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.5px"
  title-medium:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.15
  body-nav:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "16px"
    fontWeight: 700
  body-icon:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "14px"
    fontWeight: 700
  body-arrow:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "13px"
    fontWeight: 700
  body:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "0.1px"
  label-nav:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.8px"
  label:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.8px"
  meta:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "9px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0.2px"
  meta-micro:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "8px"
    fontWeight: 700
    letterSpacing: "0.5px"
rounded:
  none: "0px"
  sm: "2px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "64px"
  3xl: "120px"
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "13px 36px"
  button-glass:
    backgroundColor: "{colors.overlay}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 14px"
  card-glass:
    backgroundColor: "{colors.overlay}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "24px"
---

# Design System

## Overview

SYSTEM_ERR ARCHIVE is an editorial-grade cybernetic brutalist design language. It pairs traditional literary serif typography (`Libre Caslon Text`) with high-density monospace telemetry (`JetBrains Mono`), set over an off-white canvas with active physics-driven kinetic grid deformation, interactive matrix decoders, and glassmorphism protection.

## Colors

- **Base Background**: `#F9F9F9` — stark, high-key editorial canvas.
- **Ink Primary**: `#000000` — strict high-contrast typography, structural borders, and filled CTA surfaces.
- **Secondary Ink**: `#5D5F5F` — technical captions, subtitles, body paragraphs.
- **Muted Ink**: `#8E9090` — labels, coordinate prefixes, background indices.
- **Accents**:
  - `accent-green` (`#00E676`): live system status heartbeat indicator.
  - `accent-red` (`#FF003C`): barcode laser scanline animation.
- **Surfaces & Glass**:
  - `overlay` (`rgba(249, 249, 249, 0.78)`): frosted glass layer with `backdrop-filter: blur(8px)` protecting text legibility against moving background grids.
  - `overlay-solid` (`rgba(249, 249, 249, 0.92)`): high-density frosted panels for sticky navigation and matrix stream overlays.

## Typography

- **Serif Display Hierarchy** (`Libre Caslon Text`):
  - `display` (84px / -3.5px tracking): Hero concept headers (`CONCEPT_01`).
  - `headline` (48px / -2px tracking): Section anchor headings (`WHO IS THE CREATOR?`).
  - `title` (24px / -0.5px tracking): Project titles and capability headers.
- **Monospace Technical Hierarchy** (`JetBrains Mono`):
  - `body` (12px / 1.8 line-height): Studio narrative, bio descriptions, specs.
  - `label` (10px / 700 weight / 0.8px tracking): Buttons, navigation links, tags, and category chips.
  - `meta` (9px / 400 weight / 0.2px tracking): Live GPS coordinates, telemetry feeds, frame tags, terminal logs.

## Layout

- **Max-Width Containers**:
  - Hero container: `1040px`
  - Content sections: `1152px`
- **Padding Scale**:
  - Desktop: `120px` vertical / `64px` horizontal
  - Tablet (≤1080px): `90px` vertical / `36px` horizontal
  - Mobile (≤768px): `70px` vertical / `20px` horizontal
- **Grid Systems**:
  - About section: 3-column asymmetric layout (`1.1fr 1.3fr 1.1fr`)
  - Works carousel: 3-column data matrix (`280px 1fr 240px`)

## Elevation & Depth

- **Atmospheric Depth**: Achieved through full-screen interactive kinetic canvas backdrop (`z-index: 0`) and fixed center vertical guideline (`z-index: 1`).
- **Shadows**:
  - Artwork elevation: `0 25px 35px -10px rgba(0, 0, 0, 0.18)`
  - Floating panels: `0 8px 24px rgba(0, 0, 0, 0.08)`
- **Glassmorphism Blur**: All interactive and readable surfaces feature `backdrop-filter: blur(8px)` with `-webkit-backdrop-filter: blur(8px)` to prevent kinetic grid lines from obscuring text.

## Shapes

- **Brutalist Sharp Geometry**: Border radius is strictly `0px` for buttons, cards, frames, and panels.
- **Pills & Circular Indicators**: `9999px` radius reserved exclusively for size selectors (`.rail-pill`), rail buttons (`.hero__circle-btn`), and status dots (`.status-dot`).
- **Technical Framing**: Corner brackets (`┌ ┐ └ ┘`), crosshair reticles (`+`), and orthogonal leader lines (`●───┐`).

## Components

1. **Navigation (`.nav`)**:
   - Fixed, centered text links with 1px active underline indicator.
   - Frosted blur background engaging on scroll.
   - Mobile full-screen slide-in drawer with hamburger icon.
2. **Hero Header & Telemetry Rails**:
   - Top chips (`< 100 >`, `< 300 >`) with live matrix scramblers.
   - Live GPS cursor tracker (`heroCoordLat`, `heroCoordLng`).
   - Left rail (`S H O P` vertical stack + arrow).
   - Right rail (level selector pills + live telemetry matrix stream).
   - Orthogonal callouts pointing directly to artwork.
   - Interactive barcode with red laser sweep animation.
3. **Works Carousel (`.works`)**:
   - Technical specs sidebar with metadata and `EXPLORE_DATA ↗` CTA.
   - Central high-contrast artwork display with scanning HUD overlay.
   - Real-time capability matrix with animated progress meters.
   - Keyboard arrow (`←` / `→`) and button navigation.

## Do's and Don'ts

### Do's
- **Preserve High Typographic Contrast**: Always pair dense monospace telemetry with expansive serif headers.
- **Maintain Glass Protection**: Ensure all text containers have `backdrop-filter: blur(8px)` and semi-transparent background.
- **Enable Micro-Interactions**: Use `data-scramble` for text elements, interactive hover states, and smooth easing transitions (`cubic-bezier(0.16, 1, 0.3, 1)`).

### Don'ts
- **Never add rounded corners to cards or buttons**: Keep brutalist sharp 90-degree edges.
- **Never use heavy saturated primary colors**: Stick to monochrome grayscale (`#F9F9F9`, `#000000`, `#5D5F5F`) with micro-accents of green (`#00E676`) and red (`#FF003C`).
- **Never obscure artwork with opaque containers**: Use glassmorphism and corner framing brackets.
