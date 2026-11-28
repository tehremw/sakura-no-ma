# Sakura no Ma — Japanese Restaurant Frontend

**CS4032 Web Programming · Assignment 3 (Next.js Frontend) · BS Cyber Security, Semester 4, Fall 2026**

| | |
|---|---|
| **Group** | G29 |
| **Topic** | #9 — Restaurant menu and table reservation |
| **Group leader** | AbdulRahim |

## Group members

| # | Name | Roll number |
|---|------|-------------|
| 1 | AbdulRahim (leader) | 24I-2065 |
| 2 | Tehrem Wasim | 24I-2102 |
| 3 | Ramla Shamsher | 24I-2039 |

## About the app

Sakura no Ma is a frontend for a Japanese restaurant. Visitors can browse an 18-dish menu (search, filter by category, sort), open a detail page for any dish, save dishes to a favourites list, and reserve a table through a validated form that shows a booking confirmation. There is no backend: all data is mock data in the project, and reservations and favourites are client-side state only.

**Tech stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4

## How to run

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.
For a production check: `npm run build` and then `npm start`.

> An internet connection is needed: fonts load from Google Fonts (`next/font/google`) and the food photographs load from remote hosts (see *Image notes*).

## Routes

| Route | File | What it shows |
|-------|------|---------------|
| `/` | `app/page.tsx` | Home: hero, popular dishes, philosophy quote, category index, reserve call-to-action |
| `/menu` | `app/menu/page.tsx` | Full menu with search, category filter and sorting. Accepts `?category=Ramen` to pre-select a category |
| `/menu/[id]` | `app/menu/[id]/page.tsx` | **Dynamic route.** Detail page for one dish (ingredients, price, dietary info, favourite button, related dishes). Unknown ids call `notFound()` |
| `/reservation` | `app/reservation/page.tsx` | Reservation form with validation, then a booking confirmation card |
| `/favourites` | `app/favourites/page.tsx` | Dishes the visitor has saved, with an empty state |
| `/about` | `app/about/page.tsx` | Restaurant story, values and opening hours |
| *any other URL* | `app/not-found.tsx` | Custom 404 page |

Other special files: `app/layout.tsx` (shared navbar, footer and favourites provider) and `app/menu/loading.tsx` (loading skeleton for the menu).

## Project structure

```
app/            Routes, layout, loading and not-found
components/     24 reusable, typed components
context/        FavouritesContext (shared favourites state)
data/           Mock menu data (18 dishes) and reservation options
lib/            Validation and formatting helpers
types/          Shared TypeScript types
public/         Static assets
```

## Server and Client Components

Pages that only display data are Server Components. These files use `"use client"` because they need state, event handlers or browser-only hooks:

| Client Component | Why it needs to be a Client Component |
|------------------|---------------------------------------|
| `Navbar` | Uses `useState` (mobile menu open/closed) and `usePathname` (active link) |
| `MenuBrowser` | Keeps search text, category and sort order in `useState` |
| `ReservationForm` | Controlled inputs, error messages and booking state in `useState`; `onChange` / `onSubmit` handlers |
| `FavouritesProvider` | Holds the favourites list in `useState` and shares it through React Context |
| `FavouriteButton` | `onClick` toggles a dish in the favourites context |
| `FavouritesBadge` | Reads the live favourites count from context (a small island so the rest of the navbar content stays simple) |
| `FavouritesList` | Reads the favourites from context to decide which dishes to show |

## Contribution table

| Member | Pages | Components | Other files |
|--------|-------|------------|-------------|
| **1 — AbdulRahim** (layout & homepage) | `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/not-found.tsx` | `Navbar`, `Footer`, `Hero`, `SakuraPetals`, `ButtonLink`, `SectionHeading` | `app/globals.css` (sakura theme, animations), `app/favicon.ico`, project config |
| **2 — Tehrem Wasim** (menu & dish details) | `app/menu/page.tsx`, `app/menu/[id]/page.tsx`, `app/menu/loading.tsx` | `MenuBrowser`, `SearchBar`, `CategoryFilter`, `SortSelect`, `DishCard`, `DishImage`, `DishCardSkeleton`, `CategoryCard` | `data/menu.ts`, `types/menu.ts`, `next.config.ts` (image hosts) |
| **3 — Ramla Shamsher** (reservations & favourites) | `app/reservation/page.tsx`, `app/favourites/page.tsx` | `ReservationForm`, `ReservationSummary`, `FormField`, `FavouritesList`, `FavouriteButton`, `FavouritesBadge` | `context/FavouritesContext.tsx`, `data/reservation.ts`, `types/reservation.ts`, `lib/validateReservation.ts`, `lib/format.ts` |

**Shared across members:** `ButtonLink` and `SectionHeading` are used on every page; `DishCard` (Member 2) is reused on Home, Menu, Dish detail and Favourites with different props; `FavouriteButton` (Member 3) is used inside `DishCard`; `FavouritesBadge` (Member 3) is used inside `Navbar`; `FavouritesProvider` (Member 3) wraps the layout (Member 1).

## Links

- **GitHub repository:** TODO: paste repo link here (public, or shared with the instructor)
- **Video demo:** TODO: paste Google Drive / YouTube (Unlisted) link here if the video is not uploaded to the portal
- **Vercel deployment (bonus):** The app is being deployed on Vercel. Live link: TODO: paste the Vercel link here once the deployment is finished

## Deployment (Vercel)

The project is deployed from the GitHub repository using Vercel's standard Next.js setup:

1. Import the GitHub repository in Vercel (**Add New → Project**).
2. Keep the detected settings: framework **Next.js**, build command `npm run build`, install command `npm install`.
3. No environment variables are needed, because the app uses mock data only.
4. Click **Deploy**. Every push to `main` redeploys the site automatically.

The deployed version is built from the same code as this repository.

## AI tools used

- **Claude (Anthropic)** was used to help generate and refine code, debug, and write documentation. Every member reviewed the code in their own area and can explain it.

## Visual direction

A sakura palette (blush, ivory, rose and plum) with Fraunces and Plus Jakarta Sans typography, responsive cards, hover zoom, a staggered hero entrance and a falling-petal overlay. The petal overlay has `pointer-events: none` and is hidden for visitors who prefer reduced motion.

## Image notes

Food and restaurant photographs are loaded from their original remote hosts; the allowed hosts are listed in `next.config.ts` for `next/image`. Photo sources include The Infatuation, a CloudFront-hosted ramen image, Fontrip, GURUNAVI, Shopify-hosted matcha photography, PR Times (Tempura Asakusa SAKURA press image) and Pexels. Please keep the source credits if you redistribute the project and check each provider's reuse terms.

## Assignment notes

This is frontend-only. There is no backend, database or real booking service. The project includes 6 routes plus a 404 page, a dynamic route with `notFound()`, a shared layout, a `loading.tsx`, per-page metadata, 18 typed mock records, reusable typed components, controlled-form validation, and `next/image` for all images.
