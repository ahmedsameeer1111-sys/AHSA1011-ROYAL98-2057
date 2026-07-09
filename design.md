# Design System — AI Tools for Teachers

## Concept
Arabic (RTL) single-page tool for teachers: pick a subject → see curated AI tools + edu platforms with copyable prompts. Ported from an existing HTML prototype, rebuilt in the app's React/Tailwind stack, upgraded visually to feel more premium and "eye-catching" per user request.

## Language & Direction
- Arabic throughout, `dir="rtl"`, `lang="ar"`.
- Font: "Tajawal" (Google Fonts) — clean, modern Arabic webfont with good weight range. Loaded via `<link>` in index.html.

## Colors
- Primary (deep navy blue): `#1e3a5f`
- Primary light: `#2d5a87`
- Accent (electric blue): `#3b82f6`
- Background: soft off-white `#f8fafc` with a subtle radial gradient mesh in navy/blue at low opacity behind the header.
- Card surface: white `#ffffff`, subtle border `#e2e8f0`.
- Semantic tags: free `#059669`/`#d1fae5`, paid `#dc2626`/`#fee2e2`, freemium `#d97706`/`#fef3c7`.
- Subject accent colors: kept per-subject (amber, blue, green, red, purple, pink, teal, cyan, orange, lime, indigo, violet, stone) used as icon backgrounds/rings.

## Typography
- Display headings: Tajawal ExtraBold/Bold, larger sizes, tight tracking.
- Body: Tajawal Regular/Medium, generous line-height (1.7).

## Layout
- Centered content column, max-width ~640-720px, generous padding.
- Header: gradient navy hero with subtle glow/blur orbs, badge pill.
- Step indicator (1. اختر المادة → 2. شوف الأدوات) as pill tabs.
- Subject grid: 2-column responsive cards with icon, name (ar/en), colored top accent bar, hover lift + glow shadow, selected state ring.
- Results view: back button, subject badge header, two categorized sections (AI tools / Edu platforms) each rendered as compact cards with a prompt box (copy button) and price tag.

## Motion
- Framer Motion (motion/react) for: staggered fade/slide-in of subject cards on load, smooth crossfade between step 1 and step 2, button tap scale, toast slide-up, copy button success pulse.

## Components
- `SubjectCard` — icon, name, hover/selected states.
- `FilterChips` — الكل / مجانية / Freemium.
- `ToolCard` — name+link, price tag, description, prompt box with copy-to-clipboard.
- `Toast` — bottom-center confirmation on copy.
- `StepIndicator`.

## Anti-patterns avoided
- No purple-gradient-on-white clichés (navy/blue theme instead).
- No plain rounded-corner generic cards — cards have colored accent bars, icon badges, and layered shadows.
