# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server
npm run build     # tsc + vite build → dist/
npm run lint      # ESLint (strict: 0 warnings allowed)
npm run preview   # Preview production build locally
```

No test framework is configured.

## Architecture

**Ali Baba Kebapçısı** — Turkish restaurant website with a public-facing site and an admin dashboard, built with React 18 + TypeScript + Vite, styled with Tailwind CSS, and backed by Firebase (Firestore + Auth + Hosting).

### Routing (App.tsx)

Two route trees:
- **Public routes** — HomePage, MenuPage, StoryPage, GalleryPage, ContactPage, ReservationsPage
- **Admin routes** — all under `/admin`, guarded by `ProtectedRoute`; AdminLoginPage, AdminDashboard, ReservationsAdminPage, ReservationArchivePage, MenuAdminPage

### State Management

Two React Contexts (both must wrap the app):
- `LanguageContext` (`src/contexts/LanguageContext.tsx`) — EN/TR i18n via `useLanguage()` hook; `t('nav.home')` style keys; ~200+ keys
- `AuthContext` (`src/contexts/AuthContext.tsx`) — admin auth state; persists to `localStorage` as `admin_authenticated`

### Services & Data Layer

- `src/services/reservationService.ts` — Firestore CRUD + real-time listeners for reservations
- `src/services/menuService.ts` — Firestore CRUD for menu items
- `src/services/analytics.ts` — GA4 event tracking wrapper

Custom hooks in `src/hooks/` subscribe to Firestore in real time: `useMenuItems`, `useReservations`, `useBookedSlots`, `useGoogleReviews`.

**Firestore collections:** `reservations` (status: `pending | approved | rejected`) and `menu`.

### Environment Variables

All Vite-style (`VITE_*`). Configured with fallbacks in `src/config/env.ts`:

| Variable | Purpose |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` / `VITE_EMAILJS_TEMPLATE_ID` | EmailJS reservation emails |
| `VITE_GOOGLE_MAPS_API_KEY` / `VITE_GOOGLE_PLACE_ID` | Maps embed + Google Reviews |
| `VITE_GA4_MEASUREMENT_ID` | Google Analytics 4 |
| `VITE_WHATSAPP_NUMBER` | WhatsApp CTA (default: 902122506061) |

Firebase config lives in `src/lib/firebase.ts`.

### Styling

Tailwind with a custom palette defined in `tailwind.config.js`:
- `charcoal` (#1D1C1C) — dark backgrounds
- `terracotta` (#E2293F) — primary/action red
- `cream` (#F8F8F8) — light text
- `brand-green` (#41C485) — success/online indicator
- `brand-gold` (#F3B404) — ratings/accents

Font: Poppins (preloaded in `index.html`). Animations use both Tailwind custom keyframes and Framer Motion.

### Security

`src/utils/security.ts` handles:
- Input sanitization (`sanitizeText`, `sanitizePhone`, `sanitizeName`)
- Rate limiting via localStorage/sessionStorage: reservations capped at 3 per 10 min; admin login locked for 15 min after 5 failed attempts

Firestore access is governed by `firestore.rules`. The `index.html` has a strict Content Security Policy — update it if adding new external domains.

### TypeScript

Strict mode is on (`noUnusedLocals`, `noUnusedParameters`). ESLint is configured with `--max-warnings 0`, so the build will fail on any lint warning.
