# Sakura no Ma — Japanese Restaurant Frontend

A Next.js 16 / React 19 / TypeScript / Tailwind CSS frontend assignment. All menu and reservation data are mock data; reservations and favourites are client-side demo interactions only.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production check, run `npm run build` and then `npm start`.

## Included routes

- `/` — Home
- `/menu` — searchable, filterable and sortable menu
- `/menu/[id]` — dynamic dish detail page
- `/about` — restaurant story
- `/reservation` — validated reservation form and confirmation
- `/favourites` — saved dishes

## Visual direction

The redesign uses a sakura palette (blush, ivory, rose and plum), Japanese food photography, responsive cards, hover zoom, staggered hero entrance, and a visible falling-petal overlay. The decorative overlay has `pointer-events: none` and respects reduced-motion preferences.

## Image notes

Food and restaurant photographs are loaded from their original remote image hosts. The host allowlist is configured in `next.config.ts` for `next/image`. Internet access is required for these photos to load. Photo sources include The Infatuation, a CloudFront-hosted ramen image, Fontrip, GURUNAVI, Shopify-hosted matcha photography, and PR Times' Tempura Asakusa SAKURA press image. Please retain the image source pages/credits if you redistribute the project publicly and verify each provider's current reuse terms.

## Assignment notes

This is frontend-only and uses mock data. There is no backend, database, or real booking service. The project retains the required App Router pages, dynamic route, shared layout, not-found and loading pages, typed data, reusable components, client-side interactions, and `next/image` usage.
