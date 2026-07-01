# Linkziy — LinkedIn Growth OS

A complete, production-ready React SaaS application generated from the approved Linkziy landing page. The design system (dark theme, purple/teal gradient brand, Geist + Instrument Serif typography, glass-morphism cards) is extracted directly from the landing page and applied consistently across every screen.

## Tech stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (CSS-first config, see `src/index.css`)
- **shadcn/ui**-style components built on **Radix UI** primitives
- **Framer Motion** for animation
- **React Router v7** for routing
- **Recharts** for analytics charts
- **Sonner** for toast notifications

## Getting started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
npm run lint       # run ESLint
```

## Project structure

```
src/
  components/
    ui/         shadcn-style primitives (button, card, dialog, table, ...)
    layout/     navbars, sidebar, dashboard shell, auth split-screen layout
    landing/    marketing landing-page sections (hero, engines, pricing, ...)
    shared/     cross-cutting bits (logo, ambient blobs, section heading)
  pages/
    marketing/  landing, pricing, about, contact, help, docs, 404
    auth/       login, register, forgot-password
    app/        dashboard, analytics, workspace (inbox), projects, team,
                profile, settings, billing, notifications, integrations
  context/      mock auth context (persists to localStorage, no backend)
  data/         mock data powering every dashboard screen
  lib/          utilities (cn, formatting, chart config)
  routes/       (reserved for future route-level code splitting)
```

## Notes

- **Auth uses real (mocked) password validation.** `src/context/auth-context.tsx` stores credentials in `localStorage` (`linkziy_credentials`) and validates the password on login — wrong password or unknown email throws a real error the login form surfaces as a toast. This is still frontend-only (no backend/hashing), so swap in real API calls before shipping to production.
- **Demo account:** `jordan@northpeak.com` / `password123` is seeded automatically on first load (shown as a hint under the password field on the login page) so the app is explorable without registering first.
- **Onboarding:** New sign-ups are routed to `/onboarding` (`src/pages/onboarding.tsx`), a 6-step wizard (connect LinkedIn → use case → company → plan → invite team → done) before landing on the dashboard. Users can skip it entirely via "Skip setup". Existing/demo logins go straight to `/app`.
- **Pricing ↔ Billing consistency:** `src/data/plans.ts` (plan cards) and `src/data/plan-comparison.ts` (the full feature-comparison table on `/pricing`) are the single source of truth. The dashboard's Billing page (`src/pages/app/billing.tsx`) reads from the same data and stays in sync with whichever plan the logged-in user is on — switching plans in Billing updates the auth user's plan everywhere (topbar badge included).
- **All dashboard data is static mock data** in `src/data/*.ts`, structured so it's easy to swap for real API responses later.
- **Google Fonts** (Geist, Instrument Serif) are loaded via `<link>` tags in `index.html`; fallback system fonts are already configured in `src/index.css` in case the fonts fail to load.
- The bundle is a single chunk (~340KB gzipped). For a real deployment, consider route-based code-splitting with `React.lazy` — the route tree in `src/App.tsx` is already structured to make this straightforward.
