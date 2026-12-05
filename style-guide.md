# Spot the Bot — Color and Style Guide

## 1. Visual Identity

Spot the Bot uses a dark cyberpunk aesthetic combining neon cyan and magenta, deep violet surfaces, atmospheric lighting, terminal-inspired typography, and angular geometry.

The existing website stylesheet provides the structural foundation: page shell, navigation, hero section, content panels, cards, game controls, forms, and responsive layout. The cyberpunk stylesheet provides the color palette, typography, lighting, and visual treatment. Retain the existing page structure rather than replacing it with the experimental game layout.

- Use dark surfaces with light, readable text.
- Use cyan and magenta as the principal accent colors.
- Use beveled corners, not rounded corners or pill-shaped elements.
- Reserve strong neon effects for headings, interactive elements, and important indicators.
- Maintain consistent styling across all pages.

## 2. Color Palette

### Primary Accents

| Color | Hex | Application |
| --- | --- | --- |
| Neon Cyan | `#00D9FF` | Human answer, primary actions, active progress, interactive accents |
| Neon Magenta | `#FF009D` | AI answer, heading glow, decorative accents |

### Secondary Accents

| Color | Hex | Application |
| --- | --- | --- |
| Electric Blue | `#007DFF` | Blue atmospheric lighting |
| Sky Blue | `#00AAFF` | Panel glow gradients |
| Ice Cyan | `#8EF3FF` | Online and active status indicators |
| Pale Pink | `#FFD5F2` | Main heading text |
| Muted Violet | `#754C9D` | Background grid |
| Deep Violet | `#4A235D` | Intermediate gradient border color |

### Backgrounds and Surfaces

| Color | Hex | Application |
| --- | --- | --- |
| Midnight Black | `#080610` | Page background |
| Dark Violet | `#100B1C` | Headers, main content, cards, navigation surfaces |
| Dark Plum | `#100817` | Buttons, form controls, inset interactive surfaces |
| Atmospheric Purple | `#310B35` | Background radial gradient |
| Muted Plum | `#33243E` | Inactive progress and subdued interface elements |
| Translucent Violet | `rgba(85, 42, 105, 0.15)` | Sample and inset content panels |

### Text

| Color | Hex | Application |
| --- | --- | --- |
| Primary Text | `#E9E4F4` | Body copy, game samples, emphasized information |
| Heading Text | `#FFD5F2` | Main page headings |
| Status Text | `#B9A9D0` | Game status and metadata |
| Secondary Text | `#A8A0BB` | Subtitles, supporting information, score labels |
| Section Labels | `#A19BB5` | Secondary headings and uppercase labels |
| Muted Text | `#80738F` | Footer and tertiary information |
| Active Control Text | `#080610` | Text on solid neon backgrounds |

### Transparent Colors

| Value | Application |
| --- | --- |
| `rgba(117, 76, 157, 0.09)` | Background grid lines |
| `rgba(85, 42, 105, 0.15)` | Translucent content surface |
| `rgba(222, 177, 255, 0.2)` | Sample and inset panel borders |
| `rgba(255, 0, 157, 0.06)` | Subtle inset magenta glow |
| `rgba(255, 255, 255, 0.16)` | Optional main heading reflection |

Cyan and magenta identify the Human and AI answer choices, respectively; neither color inherently means correct or incorrect. Communicate answer correctness explicitly with text.

## 3. Typography

Use the typography of the cyberpunk stylesheet throughout the existing website structure.

| Element | Font | Size | Letter Spacing |
| --- | --- | --- | --- |
| Body copy | Arial, sans-serif | 16px (default) | Normal |
| Main heading | Monospace, bold | `clamp(32px, 6vw, 64px)` | 5px |
| Subtitle | Arial, sans-serif | 16px | 2px |
| Section label | Monospace, bold, uppercase | 14px | 2px |
| Game sample | Arial, sans-serif | 17px | Normal |
| Game answer button | Monospace, bold | 17px | 3px |
| Game status and score | Monospace | 13px | 2px |
| Footer | Monospace | 11px | 4px |

Use a line height of `1.7` for general content, retaining the existing website's readable paragraph spacing, and `1.8` for game samples. Preserve the existing site's hierarchy of page headings, card headings, navigation, and labels. Do not apply the uppercase section-label treatment to every content heading.

## 4. Geometry and Corners

The website uses angled, diagonally opposing corners. Do not use visually rounded corners, rounded cards, pill-shaped buttons, or pill-shaped labels.

Use `corner-shape: bevel` in combination with individual corner-radius properties. Although these properties are named `border-radius`, they produce straight chamfered edges when the bevel shape is applied. Unspecified corners must remain square.

### Standard orientation

```css
border-radius: 0;
corner-shape: bevel;
border-top-left-radius: 24px;
border-bottom-right-radius: 24px;
```

### Mirrored orientation

```css
border-radius: 0;
corner-shape: bevel;
border-top-right-radius: 12px;
border-bottom-left-radius: 12px;
```

The standard orientation is the default. Use the mirrored orientation for secondary calls to action and the second answer option, as in the existing stylesheet.

| Component | Bevel Size | Orientation |
| --- | --- | --- |
| Site header | 24px | Standard |
| Navigation links | 12px | Standard |
| Dropdown panel and links | 12px | Standard |
| Hero and main page sections | 36px | Standard |
| Inner content and game panels | 24px | Standard |
| Information cards | 32px | Standard |
| Biography images | 18px | Standard |
| Primary buttons | 12px | Standard |
| Secondary buttons | 12px | Mirrored |
| Human answer button | 12px | Standard |
| AI answer button | 12px | Mirrored |
| Text fields, textareas, select controls | 6px | Standard |
| Submit buttons | 8px | Standard |
| Small labels and feature tags | 0px | Square |
| Status indicator | 0px | Square |
| Progress bars | 0px | Square |

The sizes for existing beveled components are taken from the structural stylesheet. The square labels and status indicator replace the rounded exceptions in that stylesheet. If bevel rendering is unavailable, use square corners rather than allowing the elements to fall back to rounded corners.

```css
@supports not (corner-shape: bevel) {
    .site-header,
    .nav-link,
    .dropdown-content,
    .dropdown-content a,
    .hero,
    .button,
    .hero-panel,
    .bio,
    .about,
    .resources,
    .contact,
    .bio-panel,
    .bio-panel img,
    .answer-option-a,
    .answer-option-b,
    .info-card,
    #content-p,
    input,
    textarea,
    .custom-select,
    .select-selected,
    .select-items div {
        border-radius: 0;
    }
}
```

## 5. Backgrounds and Gradients

### Page Background

Use the midnight background with a subtle violet grid and a purple radial gradient concentrated toward the bottom of the page.

```css
background-color: #080610;
background-image:
    linear-gradient(rgba(117, 76, 157, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(117, 76, 157, 0.09) 1px, transparent 1px),
    radial-gradient(ellipse at bottom, #310b35, transparent 65%);
background-size: 40px 40px, 40px 40px, 100% 100%;
```

### Atmospheric Lighting

Use fixed, noninteractive blurred light sources behind the content.

| Property | Magenta Light | Blue Light |
| --- | --- | --- |
| Color | `#FF009D` | `#007DFF` |
| Dimensions | 400px × 400px | 400px × 400px |
| Blur | 120px | 120px |
| Opacity | 0.32 | 0.32 |
| Position | Bottom left | Top right |
| Blend mode | Screen | Screen |

The ambient lights are diffuse background effects, not rounded interface elements. Their circular source shapes may be retained if needed for the lighting effect; alternatively, use radial gradients.

### Panel Border Gradient

```css
linear-gradient(135deg, #00d9ff, #4a235d 45%, #ff009d)
```

Use for prominent content panels and other high-emphasis surfaces. Preserve the beveled silhouette when applying gradients and glows.

### Panel Glow Gradient

```css
linear-gradient(135deg, #00aaff, #ff009d)
```

Use as a diffuse external glow with a 35px blur and 22% opacity. The main surface remains opaque dark violet.

## 6. Lighting and Shadows

| Effect | CSS Value | Application |
| --- | --- | --- |
| Main heading glow | `0 0 5px #ff009d, 0 0 15px #ff009d, 0 0 40px #ff009d` | Main headings |
| Standard neon glow | `0 0 8px var(--neon)` | Answer buttons and accent controls |
| Inner button glow | `inset 0 0 8px color-mix(in srgb, var(--neon) 20%, transparent)` | Answer buttons |
| Hover glow | `0 0 10px var(--neon), 0 0 30px var(--neon)` | Hovered or focused neon controls |
| Active progress glow | `0 0 10px #00d9ff` | Active progress segments |
| Subtle inset glow | `inset 0 0 30px rgba(255, 0, 157, 0.06)` | Sample panel |
| Panel glow | 35px blur, 22% opacity | Major content panels |
| Ambient glow | 120px blur, 32% opacity | Page background |

Use centered, diffuse neon glows in place of the existing hard offset purple and blue shadows. Keep ordinary text readable and avoid applying heavy glow to long passages.

## 7. Component Styling

| Component | Visual Treatment |
| --- | --- |
| Site header | Dark violet surface, angular corners, restrained accent glow |
| Brand | Bold monospace typography, pale pink with magenta glow |
| Navigation | Light text on dark surfaces; cyan accent for the active link; neon accent on hover/focus |
| Dropdown | Dark surface, beveled links, visible hover and keyboard-focus states |
| Hero | Dark violet panel, gradient border or diffuse glow, prominent neon heading |
| Primary CTA | Cyan border and text on dark plum; solid cyan with dark text on hover/focus |
| Secondary CTA | Magenta border and text on dark plum; solid magenta with dark text on hover/focus |
| Main page sections | Dark violet surface, angular corners, readable light text |
| Information cards | Dark surface, restrained glow or accent border, matching geometry |
| Game panel | Dark violet surface, cyan-to-magenta gradient border |
| Game sample | Translucent violet, light text, subtle border, 20px backdrop blur |
| Human answer | Neon cyan border, text, and glow |
| AI answer | Neon magenta border, text, and glow |
| Answer hover/focus | Solid matching neon background, midnight text, intensified glow |
| Progress bar | 4px high, cyan active segments, muted plum inactive segments |
| Status indicator | Ice cyan text, cyan pulse, square indicator if used |
| Forms | Dark plum fields, light text, visible borders and neon focus treatment |
| Footer | Muted violet text, monospace typography, restrained styling |

The palette does not define a separate green or red correctness scheme. Use explicit feedback text rather than treating the answer-option colors as outcome colors.

## 8. Layout and Spacing

Retain the structure and measurements of the existing website stylesheet rather than adopting the experimental 720px single-panel page layout.

| Component | Existing Layout Specification |
| --- | --- |
| Page shell | Maximum width 1200px; centered; padding 24px 20px 48px |
| Site header | Flexbox; space-between alignment; 20px gap; padding 18px 24px; 32px bottom margin |
| Main navigation | Wrapping flexbox; 12px gap |
| Navigation link | Padding 10px 16px |
| Hero | Grid; columns `1.3fr 0.9fr`; 32px gap; padding 40px |
| Introductory copy | Maximum width 560px |
| CTA group | Wrapping flexbox; 14px gap; 28px top margin |
| CTA button | Minimum height 48px; horizontal padding 22px |
| Feature list | Wrapping flexbox; 12px gap; 28px top margin |
| Inner hero and biography panels | Padding 22px |
| Main content sections | Padding 40px |
| Information grid | Three equal-width columns; 22px gap; 32px top margin |
| Information card | Padding 24px 22px |
| Answer box | Two equal-width columns; 12px gap |
| Answer option | Padding 18px 12px |
| Score row | Flexbox; space-between; 20px top margin; 18px top padding |
| Contact content panel | Maximum width 90%; centered; padding 20px |
| Form fields | Padding 10px |
| Footer | Centered; 32px top margin |

## 9. Responsive Design

Retain the breakpoints from the existing structural stylesheet.

### 800px and below

- Stack the site header vertically and align its contents to the start.
- Change the hero to a single column and reduce its padding to 28px 20px.
- Change the information grid to a single column.

### 540px and below

- Reduce the page shell's horizontal padding to 14px.
- Allow navigation to occupy the full width.
- Arrange navigation links in a wrapping two-column layout.
- Stack answer choices in a single column.

Keep the angular geometry and color hierarchy consistent across viewport sizes. Do not introduce horizontal scrolling.

## 10. Motion and Interaction

| Interaction | Duration | Timing |
| --- | --- | --- |
| Status pulse | 3s | `ease-in-out`, infinite, alternate |
| Button color and glow changes | 0.2s | `ease` |
| Navigation hover movement | 0.2s | `ease` |
| Navigation hover displacement | -1px | Vertical |
| Atmospheric lighting | Static | None |

Apply equivalent visual treatment to hover and keyboard-focus states. Avoid relying on color alone for feedback. Disable nonessential animation and transitions when the user prefers reduced motion.

```css
@media (prefers-reduced-motion: reduce) {
    .online {
        animation: none;
    }

    .button,
    .nav-link,
    .answer-option-a,
    .answer-option-b {
        transition: none;
    }

    .button:hover,
    .nav-link:hover,
    .nav-link.active {
        transform: none;
    }
}
```

## 11. CSS Design Tokens

The following proposed token set preserves the cyberpunk palette and the existing site's layout system. It is a reference for applying the style guide, not a replacement stylesheet. The existing HTML and CSS selectors do not need to change merely to adopt the tokens.

```css
:root {
    --neon-cyan: #00d9ff;
    --neon-magenta: #ff009d;
    --electric-blue: #007dff;
    --sky-blue: #00aaff;
    --ice-cyan: #8ef3ff;
    --pale-pink: #ffd5f2;
    --muted-violet: #754c9d;
    --deep-violet: #4a235d;

    --page-bg: #080610;
    --page-bg-bottom: #310b35;
    --surface: #100b1c;
    --surface-alt: #100817;
    --surface-inactive: #33243e;
    --surface-sample: rgba(85, 42, 105, 0.15);

    --primary: var(--neon-cyan);
    --primary-dark: var(--page-bg);
    --accent: var(--neon-magenta);
    --text: #e9e4f4;
    --text-heading: var(--pale-pink);
    --text-status: #b9a9d0;
    --text-secondary: #a8a0bb;
    --text-label: #a19bb5;
    --muted: #80738f;
    --border: rgba(222, 177, 255, 0.2);
    --box-shadow: var(--neon-magenta);
    --box-shadow2: var(--neon-cyan);
    --shadow: rgba(255, 0, 157, 0.06);
    --grid-color: rgba(117, 76, 157, 0.09);

    --gradient-border: linear-gradient(
        135deg, #00d9ff, #4a235d 45%, #ff009d
    );
    --gradient-glow: linear-gradient(
        135deg, #00aaff, #ff009d
    );

    --font-body: Arial, sans-serif;
    --font-display: monospace;
    --font-size-heading: clamp(32px, 6vw, 64px);
    --font-size-sample: 17px;
    --font-size-label: 14px;
    --font-size-status: 13px;
    --font-size-footer: 11px;

    --corner-shape: bevel;
    --bevel-field: 6px;
    --bevel-submit: 8px;
    --bevel-control: 12px;
    --bevel-image: 18px;
    --bevel-panel: 24px;
    --bevel-card: 32px;
    --bevel-section: 36px;

    --content-width: 1200px;
    --grid-size: 40px;
    --progress-height: 4px;
    --glow-subtle: 4px;
    --glow-standard: 8px;
    --glow-active: 10px;
    --glow-intense: 30px;
    --glow-ambient: 35px;
    --glow-atmosphere: 120px;
    --transition-speed: 0.2s;
    --pulse-duration: 3s;
}
```

Existing selectors that use dark background tokens as foreground colors or light surface tokens as backgrounds must be updated according to the semantic roles above. Simply replacing the old `:root` values would not be sufficient to convert the light-surface design to a dark-surface design.

## 12. Source of Design Decisions

- The colors, neon effects, atmospheric background, and game typography come from the first (cyberpunk) stylesheet.
- The website structure, component dimensions, layout, beveled geometry, and responsive breakpoints come from the second (existing website) stylesheet.
- Square small labels and status indicators, semantic accent assignments for non-game controls, and the token names are proposed conventions to reconcile the two stylesheets. They do not introduce new palette colors.
- This document specifies the intended design. It does not modify or test the website's implementation.
