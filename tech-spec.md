# LAKSNARRA - Technical Specification

## Project Overview

- **Name**: LAKSNARRA - Premium Wedding Emcee Portfolio
- **Type**: Single-page React application (Vite + TypeScript)
- **Complexity**: High - Custom cursor, scroll-driven animations, smooth scroll, slider, parallax, video backgrounds

---

## Development Environment

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19 | UI framework |
| TypeScript | ~5.6 | Type safety |
| Vite | ~6.0 | Build tool & dev server |
| Tailwind CSS | 3.x | Utility-first CSS |
| shadcn/ui | latest | UI component primitives (minimal usage) |

---

## Dependencies

### Core Framework

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.0.0 | UI library |
| `react-dom` | ^19.0.0 | React DOM renderer |
| `typescript` | ~5.6.0 | Type system |
| `vite` | ^6.0.0 | Build tool |
| `@vitejs/plugin-react` | ^4.0.0 | Vite React plugin |

### Styling

| Package | Version | Purpose |
|---------|---------|---------|
| `tailwindcss` | ^3.4.0 | Utility CSS framework |
| `postcss` | ^8.4.0 | CSS processing |
| `autoprefixer` | ^10.4.0 | Vendor prefixes |
| `tailwind-merge` | ^2.6.0 | Tailwind class merging |
| `clsx` | ^2.1.0 | Conditional class joining |
| `class-variance-authority` | ^0.7.0 | Component variant management |

### Animation

| Package | Version | Purpose |
|---------|---------|---------|
| `gsap` | ^3.12.0 | Core animation engine - timelines, tweens, all scroll-driven animations |
| `lenis` | ^1.1.0 | Smooth scroll with inertia (~1.2s duration) |
| `react-fast-marquee` | ^1.6.0 | Continuous logo slider carousel |

### Icons

| Package | Version | Purpose |
|---------|---------|---------|
| `lucide-react` | ^0.460.0 | Icon library (close, arrows, external-link, play, menu, chevron-down) |

### shadcn/ui (installed via CLI)

| Component | Purpose |
|-----------|---------|
| `dialog` | Video lightbox modal for showreel play button |

### Fonts (loaded via Google Fonts CDN in index.html)

| Font | Weights | Purpose |
|------|---------|---------|
| Playfair Display | 400 (Regular) | Display headings, hero text, serif typography |
| Poppins | 300 (Light) | Body text, navigation, buttons, labels |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@types/react` | ^19.0.0 | React type definitions |
| `@types/react-dom` | ^19.0.0 | React DOM type definitions |
| `@types/node` | ^22.0.0 | Node type definitions |
| `eslint` | ^9.0.0 | Code linting |
| `@eslint/js` | ^9.0.0 | ESLint JS config |
| `typescript-eslint` | ^8.0.0 | TypeScript ESLint |
| `globals` | ^15.0.0 | Global variables for ESLint |

---

## Component Inventory

### shadcn/ui Components

| Component | Source | Usage | Customization |
|-----------|--------|-------|---------------|
| Dialog | `npx shadcn add dialog` | Video lightbox modal for showreel | Dark overlay rgba(0,0,0,0.9), custom close button, full-screen video embed |

### Custom Components

#### Layout

| Component | Props | Description |
|-----------|-------|-------------|
| `Navigation` | `scrolled: boolean` | Fixed top nav with logo, links, CTA. Background transitions transparent → semi-transparent dark on scroll. Mobile hamburger overlay menu. |
| `Footer` | - | Multi-column footer with logo, nav links, social links, copyright, back-to-top. |
| `Container` | `children, className, wide?: boolean` | Max-width wrapper (1280px default, 1600px wide). Responsive padding. |

#### Sections

| Component | Props | Description |
|-----------|-------|-------------|
| `HeroSection` | - | Full-screen video background with dark overlay. Massive serif name heading, subtitle, CTA button, floating label, animated scroll indicator. Staggered entrance animation on load. |
| `IntroStatementSection` | - | Large italic serif heading with subtitle and text link. Decorative metallic lines with parallax. |
| `PhotoGallerySection` | - | Scattered editorial photo layout (4 images at varied sizes). Large headline overlay. Image reveal animations with gold sweep. Parallax on each photo. |
| `SignatureExperiencesSection` | - | 3-column service cards with gold icons, headings, descriptions. Hover reveals background image with dark overlay. |
| `ExperienceStatsSection` | - | Logo marquee slider + 3-column stats grid with large numbers. Staggered number entrance. |
| `ShowreelSection` | - | Video background section with centered heading, subtitle, play button. Opens video lightbox on click. |
| `ServicesGridSection` | - | 3x2 image grid with gradient overlays and floating labels. Staggered grid entrance. Image hover scale. |
| `TestimonialsSection` | - | Two-column editorial layout. Left: heading + body + photo. Right: decorative photo + testimonial list. |
| `WhyLaksnarraSection` | - | 3-column info cards with gold icons, vertical dividers. Staggered entrance. |
| `FooterCTASection` | - | Centered large heading + gold CTA button. |

#### Reusable Components

| Component | Props | Description |
|-----------|-------|-------------|
| `CustomCursor` | - | Dual-element cursor: 5px dot + 50px circle border. Follows mouse with smooth delay. Scales on interactive/text hover. Hidden on mobile/touch. |
| `Preloader` | `onComplete: () => void` | Dark loading screen with centered logo. Fades out, slides up to reveal page. Locks scroll during load. |
| `ScrollToTop` | - | Fixed bottom-right circular button. Appears after scrolling past hero. Smooth scroll to top on click. |
| `Button` | `variant: 'default' \| 'primary' \| 'secondary' \| 'text', children, className, ...props` | Pill-shaped button (40px radius). Variants: white border (default), gold bg (primary), black bg (secondary), text underline (text). |
| `TextLink` | `children, href, className` | Text link with underline that retracts on hover (scaleX transform). |
| `FloatingLabel` | `children, className` | Small uppercase subtitle text with letter-spacing. Used across multiple sections. |
| `SectionHeader` | `label, heading, className` | Reusable section header with label + heading combo. |
| `ImageReveal` | `src, alt, className, parallaxSpeed?: number` | Image with gold overlay sweep animation on scroll entry. Optional parallax. |
| `MetallicLines` | `position: 'left' \| 'right' \| 'both', className` | Decorative diagonal brushed-metal lines background element. Optional parallax. |
| `GrainOverlay` | - | Fixed full-viewport subtle noise texture overlay. pointer-events: none. |
| `VideoBackground` | `src, poster?, overlayOpacity?: number` | Full-cover looping video with optional poster and dark overlay. |
| `StatCard` | `number, label` | Large serif number + smaller label. Used in stats section. |
| `TestimonialCard` | `quote, name, role` | Quote in italic serif + name + role. Gold decorative quotation mark. |
| `ServiceCard` | `icon, title, description, link, bgImage` | Service column with icon, title, description. Hover reveals bg image. |
| `WhyCard` | `icon, title, description` | Info card with gold icon, heading, description. |
| `GridCell` | `image, label` | Image grid cell with gradient overlay and floating label. |

#### Hooks

| Hook | Purpose |
|------|---------|
| `useLenis` | Initialize and manage Lenis smooth scroll instance. Sync with GSAP ScrollTrigger. |
| `useScrollTrigger` | Register GSAP ScrollTrigger plugin. Reusable scroll-triggered animation setup. |
| `useMediaQuery` | Responsive breakpoint detection (returns boolean for given breakpoint). |
| `useCursorHover` | Context/provider for custom cursor hover states (interactive vs text). |

---

## Animation Implementation

### Animation Library: GSAP

GSAP is the primary animation engine. All animations use GSAP timelines and tweens. The ScrollTrigger plugin handles viewport-based triggers.

### Animation Table

| Animation | Library | Plugin | Implementation Approach | Complexity |
|-----------|---------|--------|------------------------|------------|
| **Smooth Scroll** | Lenis | - | Initialize Lenis with ~1.2s duration, smooth easing. Sync with GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`. RAF loop for Lenis. | Medium |
| **Preloader Fade-Out** | GSAP | - | Timeline: overlay opacity 1→0, translateY 0→-100%, 0.6s, Power2.easeIn. Unlock scroll on complete. | Low |
| **Hero Content Entrance** | GSAP | - | Timeline (after preloader): video fade 0→1 (1s), label fade+translateY (0.8s, 0.3s delay), heading word stagger (1s, 0.5s delay, Power3.easeOut), subtitle fade (0.6s, 0.9s), CTA fade (0.6s, 1.1s). | Medium |
| **Scroll-Triggered Reveals (default)** | GSAP | ScrollTrigger | `gsap.from(el, { opacity: 0, y: 40, duration: 0.6, ease: 'power2.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%' } })` | Low |
| **Heading Entrance** | GSAP | ScrollTrigger | `gsap.from(el, { opacity: 0, y: 60, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%' } })` | Low |
| **Image Reveal (gold sweep)** | GSAP | ScrollTrigger | Timeline per image: (1) golden overlay div scaleX 0→1 from left (0.75s, power2.inOut), (2) overlay scaleX 1→0 to right (0.75s), simultaneously image scale 1.2→1.0. Triggered on scroll entry. | High |
| **Parallax (images)** | GSAP | ScrollTrigger | `gsap.to(el, { y: -100, ease: 'none', scrollTrigger: { trigger: section, scrub: true } })` with varied y values per element. Desktop only. | Medium |
| **Parallax (decorative)** | GSAP | ScrollTrigger | Same pattern as image parallax with smaller y offsets (0.1x–0.5x). Desktop only. | Low |
| **Nav Background Transition** | GSAP | ScrollTrigger | ScrollTrigger at 100px scroll position toggles class/background. CSS transition handles the visual change. | Low |
| **Intro Section Entrance** | GSAP | ScrollTrigger | Heading: opacity 0, y: 60 → opacity 1, y: 0 (1.2s, power3.out). Subtitle: same with 0.2s delay. Text link: fade 0.4s delay. Metallic lines parallax 0.1x. | Low |
| **Photo Gallery Reveals** | GSAP | ScrollTrigger | 4 images with Image Reveal animation (gold sweep), staggered 0.2s by scroll position. Headline entrance. Parallax on each photo (varied rates). | High |
| **Signature Experiences Entrance** | GSAP | ScrollTrigger | Section header heading entrance. Columns: opacity 0, y: 40 → opacity 1, y: 0 (0.8s, 0.15s stagger, power2.out). | Low |
| **Service Column Hover** | CSS + GSAP | - | `mouseenter`: GSAP timeline - bgImage opacity 0→1, scale 1.05→1.0 (0.6s). `mouseleave`: reverse. CSS handles link color transition to gold. | Medium |
| **Logo Slider** | react-fast-marquee | - | `<Marquee speed={50} pauseOnHover={true} gradient={false}>` wrapping 7 logo images (duplicated for seamless loop). | Low |
| **Stats Entrance** | GSAP | ScrollTrigger | Label entrance (0.8s). Numbers: staggered opacity 0, y: 60 → opacity 1, y: 0 (1s each, 0.2s stagger, power3.out). | Low |
| **Showreel Entrance** | GSAP | ScrollTrigger | Heading: opacity 0, y: 60 → opacity 1, y: 0 (1.2s, power3.out). Subtitle fade 0.2s delay. Play button: opacity 0, scale: 0.8 → opacity 1, scale: 1.0 (0.8s, 0.4s delay, back.out for bounce). | Medium |
| **Play Button Hover** | CSS | - | `transition: all 0.4s; &:hover { scale: 1.05, border-color: white, background: rgba(255,255,255,0.1) }` | Low |
| **Services Grid Entrance** | GSAP | ScrollTrigger | 6 cells stagger from bottom-left to top-right: opacity 0, y: 40 → opacity 1, y: 0 (0.6s, 0.1s stagger, power2.out). | Low |
| **Grid Cell Image Hover** | CSS | - | `overflow: hidden` on container. Image `transition: transform 0.6s ease-out; &:hover { scale: 1.03 }` | Low |
| **Testimonials Entrance** | GSAP | ScrollTrigger | Left heading (1.2s, power3.out), body text (0.8s, 0.2s delay). Photos: Image Reveal (gold sweep). Testimonials: staggered opacity 0, y: 30 → opacity 1, y: 0 (0.6s, 0.15s stagger). | High |
| **Why Cards Entrance** | GSAP | ScrollTrigger | Section header entrance. Cards: staggered opacity 0, y: 40 → opacity 1, y: 0 (0.8s, 0.15s stagger, power2.out). | Low |
| **Footer CTA Entrance** | GSAP | ScrollTrigger | Heading: opacity 0, y: 60 → opacity 1, y: 0 (1.2s, power3.out). Button fade 0.3s delay. | Low |
| **Footer Entrance** | GSAP | ScrollTrigger | Content: opacity 0, y: 30 → opacity 1, y: 0 (0.8s, power2.out). | Low |
| **Custom Cursor Follow** | Vanilla JS | - | `mousemove` listener updates CSS `transform: translate3d(x, y, 0)` on cursor elements. Dot follows immediately, circle follows with 0.15s CSS `transition` delay. RAF for smooth updates. | Medium |
| **Cursor Hover Scale** | Vanilla JS + CSS | - | Add data attributes (`data-cursor="interactive"` / `data-cursor="text"`) to elements. Mouseenter/mouseleave toggle CSS classes. Dot scales to 0.5, circle scales to 2.0 (interactive) or 0.5 (text). `transition: transform 0.3s`. | Medium |
| **Scroll Indicator Bounce** | CSS | - | `@keyframes bounce { 0%,100% { translateY(0) } 50% { translateY(10px) } }` duration 2s, infinite, ease-in-out. | Low |
| **Scroll-to-Top Button** | GSAP | ScrollTrigger | ScrollTrigger toggle for opacity 0→1 after hero. Click triggers `lenis.scrollTo(0)`. Hover: background white→gold. | Low |
| **Button Hover (default)** | CSS | - | `transition: border-color 0.6s, background 0.6s` — border rgba(255,255,255,0.2)→rgba(255,255,255,0.4), bg transparent→rgba(255,255,255,0.1) | Low |
| **Button Hover (primary)** | CSS | - | `transition: background 0.6s` — bg #dec180→#e8d49a | Low |
| **Text Link Hover** | CSS | - | Underline via `background-image: linear-gradient`. On hover `transform: scaleX(0)` with `transform-origin: right`, `transition: transform 0.6s`. | Low |
| **Mobile Menu Open/Close** | GSAP | - | Open: overlay opacity 0→1 (0.4s), menu items staggered opacity 0, x: 40 → opacity 1, x: 0 (0.6s, 0.1s stagger). Close: reverse. | Medium |

---

## State & Logic Plan

### Global State (React Context)

| State | Type | Purpose |
|-------|------|---------|
| `isLoading` | `boolean` | Preloader visibility, scroll lock |
| `isReady` | `boolean` | Page ready, intro animations triggered |
| `cursorState` | `'default' \| 'interactive' \| 'text' \| 'hidden'` | Custom cursor appearance mode |
| `isMobileMenuOpen` | `boolean` | Mobile nav overlay visibility |
| `isVideoModalOpen` | `boolean` | Showreel video lightbox visibility |

### Data Flow

```
App (Providers)
├── Preloader (manages isLoading → isReady sequence)
├── CustomCursor (reads cursorState from context)
├── GrainOverlay (static)
├── Navigation (reads isMobileMenuOpen, scroll position)
├── <main> (Lenis scroll container)
│   ├── HeroSection (triggers on isReady)
│   ├── IntroStatementSection
│   ├── PhotoGallerySection
│   ├── SignatureExperiencesSection
│   ├── ExperienceStatsSection
│   ├── ShowreelSection (triggers isVideoModalOpen)
│   ├── ServicesGridSection
│   ├── TestimonialsSection
│   ├── WhyLaksnarraSection
│   ├── FooterCTASection
│   └── Footer
├── VideoModal (reads isVideoModalOpen)
├── ScrollToTop (reads scroll position)
└── MobileMenu (reads isMobileMenuOpen)
```

### State Management

No external state library needed. React Context + useState/useReducer is sufficient for the minimal global state. All scroll-triggered animations are handled by GSAP ScrollTrigger (imperative, not React state).

### Lenis + GSAP ScrollTrigger Integration

Lenis must be synced with GSAP ScrollTrigger for smooth scroll to work with scroll-driven animations:

1. Initialize Lenis instance in `useLenis` hook
2. Connect Lenis scroll events to ScrollTrigger.update
3. Use `gsap.ticker.add()` for Lenis RAF loop
4. Call `ScrollTrigger.scrollerProxy()` if needed
5. Refresh ScrollTrigger on Lenis resize

### Responsive Behavior

| Feature | Desktop (≥1024px) | Mobile (<1024px) |
|---------|-------------------|-------------------|
| Custom cursor | Visible | Hidden |
| Parallax effects | Enabled | Disabled |
| Nav layout | Logo + links + CTA button | Logo + hamburger |
| Photo gallery | Scattered editorial layout | Stacked single column |
| Service cards | 3 columns | Stacked |
| Stats grid | 3 columns | Stacked |
| Services grid | 3 columns | 1-2 columns |
| Testimonials | 2 columns | Stacked |
| Why cards | 3 columns | Stacked |
| Footer | 3 columns | Stacked |

---

## Project File Structure

```
├── public/
│   ├── images/                    # Static image assets
│   │   ├── couple-sangeet-dancing.jpg
│   │   ├── couple-sunset-embrace.jpg
│   │   ├── baraat-procession.jpg
│   │   ├── couple-mandap-ceremony.jpg
│   │   ├── sangeet-stage-performance.jpg
│   │   ├── destination-wedding-beach.jpg
│   │   ├── baraat-night-procession.jpg
│   │   ├── couple-interaction-stage.jpg
│   │   ├── luxury-reception-ballroom.jpg
│   │   ├── dance-floor-celebration.jpg
│   │   ├── family-engagement-moment.jpg
│   │   ├── crowd-energy-cheering.jpg
│   │   ├── destination-wedding-exotic.jpg
│   │   ├── couple-portrait-editorial.jpg
│   │   ├── wedding-detail-ring.jpg
│   │   └── logos/                 # Brand logos (white, transparent)
│   │       ├── oberoi.png
│   │       ├── ritz-carlton.png
│   │       ├── four-seasons.png
│   │       ├── wedding-sutra.png
│   │       ├── destination-weddings.png
│   │       ├── jw-marriott.png
│   │       └── taj-hotels.png
│   └── videos/                    # Video assets
│       ├── hero-wedding-reel.mp4
│       └── showreel-montage.mp4
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components (auto-generated)
│   │   │   └── dialog.tsx
│   │   ├── layout/
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Container.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── VideoModal.tsx
│   │   ├── shared/
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── Preloader.tsx
│   │   │   ├── ScrollToTop.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── TextLink.tsx
│   │   │   ├── FloatingLabel.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── ImageReveal.tsx
│   │   │   ├── MetallicLines.tsx
│   │   │   ├── GrainOverlay.tsx
│   │   │   ├── VideoBackground.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── TestimonialCard.tsx
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── WhyCard.tsx
│   │   │   └── GridCell.tsx
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── IntroStatementSection.tsx
│   │       ├── PhotoGallerySection.tsx
│   │       ├── SignatureExperiencesSection.tsx
│   │       ├── ExperienceStatsSection.tsx
│   │       ├── ShowreelSection.tsx
│   │       ├── ServicesGridSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── WhyLaksnarraSection.tsx
│   │       └── FooterCTASection.tsx
│   ├── hooks/
│   │   ├── useLenis.ts
│   │   ├── useScrollTrigger.ts
│   │   ├── useMediaQuery.ts
│   │   └── useCursorHover.ts
│   ├── context/
│   │   └── AppContext.tsx           # Global state provider (loading, cursor, menu, modal)
│   ├── types/
│   │   └── index.ts
│   ├── lib/
│   │   └── utils.ts                 # cn() utility (shadcn)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                    # Global styles, Tailwind directives, custom properties, fonts
├── index.html                       # Google Fonts link, meta tags, favicon
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── postcss.config.js
├── components.json                  # shadcn configuration
└── package.json
```

---

## Tailwind Configuration

### Custom Theme Extensions

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        'background-secondary': '#1a1a1a',
        'footer-bg': '#000000',
        gold: '#dec180',
        'gold-light': '#e8d49a',
        'border-gray': 'rgba(255,255,255,0.2)',
        'border-hover': 'rgba(255,255,255,0.4)',
        'muted-white': 'rgba(255,255,255,0.5)',
        'placeholder': '#999999',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'Arial', 'Helvetica', 'sans-serif'],
      },
      fontSize: {
        // Fluid typography using clamp - see index.css for implementation
      },
      screens: {
        sm: '600px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
        huge: '1600px',
      },
      zIndex: {
        preloader: '999',
        modal: '30',
        header: '20',
        overlays: '15',
        'content-overlays': '11',
        content: '10',
        background: '-1',
      },
      spacing: {
        // 8px base: 5, 8, 10, 16, 20, 24, 32, 40, 48, 64, 80, 100, 120, 160
      },
      borderRadius: {
        pill: '40px',
      },
      maxWidth: {
        container: '1280px',
        'container-wide': '1600px',
      },
      letterSpacing: {
        'label': '0.2em',
        'button': '0.1em',
      },
    },
  },
}
```

---

## CSS Architecture

### Global Styles (index.css)

- Tailwind directives (`@tailwind base`, `@tailwind components`, `@tailwind utilities`)
- CSS custom properties for colors, spacing, typography
- Google Fonts import (Playfair Display 400, Poppins 300)
- Global reset: `html { scroll-behavior: auto }` (Lenis handles smooth scroll)
- Body: background #0a0a0a, font-family Poppins Light, antialiased
- Selection: black background, white text
- Hide native scrollbar when Lenis is active
- Button base styles, input base styles
- Custom cursor hide on mobile: `@media (hover: none) { .custom-cursor { display: none } }`

### Fluid Typography (index.css)

Use CSS `clamp()` for fluid scaling between breakpoints:

```css
.text-display-1 { font-size: clamp(60px, 7.5vw, 108px); }
.text-display-2 { font-size: clamp(50px, 6.25vw, 90px); }
.text-display-3 { font-size: clamp(40px, 5vw, 72px); }
.text-h1 { font-size: clamp(36px, 3.472vw, 50px); }
.text-h2 { font-size: clamp(30px, 2.5vw, 36px); }
.text-h3 { font-size: clamp(24px, 1.736vw, 25px); }
.text-body { font-size: clamp(18px, 1.389vw, 20px); }
.text-lead { font-size: clamp(20px, 1.528vw, 22px); }
.text-small { font-size: clamp(16px, 0.972vw, 14px); }
.text-subtitle { font-size: clamp(12px, 0.764vw, 11px); }
```

---

## Performance Considerations

1. **Video**: Use `preload="metadata"`, provide poster images, lazy-load below-fold videos. Compress MP4 with H.264 codec.
2. **Images**: Use WebP format where possible. Provide `loading="lazy"` for below-fold images. Use responsive `srcset` for different sizes.
3. **Animations**: GSAP ScrollTrigger uses `scrub` and `toggleActions` efficiently. Parallax disabled on mobile. Use `will-change: transform` on animated elements.
4. **Smooth Scroll**: Lenis with touchpad optimization. RAF-synced with GSAP.
5. **Code Splitting**: Not critical for single-page, but lazy-load VideoModal and MobileMenu components.
6. **Fonts**: Use `font-display: swap` for Google Fonts. Preload critical fonts.
7. **Grain Overlay**: Tiny 50x50px repeating PNG, applied as fixed overlay with `pointer-events: none`.

---

## Accessibility

1. **Reduced Motion**: Wrap all GSAP animations in `prefers-reduced-motion` check. Disable parallax, smooth scroll, and entrance animations when reduced motion is preferred.
2. **Keyboard Navigation**: All interactive elements focusable. Focus states match hover states. Modal traps focus.
3. **Screen Readers**: Proper heading hierarchy (h1→h6). ARIA labels on icon-only buttons. Video backgrounds marked `aria-hidden="true"` with alternative text content.
4. **Color Contrast**: White text on #0a0a0a background provides 18:1 contrast ratio (exceeds WCAG AAA).
5. **Custom Cursor**: Does not interfere with native cursor functionality. System cursor hidden only visually.
