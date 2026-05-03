---
name: PDL145 Territoires Manager
colors:
  surface: '#fcf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fcf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45464d'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#fcf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
typography:
  h1:
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  h2:
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  h3:
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-padding: 24px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style
The design system is engineered for the **PDL145 Territoires Manager**, focusing on institutional stability, administrative clarity, and operational efficiency. The brand personality is authoritative yet accessible, designed to evoke a sense of progress and transparent governance within the French territorial framework.

The visual direction follows a **Corporate Modern** aesthetic. It prioritizes information density without sacrificing legibility. Every interface element is designed to feel intentional and rigorous, reflecting the high stakes of territory management. The style leverages high-contrast elements and ample whitespace to ensure that complex data remains digestible for administrative officials and field operators alike.

## Colors
The color palette of this design system is anchored in a professional navy blue to establish institutional trust. The primary "Deep Navy" is used for navigation and primary actions, providing a strong visual weight. The secondary "Teal" acts as a refreshing accent for interactive elements and highlights, differentiating itself from the primary blue to prevent cognitive fatigue.

The background system utilizes a "Cool Gray" for page surfaces to reduce glare, while "Pure White" is reserved for interactive cards and containers, creating a clear "layered" effect. Status colors are chosen for high accessibility, using slightly deepened hues to ensure readability against light backgrounds, meeting WCAG 2.1 AA standards for contrast.

## Typography
This design system utilizes **Public Sans** for all levels of the hierarchy. As a typeface designed specifically for government services, it provides exceptional clarity and an institutional "official" tone. 

Typography is scaled for high readability in dense administrative tables and dashboards. We use a tighter letter-spacing for headlines to maintain impact, while body text uses standard spacing for long-form reading. All labels and typography are optimized for French language support, ensuring that diacritics (é, à, ç, etc.) are rendered with perfect balance and don't disrupt the vertical rhythm of the lines.

## Layout & Spacing
The layout follows a **fluid-to-fixed grid** model. On desktop, the dashboard uses a fixed-width sidebar for navigation, with a fluid content area that caps at 1440px to prevent excessive line lengths. 

The spacing rhythm is built on a 4px baseline grid, following Tailwind CSS's default increments. This ensures consistency across components. Padding within cards is generous (24px) to allow the data to breathe. For mobile views, margins compress to 16px, and the 12-column grid collapses into a single-column stack, ensuring that the application remains fully functional for field agents using smartphones or tablets.

## Elevation & Depth
Depth in the design system is conveyed through **Tonal Layers** and **Ambient Shadows**. We avoid heavy skeuomorphism in favor of subtle, diffused shadows that indicate interactivity and hierarchy.

- **Level 0 (Background):** The page background (#F8FAFC) sits at the lowest level.
- **Level 1 (Cards):** Containers for data and content use a subtle shadow (0px 1px 3px rgba(0,0,0,0.1)) to lift them slightly off the background.
- **Level 2 (Dropdowns/Modals):** Overlays and interactive menus use a more pronounced shadow (0px 10px 15px -3px rgba(0,0,0,0.1)) to indicate they are floating above the main interface.
- **Borders:** Low-contrast borders (Slate-200) are used in conjunction with shadows to define boundaries without adding visual noise.

## Shapes
The design system adopts a **Rounded** shape language to soften the institutional feel and provide a modern, user-friendly interface. 

Buttons and input fields use a standard 0.5rem (8px) radius. Larger components like dashboard cards and modals utilize a 1rem (16px) radius. This consistency in rounding helps create a cohesive visual language where elements feel like they belong to the same suite. Status badges and tags utilize a full pill-shape (9999px) to clearly distinguish them from interactive buttons or text inputs.

## Components
Consistent component styling is vital for administrative efficiency:

- **Buttons:** Primary buttons use the Deep Navy background with white text. Secondary buttons use a Teal outline. All buttons have a minimum height of 44px to be touch-friendly for mobile users.
- **Input Fields:** Use a white background with a Slate-300 border. Focused states utilize a 2px Teal ring to ensure the active field is unmistakable.
- **Data Tables:** These are the heart of the system. They feature a "Zebra" stripe pattern on rows and use sticky headers for long datasets.
- **Chips & Badges:** Used for territory status (e.g., "En cours", "Terminé"). They use high-contrast text against a light-tinted background of the respective status color.
- **Cards:** White containers with a 1px Slate-200 border. Card headers include a bold Title and an optional "Actions" area for context-specific buttons.
- **French Localization:** All components must account for French word lengths (which are typically 15-20% longer than English). Buttons and labels should never have fixed widths to prevent text clipping.