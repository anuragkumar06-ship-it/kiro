# Sukoon — eldercare website

A premium, multi-page marketing website for Sukoon, a remote care coordination service that places trained Care Managers in the cities where urban Indian professionals' parents live.

## Stack

- **Next.js 14** (App Router, static prerender)
- **TypeScript**, strict
- **Tailwind CSS** with a brand design system in `tailwind.config.ts`
- **Framer Motion** for entrance and micro-interactions
- **Lucide** (1.x) for icons; brand icons inlined as SVG components
- Fonts: **Fraunces** (display), **Inter** (body), **Tiro Devanagari Hindi** (Hindi accents)

## Brand

| Token | Value |
|---|---|
| Primary (teal) | `#0E5C4E` |
| Accent (saffron) | `#D58F1E` |
| Cream / paper | `#FAF6EE` |
| Ink (text) | `#1A1815` |

Logo lives at `components/brand/logo.tsx` and `public/favicon.svg`.

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero, problem, how it works, services, NRI band, pricing, testimonials, cities, FAQ, CTA |
| `/about` | Story, values, timeline, team |
| `/services` | All eight care pillars in detail |
| `/how-it-works` | 5-step onboarding + crisis playbook preview |
| `/pricing` | Three tiers, billing toggle, full comparison table, pricing FAQ |
| `/nri` | Diaspora-focused: time zones, USD pricing, Year-in-Review booklet |
| `/corporates` | B2B pricing tiers + enterprise enquiry form |
| `/care-managers` | Meet-the-CMs, career ladder, application form |
| `/cities` | Filterable city grid, India map, waitlist form |
| `/resources` | Article index + sample article (`/resources/the-call-no-one-wants`) |
| `/faq` | Searchable, categorised FAQ |
| `/contact` | Validated contact form, multi-channel support |
| `/get-started` | 4-step onboarding wizard with state, query-param prefill |
| `/crisis-playbook` | Public crisis response playbook |
| `/privacy`, `/terms` | Legal |

## Forms

All forms validate client-side and show success states. Wire up to a backend (e.g. `/api/contact`, `/api/get-started`) before going live.

## Dev

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```
