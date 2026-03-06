# Allure Hostess — CLAUDE.md

## Project Overview

Single-page presentation website for **Allure Hostess**, a premium hostess agency in Bucharest. Warm editorial design with bilingual (RO/EN) support.

## Tech Stack

- **Next.js 16** (App Router, TypeScript, `src/` directory)
- **Tailwind CSS v4** — `@theme inline` block in `globals.css` (no `tailwind.config.ts`)
- **Framer Motion** — scroll-triggered reveals, parallax, hover effects
- **No CMS** — data lives in TypeScript files under `src/data/`

## Commands

- `npm run dev` — start dev server (Turbopack)
- `npm run build` — production build (use to verify no TS/build errors)
- `npm run lint` — ESLint

## Design Tokens

Defined in `src/app/globals.css` via `@theme inline`:

| Token | Value | Usage |
|-------|-------|-------|
| `cream` | `#FAF8F5` | Primary background |
| `cream-dark` | `#F5F0EA` | Alternating section background |
| `charcoal` | `#1A1A1A` | Primary text, dark sections |
| `gold` / `gold-light` | `#C4A86B` / `#D4BE8B` | Accents, borders, highlights |
| `--font-serif` | Cormorant Garamond | Headings, display text |
| `--font-sans` | Montserrat | Body text |

Custom utility classes: `.tracking-elegant` (0.15em), `.tracking-wide-elegant` (0.25em).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata, LanguageProvider
│   ├── page.tsx            # Assembles all sections (Navbar → Hero → About → Models → Events → Contact → Footer)
│   └── globals.css         # Tailwind v4 config + custom utilities
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky, transparent→frosted on scroll, mobile hamburger
│   │   └── Footer.tsx      # Dark footer with logo, links, socials
│   ├── sections/
│   │   ├── Hero.tsx        # Full-screen, parallax bg, staggered text animation
│   │   ├── About.tsx       # About text + 2×2 service cards
│   │   ├── ModelsGallery.tsx  # Responsive grid (2→3→4 cols)
│   │   ├── Events.tsx      # Featured event + grid
│   │   └── Contact.tsx     # Dark section — phone, email, social
│   └── ui/
│       ├── SectionReveal.tsx   # Reusable scroll-triggered fade-in wrapper
│       ├── LanguageToggle.tsx  # RO/EN pill with layoutId animation
│       ├── ModelCard.tsx       # Portrait card, hover overlay (visible on mobile)
│       └── EventCard.tsx       # Event card with formatted date overlay
├── context/
│   └── LanguageContext.tsx  # React context + useTranslation() hook
├── data/
│   ├── models.ts           # Model entries (bilingual specialties field)
│   └── events.ts           # Event entries (bilingual title + description)
├── i18n/
│   ├── ro.json             # Romanian UI strings
│   └── en.json             # English UI strings
└── lib/
    └── fonts.ts            # Google Fonts config (Cormorant Garamond + Montserrat, latin-ext)
```

## Architecture Decisions

- **All components are `"use client"`** — framer-motion and context hooks require client rendering. The root layout is a server component that wraps children in `<LanguageProvider>`.
- **i18n approach**: Static UI strings in `ro.json`/`en.json`, accessed via `useTranslation().t("dotted.key")`. Bilingual content fields (event titles, model specialties) live directly in their data files for co-located updates.
- **No `tailwind.config.ts`** — Tailwind v4 uses CSS-first configuration via `@theme inline` in `globals.css`.
- **Placeholder images** — All model/event images use CSS gradients as placeholders. Real images go in `public/images/models/` and `public/images/events/`.

## How to Add Content

### Add a model
Edit `src/data/models.ts` — add an entry to the `models` array:
```ts
{ id: "9", name: "Name", specialties: { ro: "...", en: "..." }, image: "/images/models/model-9.jpg" }
```

### Add an event
Edit `src/data/events.ts` — add an entry to the `events` array. First item renders as featured (full-width).

### Add/change translations
Edit `src/i18n/ro.json` and `src/i18n/en.json`. Keys must match between files. Access via `t("section.key")`.

## Conventions

- Use `font-serif` for headings/display, default sans for body
- Sections alternate between `bg-cream` and `bg-cream-dark`
- Gold accents (`border-gold`, `text-gold`) for decorative elements — use sparingly
- Wrap section content in `<SectionReveal>` for consistent scroll animations
- All sections use `py-24` vertical padding and `mx-auto max-w-7xl px-6` container
- SVG icons are inline (no icon library dependency)

## Build Progress

### Completed
- [x] Project scaffold (Next.js + Tailwind + Framer Motion)
- [x] Design system (colors, fonts, custom utilities in globals.css)
- [x] i18n system (LanguageContext, ro.json, en.json, useTranslation hook)
- [x] Root layout with fonts and LanguageProvider
- [x] Navbar (sticky, scroll transition, mobile hamburger with AnimatePresence)
- [x] Language toggle (RO/EN pill with layoutId animation)
- [x] SectionReveal (reusable scroll-triggered fade-in)
- [x] Hero (full-screen, parallax, staggered fade-in, bounce scroll indicator)
- [x] About & Services (two-column layout + 2×2 service card grid)
- [x] Models data + ModelCard + ModelsGallery (responsive grid, hover overlay)
- [x] Events data + EventCard + Events section (featured + grid layout)
- [x] Contact section (dark bg, phone/email/social columns)
- [x] Footer (dark, three-column, copyright)
- [x] Page assembly (all sections composed in page.tsx)
- [x] Build passes with zero errors

### Not Yet Done
- [ ] Replace placeholder gradients with real images (drop into `public/images/`)
- [ ] Real contact info (phone, email, social links)
- [ ] SEO: Open Graph meta tags, structured data
- [ ] Favicon / brand icon
- [ ] Performance: analyze bundle, consider dynamic imports for below-fold sections
- [ ] Accessibility audit (focus states, ARIA labels, contrast ratios)
- [ ] Form-based contact section (optional enhancement)
- [ ] Cookie consent / GDPR compliance
