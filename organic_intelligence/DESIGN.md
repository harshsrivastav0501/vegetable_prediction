---
name: Organic Intelligence
colors:
  surface: '#fdf7ff'
  surface-dim: '#ded8e0'
  surface-bright: '#fdf7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2fa'
  surface-container: '#f2ecf4'
  surface-container-high: '#ece6ee'
  surface-container-highest: '#e6e0e9'
  on-surface: '#1d1b20'
  on-surface-variant: '#494551'
  inverse-surface: '#322f35'
  inverse-on-surface: '#f5eff7'
  outline: '#7a7582'
  outline-variant: '#cbc4d2'
  surface-tint: '#6750a4'
  primary: '#4f378a'
  on-primary: '#ffffff'
  primary-container: '#6750a4'
  on-primary-container: '#e0d2ff'
  inverse-primary: '#cfbcff'
  secondary: '#63597c'
  on-secondary: '#ffffff'
  secondary-container: '#e1d4fd'
  on-secondary-container: '#645a7d'
  tertiary: '#765b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c9a74d'
  on-tertiary-container: '#503d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#22005d'
  on-primary-fixed-variant: '#4f378a'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4263'
  tertiary-fixed: '#ffdf93'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#fdf7ff'
  on-background: '#1d1b20'
  surface-variant: '#e6e0e9'
typography:
  h1:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  h3:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 24px
  margin: clamp(16px, 5vw, 64px)
---

## Brand & Style

This design system centers on a "Digital Greenhouse" aesthetic—merging the precision of data-driven price prediction with the tactile, organic warmth of fresh produce. The brand personality is dependable, transparent, and eco-conscious. It targets health-oriented shoppers and savvy consumers who value sustainability and market intelligence.

The visual style utilizes **Glassmorphism** as its primary container language to represent transparency in pricing and freshness. This is paired with a **Minimalist** layout philosophy to ensure complex data (like price trends) remains digestible. The interface should feel breathable, using expansive whitespace to evoke a sense of clarity and cleanliness.

## Colors

The palette is rooted in a "Forest to Table" narrative. **Forest Green** serves as the anchor for stability and growth, used primarily for navigation and primary actions. **Vibrant Lime** acts as the high-energy accent for price-drop alerts and "buy" signals, ensuring visibility. 

**Sand** and **Light Terracotta** are used sparingly as earthy neutrals to soften the digital experience and provide a grounded, organic feel to backgrounds and secondary labels. In dark mode, the "Sand" neutral transitions to a muted slate to maintain legibility while preserving the sophisticated eco-tech vibe.

## Typography

This system uses a tiered typographic approach to balance editorial warmth with functional clarity. **Newsreader** is utilized for headings to provide a "farm-to-table" menu feel—sophisticated, literary, and organic. 

**Be Vietnam Pro** is used for all UI elements, body text, and data points. Its modern, slightly rounded letterforms complement the organic serif of the headings while ensuring high legibility in dense price-prediction charts and product specifications.

## Layout & Spacing

The layout utilizes a 12-column fluid grid that adapts to the viewport, prioritizing content hierarchy. A generous 8px base unit ensures a rhythmic vertical flow. 

Whitespace is treated as a core design element; dashboard sections are separated by large "xl" spacing units to prevent visual fatigue during data analysis. Product grids use a flexible 24px gutter to allow the glassmorphic cards room to "breathe" and prevent the backdrop blurs from overlapping too intensely.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Ambient Shadows**. Surfaces do not simply sit on top of the background; they appear as translucent layers of varying "frosting" intensities.

- **Level 1 (Base):** Flat surfaces with a subtle 1px border in a low-opacity primary color.
- **Level 2 (Cards):** 70% opacity background with a 20px backdrop-blur and a very soft, diffused shadow (0px 10px 30px rgba(0,0,0,0.05)).
- **Level 3 (Modals/Popovers):** 90% opacity with a tighter shadow and a slightly more prominent "sand" or "lime" tinted rim light to indicate interactivity.

## Shapes

The shape language is purposefully soft and inviting. A **Rounded (Level 2)** configuration is applied across the system to evoke an organic, non-threatening feel. 

Buttons and interactive chips use the `rounded-xl` (1.5rem) setting, almost reaching a pill shape, while dashboard widgets and product cards use the `rounded-lg` (1rem) setting to maintain structural integrity while softening the overall grid.

## Components

### Buttons & Chips
- **Primary Action:** Solid Forest Green with Be Vietnam Pro (Medium). Uses a subtle lift on hover.
- **Filter Chips:** Glassmorphic background with a Lime Green border when active. 

### Cards & Widgets
- **Product Cards:** Feature a top-aligned image with a large radius. The bottom content area uses a glassmorphic overlay. On hover, the card scale increases slightly (1.02x) and the backdrop blur deepens.
- **Price Prediction Widgets:** Interactive line charts using Lime Green for upward trends and Terracotta for downward trends. Tooltips are glassmorphic with high-contrast text.

### Navigation
- **Sidebar/Navbar:** Uses a "frosted glass" effect that persists during scroll. Navigation items use high-contrast Forest Green for the active state, accompanied by a small vertical "lime" indicator.

### Input Fields
- **Search & Forms:** Subtle "sand" backgrounds in light mode, shifting to semi-transparent "forest" tones in dark mode. Borders only appear on focus, using a 2px Lime Green glow.