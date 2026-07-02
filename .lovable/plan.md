# Animated Hajj/Umrah Travel Website — darelmecca.com style

Replacing the dark-navy/electric-blue spec with the visual language from darelmecca.com. Same 6 pages and feature list, restyled around a Hajj/Umrah travel agency.

## Visual system (from reference)
- **Palette**: warm cream `#F5EFE6` background, deep gold `#B7894A` accent, ink near-black `#0E0E10`, soft taupe muted.
- **Type**: serif display ("Cormorant Garamond" or "Playfair Display") for headings; "Inter" for body. Loaded via `<link>` in `__root.tsx`, exposed in `@theme`.
- **Tone**: light theme (not dark), photographic Kaaba/Madinah hero with cream overlay, gold pill CTA buttons, elegant serif H1s, generous whitespace, rounded organic image masks (blob shapes) like the About section in the reference.
- **Arabic accent line** (لَبَّيْكَ اللَّهُمَّ لَبَّيْك) as small overline above hero heading.

## Stack adaptation
- Project uses **TanStack Router** (not React Router DOM) — file-based routes in `src/routes/`, TanStack `<Link>`.
- Tailwind v4 — tokens in `src/styles.css` under `@theme` (cream, gold, ink, gold-glow, gradient-gold).
- Install: `framer-motion`. Lucide already available. No backend.

## Routes (`src/routes/`)
- `index.tsx` — Home
- `about.tsx`, `packages.tsx`, `testimonials.tsx`, `gallery.tsx`, `contact.tsx`
- `__root.tsx` — Inter + serif font links, per-page meta, Navbar + Footer + `AnimatePresence` page transitions keyed on pathname

## Shared components
- `Navbar` — sticky cream bar, logo left (small "Dar El Mecca"-style mark using text + crescent icon), nav links right, gold pill "Contact Us" button, blur + shadow on scroll, mobile hamburger sheet
- `Footer` — cream-dark footer with brand, quick links, contact, socials
- `PageHeader` — photographic banner with cream gradient overlay, Arabic overline, serif title, breadcrumb
- `Hero` — full-screen Kaaba photo bg with cream wash + subtle floating gold geometric shapes (CSS keyframes), serif gradient-gold heading, two CTAs, bounce scroll arrow
- `SectionReveal` — Framer Motion `whileInView` fade-up wrapper
- `StatCounter` — count-up on inView
- `ServiceCard`, `PackageCard` (Platinum / Gold / Silver tiers w/ checkmarks, middle = "Most Popular" gold border + glow), `TeamCard`, `TestimonialCard`, `GalleryItem`
- `TestimonialSlider` — Framer Motion auto-advancing carousel
- `Lightbox` — full-screen image viewer
- `CTABanner` — full-width gold-gradient with subtle wave SVG animation
- `BlobImage` — image inside organic blob clip-path mask (matches reference About section)

## Mock data (`src/data/`)
- `services.ts` — Visa Assistance, Premium Accommodation, Guided Ziyarat
- `packages.ts` — Platinum / Gold / Silver tiers with price, duration, features
- `testimonials.ts` — 6 pilgrim testimonials
- `gallery.ts` — 8 Unsplash images of Mecca / Madinah / pilgrims across 3 categories (Makkah, Madinah, Pilgrims)
- `team.ts` — 4 team members
- `stats.ts` — 500+ Pilgrims, 1000+ Journeys, 10+ Years, 50+ Team
- `contact.ts` — phone, email, address

## Page composition
**Home** — Hero → Services preview (3 cards, hover lift + gold glow) → Featured Packages (3, middle Popular, stagger) → Testimonial slider → CTA banner ("Begin Your Sacred Journey").

**About** — PageHeader → Story (serif heading + blob-masked image, scroll fade) → Stats (4 counters) → Mission & Vision (2 glass-cream cards) → Team grid (4, hover reveals socials).

**Packages** — PageHeader → 3 tier cards with checkmark feature lists, middle highlighted with gold border + "Most Popular" badge, stagger reveal.

**Testimonials** — PageHeader → CSS-columns masonry of 6 cards, stagger fade-in.

**Gallery** — PageHeader → filter buttons (All / Makkah / Madinah / Pilgrims) with Framer `layout` animation → masonry grid of 8 → click opens Lightbox.

**Contact** — PageHeader → 2-col (info + socials left, form right with local submit + loading + success — no backend) → Maps iframe placeholder.

## Animations
- Page transitions via `AnimatePresence mode="wait"` in `__root.tsx`
- All sections wrapped in `SectionReveal` for scroll fade-up
- Hover lift + gold glow on cards
- `scroll-behavior: smooth` on html
- Bouncing scroll arrow, animated wave on CTA banner

## Files
- Add: 6 route files, ~13 components, 7 data files
- Modify: `src/routes/__root.tsx`, `src/styles.css`, `src/routes/index.tsx`
- Install: `framer-motion`

Approve and I'll build it.