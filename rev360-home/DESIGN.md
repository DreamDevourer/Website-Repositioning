# Rev360 — Design Guidelines

> Reference document for the Rev360 website repositioning project.
> Source: `original-page.html` (captured from `https://rev360.cebra.la/`)

---

## 1. Typography

### Font Families

| Role | Font | Weight(s) | Source | CSS Declaration |
|------|------|-----------|--------|-----------------|
| **Primary / Brand** | GothamPro / Gotham Rounded | 400, 700 | CDN (`gotham-fonts@1.0.3`) | `font-family: 'GothamPro', sans-serif` |
| **Secondary** | Rubik | 400, 700 | HubSpot Google Fonts proxy | `font-family: 'Rubik', sans-serif` |
| **Secondary** | Lato | 400, 700 | HubSpot Google Fonts proxy | `font-family: 'Lato', sans-serif` |
| **Utility / Fallback** | Roboto | 100–900 + italics | Google Fonts | `font-family: 'Roboto', sans-serif` |
| **System Stack** | — | — | OS | `-apple-system, BlinkMacSystemFont, avenir next, avenir, helvetica neue, helvetica, ubuntu, roboto, noto, segoe ui, arial, sans-serif` |

### Type Scale

| Element | Size | Weight | Notes |
|---------|------|--------|-------|
| `h1` | 36px (desktop), 2rem (mobile) | 700 (`<strong>`) | Section titles; often mixed bold + regular |
| `h4` | ~21px | 500–700 | Card titles, stat blocks |
| `h5` | ~18px | 700 | Service card titles |
| `h6` | ~15px | 700 | Footer column headings |
| Body / `.paragrafo` | 18–20px | 400 | Main content paragraphs |
| `.paragrafo.min` | 18px | 400 | Smaller card descriptions |
| Nav links | 14px | 400 | `!important` override in nav |
| Buttons | 16px | 400 | All `.btn` variants |
| Small text | 12–14px | 400 | Labels, captions |

### Typographic Patterns

- **Headlines** use a bold + regular split for emphasis:
  `<h1><strong>Bold Part</strong> Regular Part</h1>`
- **Highlighted keywords** inside paragraphs use inline `color` on `<span>`:
  `<span style="color: #49c5dc;">highlighted phrase</span>`
- **Line breaks** within headings are done with `<br>` tags, not wrapping.
- All fonts use `font-display: swap` for performance.

---

## 2. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Teal** (Brand Primary) | `#3E9BBC` | `rgb(63, 156, 188)` | Hero background, CTA buttons, brand accent |
| **Cyan Accent** | `#49C5DC` | `rgb(73, 197, 220)` | Inline text highlights, stat emphasis |
| **Golden Yellow** | `#FDC100` | `rgb(253, 193, 0)` | Secondary accent, hover arrows |
| **Yellow Alt** | `#FFCC00` | `rgb(255, 204, 0)` | Accessibility plugin accent, badges |

### Neutral Colors

| Name | Hex | Usage |
|------|-----|-------|
| **White** | `#FFFFFF` | Text on dark backgrounds, section backgrounds |
| **Off-White / Ice Blue** | `#F2FCFF` | Light-blue section background (`rgba(242,252,255,1)`) |
| **Light Grey** | `#F5F5F5` / `#F7F7F7` | `.light-grey` section backgrounds |
| **Mid Grey** | `#D0D0D0` | Borders, dividers, content-box outlines |
| **Dark Slate** | `#33475B` | Body text (HubSpot default) |
| **Dark Navy** | `#1C2630` / `#212D3A` | Dark section backgrounds |
| **Black** | `#000000` | `.big-black` sections, high-impact backgrounds |

### Semantic Usage

| Context | Color |
|---------|-------|
| Primary CTA background | `#3E9BBC` |
| CTA text | `#FFFFFF` |
| Outlined button border (on dark) | `#FFFFFF` 1px solid |
| Outlined button border (on light) | Black variant |
| Hover arrow color | `#FDC100` |
| Text on dark backgrounds | `#FFFFFF` |
| Text on light backgrounds | `#33475B` / `#000000` |
| Highlighted text in stats | `#49C5DC` |
| Footer background | Black (via `.footer` section class) |

---

## 3. Buttons & CTAs

### Button Base

```css
.btn {
  border-radius: 5px;
  padding: 10px 25px;
  font-size: 16px;
  font-weight: 400;
  margin: 0px 15px;
  font-family: "GothamPro", sans-serif;
}
```

### Variants

| Class | Background | Text | Border | Use Case |
|-------|-----------|------|--------|----------|
| `.btn.cta` | `#3E9BBC` | White | None | Primary action ("Fale conosco") |
| `.btn.outlined` | Transparent | White | 1px solid white | Secondary on dark bg ("Soluções", "Sobre Nós") |
| `.btn.outlined.black` | Transparent | Black | 1px solid black | Secondary on light bg ("Soluções", "Falar com Consultor") |

### Button Behavior

- **Animated arrow** on `.btn.cta`: appends `>` via `::after` pseudo-element, slides right 5px on hover.
- Arrow color: default black SVG → `#FDC100` on hover.
- Hover transition: `transform 0.3s ease`.

### CTA Labels Used

| Label | Context |
|-------|---------|
| "Fale conosco" | Header nav CTA |
| "Soluções" | Hero + Solutions section |
| "Falar com Consultor" | Stats section |
| "Sobre Nós" | About/Black section |

---

## 4. Layout System

### Grid

- Built on **HubSpot's fluid grid**: `row-fluid`, `span12`, DnD sections.
- All content sections use `max-width: none` for full-width rows.
- Inner content constrained by `.container` class.

### Flexbox Utilities

| Class | Behavior |
|-------|----------|
| `.flex` | `display: flex` |
| `.flex.wrapper` | Flex with wrapping |
| `.flex.center` | Centered alignment |
| `.flex.space-even` | Evenly distributed items |
| `.flex.first-start` | Align items to start |
| `.flex.column` | Column direction |
| `.column-on-mobile` | Switches to `flex-direction: column` at ≤768px |
| `.tablet-row` | Row layout on tablets |
| `.row-on-mobile` / `.row-on-mobile-v2` | Maintains row on mobile |

### Width Constraints

| Class | Purpose |
|-------|---------|
| `.max-50` | 50% width container |
| `.max-60` | 60% width container |
| `.max-70` | 70% width container |
| `.maxmin-container` | CTA form area container |

### Responsive Breakpoint

- **Single breakpoint**: `768px` (mobile/desktop toggle).
- At ≤768px: `.column-on-mobile` activates, `.max-50/60/70` become 100%, `.hidden-block` hides.

---

## 5. Section Architecture

The page follows a **vertical section-stacking** pattern. Each section fills the full viewport width with alternating visual treatments.

### Section Flow (Top to Bottom)

| # | Section | Background | Border Radius | Key Content |
|---|---------|-----------|---------------|-------------|
| 1 | **Header / Nav** | Transparent over hero | — | Logo, nav links, "Fale conosco" CTA |
| 2 | **Hero** | Teal `#3E9BBC` solid | — | H1, subtitle, "Soluções" button, Elite badge, big "R" graphic |
| 3 | **Logo Carousel** | White `#FFFFFF` | `50px 0 0 0` (mobile) | Client logos in Slick slider, grayscale → color on hover |
| 4 | **Solutions** | White `#FFFFFF` | — | 6 content boxes in flex wrapper (2×3 grid) |
| 5 | **Services** | Ice Blue `#F2FCFF` | — | 5 service cards with images + descriptions |
| 6 | **Methodology** | White (default) | — | H1 + paragraph, flywheel diagram image |
| 7 | **Stats / CRM** | Light Grey `#F7F7F7` | `100px 100px` (top corners) | Full-width image, 3 stat blocks with cyan highlights |
| 8 | **Testimonials** | White | — | 4-card carousel with star ratings, prev/next buttons |
| 9 | **About (Crafted + Cebra)** | Black `#000000` | — | Image + 3 icon-list items with white HR dividers |
| 10 | **FAQ** | White | — | Accordion with 7 questions |
| 11 | **CTA** | Teal `#3E9BBC` | `0 0 150px 0` (bottom-right) | H1 + HubSpot embedded form, decorative "R" SVG |
| 12 | **Footer** | Dark (via `.footer` class) | — | Logo, sitemap, services, social links, copyright |

### Section Padding Pattern

| Section Type | Padding |
|-------------|---------|
| Hero | `250px 0 400px` (desktop), `380px` bottom (mobile) |
| Standard sections | `40px` top/bottom via DnD row padding |
| `.big-black` | `80px` (desktop), `30px` (mobile) |
| CTA blue section | `100px 0` |
| Margin overlap | Hero row has `margin-top: -80px` for nav overlap |

---

## 6. Shape Language & Border Radius

The design uses **organic, asymmetric rounded corners** extensively to soften the corporate feel.

| Element | Border Radius | Notes |
|---------|--------------|-------|
| **CTA section** | `0px 0px 150px 0px` | Large bottom-right curve |
| **Light grey section** | `100px 100px` | Both top corners rounded |
| **Logo section (mobile)** | `50px 0 0 0` | Top-left only |
| **Buttons** | `5px` | Subtle rounding |
| **Slick prev button** | `0 3px 3px 0` | Rounded right side |
| **Slick next button** | `3px 0 0 3px` | Rounded left side |
| **Toggle video button** | `4px` | Small pill |

---

## 7. Component Patterns

### Content Box (`.content-box`)

Used for the 6 solution cards in the Solutions section.

- Displayed in a `.flex.wrapper` (wrapping flex row)
- Contains an `h4` title (bold) + `.paragrafo.min` description
- Variant: `.content-box.no-border` for stat blocks

### Content Block (`.content-block`)

Used for the 5 service cards in the Services section.

- Contains a linked image + `h5` title + paragraph
- Wrapped in `<a>` tags for full-card clickability
- `.hidden-block` variant used as a spacer (hidden on mobile)

### Icon List Block

Used in the "Crafted & Cebra" black section.

- `.flex.first-start` layout: icon (78×78 SVG) + text column
- Items separated by `<hr class="white-hr">`
- 3 items: Compromisso com a Inovação, Excelência Comprovada, Estratégias Avançadas de CRM

### Accordion (FAQ)

- `<button class="accordion">` for question triggers
- `<div class="panel">` for collapsible answer content
- 7 FAQ items
- JS handled by external module: `module_FAQ-REV360.min.js`

### Testimonial Carousel

- Custom carousel (not Slick): `<div class="carousel-slide">` with `.testimonial` items
- 4 testimonials with star rating images
- Prev/next buttons: `#prevBtn` / `#nextBtn` with `❮` / `❯` characters
- JS handled by `module_Carrossel_Global.min.js`

### Logo Carousel

- **Slick.js** carousel for client logos
- Config: `infinite: true`, `slidesToShow: 4`, `autoplay: true`, `autoplaySpeed: 3000`
- Responsive: 2 slides at ≤768px, 1 at ≤480px
- Logos are **grayscale by default**, full color on hover (`filter: grayscale(100%)` → `grayscale(0)`)

### Floating Video Widget

- Fixed position: `left: 10px`, `bottom: 10px`
- Size: `180px × 320px` (portrait)
- HubSpot Video embed in iframe
- Toggle button ("X" / "+") to show/hide

---

## 8. Imagery & Icons

### Image Treatment

| Type | Format | Behavior |
|------|--------|----------|
| Client logos | JPG/WebP | Grayscale → color on hover, `object-fit: scale-down` |
| Service images | JPG | Full color, responsive `srcset` |
| Hero badge | WebP | HubSpot Elite Partner horizontal badge |
| Hero graphic | PNG | Large decorative "R" (brand mark) |
| Methodology diagram | PNG | Flywheel diagram |
| Icon-list icons | SVG | 78×78, white on black |
| Decorative backgrounds | SVG | `r-bg-sectiob-white.svg`, `r-trans-big-bg-1.svg` — positioned absolutely |
| Footer logo | SVG | `logo-oficial.svg` |
| Social icons | SVG | Spotify, Instagram, LinkedIn |

### Decorative "R" Elements

The large stylized "R" (brand mark) appears as:
- Hero section: `big-r.png` (533×534) beside the headline
- Black section: `r-bg-sectiob-white.svg` (179×531) positioned absolutely (`.r-absolute`)
- CTA section: `r-trans-big-bg-1.svg` (533×599) as `.black-cta-section-bg`

---

## 9. Navigation

### Desktop Nav

- Fixed header bar (`.header-block`)
- Logo: `Rev360_Guideline_retina-white-01.png` at 175px width
- Horizontal menu (`.nav-menu-desktop`) with dropdown for "Serviços"
- Menu items: Serviços (with submenu), Quem Somos, RevPod, RevAcademy, Depoimentos
- CTA button: "Fale conosco" (`.btn.cta`)

### Mobile Nav

- Hamburger menu (`.hamburger-menu`): 3 bars, appears at ≤768px
- Slide-in panel (`.nav-menu`): fixed position, 250px wide, slides from left
- Black background, same menu items
- Animation: `left: -250px` → `left: 0` with `transition: 0.3s ease`

---

## 10. External Dependencies

| Resource | Purpose | Source |
|----------|---------|--------|
| jQuery 1.7.1 + 3.6.0 | Legacy HubSpot + Slick dependency | HubSpot CDN + jQuery CDN |
| Slick Carousel 1.8.1 | Logo carousel | jsDelivr CDN |
| Font Awesome 6.2.0 | Icon font | cdnflare CDN |
| Gotham Fonts 1.0.3 | GothamPro / Gotham Rounded | jsDelivr CDN |
| Google Fonts (Roboto) | Utility font | Google Fonts |
| Readabler | Accessibility plugin (text-to-speech) | HubSpot Files |
| HubSpot Forms v2 | Embedded contact form | `js.hsforms.net` |
| GTM (`GTM-W4SL9ZZ9`) | Google Tag Manager | Google |
| Meta Pixel | Facebook tracking | Facebook |
| LinkedIn Insight Tag | LinkedIn tracking | LinkedIn |
| HubSpot Analytics | Page tracking | HubSpot |

---

## 11. Accessibility

- **Readabler** plugin is included but its trigger button is hidden (`display: none !important`).
- Menu uses `role="menu"` / `role="menuitem"` / `aria-haspopup` / `aria-expanded` attributes.
- Images have `alt` attributes and `loading="lazy"`.
- Language set to `pt-br` with accessibility locale `es` / `es-CL`.
- `.hs-screen-reader-text` class provides screen-reader-only content.

---

## 12. Design Language Summary

**Style:** Modern B2B SaaS / Technology Consultancy

**Key Characteristics:**
- **Teal + Gold + Black** color triad conveys trust, expertise, and energy
- **Organic rounded corners** (100px–150px) soften the corporate aesthetic
- **GothamPro** provides a geometric, authoritative typographic voice
- **High-contrast pairings** — white-on-teal, white-on-black, dark-on-light
- **Section-based storytelling** progresses through a conversion funnel:
  Value Proposition → Solutions → Services → Methodology → Social Proof → About → FAQ → CTA
- **Decorative brand mark** ("R") used as a recurring visual motif across sections
- **Grayscale-to-color** logo treatment signals professionalism and polish
- **Minimal iconography** — relies on imagery and typography over icon sets
- **Single responsive breakpoint** (768px) with column stacking for mobile
