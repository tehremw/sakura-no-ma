# Sakura no Ma — Full-Stack Restaurant Menu & Table Reservation

**CS4032 Web Programming — Semester Project (Fall 2026, BS Cyber Security, Semester 4)**

| | |
|---|---|
| **Group** | G29 |
| **Topic** | #9 — Restaurant menu and table reservation |
| **Members** | AbdulRahim — 24I-2065 (group leader) · Tehrem Wasim — 24I-2102 · Ramla Shamsher — 24I-2039 |
| **Stack** | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Prisma 7 · PostgreSQL · Auth.js v5 · Zod |

## Links

| | |
|---|---|
| Video demo | **TODO: paste Google Drive link (Anyone with the link → Viewer; test in incognito)** |
| Live deployment | **https://sakura-no-ma.vercel.app/** |
| Repository | **https://github.com/tehremw/sakura-no-ma** |

## Roles

| Role | Can do |
|---|---|
| **Visitor** (logged out) | Browse the menu and dish pages, register, log in |
| **USER** | Everything above + reserve tables, view / reschedule / cancel **own** reservations, save favourite dishes, use the menu assistant |
| **STAFF** *(bonus third role)* | `/staff`: see one day's bookings and change their status. Cannot edit the menu, tables or users |
| **ADMIN** | `/admin`: dashboard stats, menu CRUD, all reservations + status, tables CRUD, users + roles |

## Test logins (created by the seed)

| Role | Email | Password |
|---|---|---|
| ADMIN | `admin@test.com` | `Admin@123` |
| USER | `user@test.com` | `User@123` |
| STAFF | `staff@test.com` | `Staff@123` |

## Setup

Requirements: Node.js 20.9+ and a PostgreSQL database (local install, Docker, or a free Neon / Supabase database).

```bash
npm install                    # also runs `prisma generate` (postinstall)
cp .env.example .env           # Windows PowerShell: Copy-Item .env.example .env
#   then edit .env: DATABASE_URL and AUTH_SECRET (generate with: npx auth secret)
npx prisma migrate dev         # creates the tables from prisma/migrations
npx prisma db seed             # admin, user, staff, 18 dishes, tables, sample bookings (42 records)
npm run dev                    # http://localhost:3000
```

Quick PostgreSQL with Docker (optional):
`docker run --name sakura-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=sakura -p 5432:5432 -d postgres:16`
then use `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sakura?schema=public"`.

Other commands: `npm run build` · `npm run lint` · `npm run typecheck` · `npx prisma studio` · `npx prisma migrate reset` (wipes + re-applies + re-seeds).

Automated checks against a running app (`npm run build && npm start`, then in another terminal):
`node scripts/verify.mjs` (API, authorisation, redirects, double-booking: 70+ checks) and
`python scripts/ui-check.py` (browser flows, needs `pip install playwright && playwright install chromium`).

## Database note

The project PDF mentions both MongoDB and PostgreSQL. We chose **PostgreSQL** because the PDF also requires committed migrations and `npx prisma migrate dev`, and Prisma Migrate only works with SQL databases (MongoDB uses `prisma db push`, which creates no migration history). PostgreSQL also gives us real foreign keys and unique constraints, which we use to prevent double-booking.

**Pooled vs direct connection.** Hosted databases (Neon `-pooler` host, Supabase port 6543) hand out *pooled* connection strings that are fine for the running app but not for migrations. So `.env` has two variables: `DATABASE_URL` (the app uses it, pooled is fine) and `DIRECT_URL` (migrations use it when set; leave empty locally). `prisma.config.ts` uses `DIRECT_URL` for the CLI when it is set, and `DATABASE_URL` otherwise.

## Architecture in one picture

```
Browser ──► proxy.ts (first check: cookie → redirect / 403)
        ──► Server Component / Route Handler / Server Action
              1. auth() → session   2. role re-read from the DB (lib/authz.ts)
              3. Zod validation     4. ownership check (lib/services/*)
              5. Prisma (select only safe fields) ──► PostgreSQL
```

Key folders: `app/api/*` (Route Handlers) · `app/actions/*` (Server Actions) · `lib/services/*` (business rules shared by both) · `lib/validation.ts`, `lib/validateReservation.ts` (Zod) · `auth.ts`, `auth.config.ts`, `proxy.ts` · `prisma/` (schema, migrations, seed) · `docs/` (ERD, Postman).

Double-booking protection: the `Reservation` table has `UNIQUE (tableId, date, timeSlot, holdsSlot)`. `holdsSlot` is `true` for live bookings and `NULL` once cancelled/completed, so a cancellation frees the slot but two live bookings can never share a table and slot, even with simultaneous requests. A booking is only assigned to a table whose capacity fits the party.

## Pages and routes

| Route | Access |
|---|---|
| `/`, `/menu`, `/menu/[id]`, `/about` | Public |
| `/login`, `/register` | Public (logged-in users are redirected to their dashboard) |
| `/reservation`, `/favourites` | **Login required** (→ `/login?callbackUrl=…`) |
| `/dashboard`, `/dashboard/reservations/[id]` | **Login required**; only the owner can open a reservation (others get the not-found page) |
| `/staff` | **STAFF or ADMIN** |
| `/admin`, `/admin/menu`, `/admin/menu/new`, `/admin/menu/[id]`, `/admin/reservations`, `/admin/tables`, `/admin/users` | **ADMIN only** (others get a 403 page) |
| `/forbidden` | The 403 page |

## API reference

Every error body is `{ "error": "message" }`; `400` responses add `"fields": { "field": "message" }`. A Postman collection is in `docs/Sakura_no_Ma.postman_collection.json` (import it, run the login requests first).
Status codes: `200/201` success · `400` invalid input · `401` not logged in · `403` logged in but not allowed (incl. someone else's record) · `404` not found · `409` conflict (duplicate email/slug, table slot taken) · `500` generic server error (details only in the server log).

| Method | Path | Auth | Role | Request body / query | Response |
|---|---|---|---|---|---|
| POST | `/api/register` | none | – | `{name, email, password, confirmPassword}` | `201 {id,name,email,role,createdAt}` · `400` · `409` |
| GET/POST | `/api/auth/*` | none | – | Auth.js (csrf, credentials callback, session, signout) | Auth.js |
| GET | `/api/me` | login | any | – | `200 {id,name,email,role}` |
| GET | `/api/menu` | none | – | `?q=&category=&sort=default\|price-asc\|price-desc\|name&page=&limit=` | `200 {items[],total,page,limit,pages}` |
| POST | `/api/menu` | login | ADMIN | `{name,japaneseName,category,description,price,image,ingredients[],isVegetarian,isPopular,slug?}` | `201 item` · `400` · `409` |
| GET | `/api/menu/[id]` | none | – | `[id]` = id or slug | `200 item` · `404` |
| PUT | `/api/menu/[id]` | login | ADMIN | all fields (as POST) | `200 item` |
| PATCH | `/api/menu/[id]` | login | ADMIN | any subset of fields | `200 item` |
| DELETE | `/api/menu/[id]` | login | ADMIN | – | `200 {message,id}` |
| GET | `/api/reservations` | login | any | `?status=&date=YYYY-MM-DD&page=&limit=` (USER: own only; ADMIN/STAFF: all) | `200 {items[],total,page,limit,pages}` |
| POST | `/api/reservations` | login | any | `{name,phone,email,date,time,guests,specialRequests}` | `201 reservation` · `400` · `409` no table free |
| GET | `/api/reservations/[id]` | login | owner, ADMIN, STAFF | – | `200` · `403` others' record · `404` |
| PATCH | `/api/reservations/[id]` | login | owner / ADMIN / STAFF | `{status}` (owner: only `CANCELLED`; ADMIN/STAFF: any) **or** full details to reschedule (owner/ADMIN) | `200 reservation` · `403` · `409` |
| DELETE | `/api/reservations/[id]` | login | owner, ADMIN | – | `200 {message,id}` · `403` |
| GET | `/api/favourites` | login | any | – | `200 {favourites: [slug…]}` |
| POST | `/api/favourites` | login | any | `{dish: slug-or-id}` | `201` · `404` |
| DELETE | `/api/favourites/[id]` | login | any | `[id]` = slug or id | `200` |
| GET | `/api/tables` | login | ADMIN, STAFF | – | `200 {items[]}` |
| POST | `/api/tables` | login | ADMIN | `{label,capacity,isActive}` | `201` · `409` |
| PATCH/DELETE | `/api/tables/[id]` | login | ADMIN | partial fields / – | `200` · `409` table has bookings |
| GET | `/api/users` | login | ADMIN | – | `200 {items[]}` (never includes hashes) |
| PATCH | `/api/users/[id]` | login | ADMIN | `{role}` | `200 user` · `409` own role |
| POST | `/api/assistant` | login | any | `{question}` | `200 {answer,dishes[],mode: "ai"\|"fallback"}` |
| POST | `/api/upload` | login | ADMIN | – | `200` Cloudinary signature · `503` when not configured |

## Bonus features

| Bonus | Status |
|---|---|
| Third role (STAFF) with own pages and permissions | Built: `/staff` + API permissions |
| AI feature (Vercel AI SDK) | Built: menu assistant on `/dashboard`, grounded in database data. Set `GOOGLE_GENERATIVE_AI_API_KEY` (or `OPENAI_API_KEY`); without a key it falls back to a database search |
| OAuth login | Built: GitHub and Google buttons appear when `AUTH_GITHUB_ID/SECRET` or `AUTH_GOOGLE_ID/SECRET` are set. **Not tested with real keys.** |
| Image upload | Built: signed Cloudinary upload in the admin dish form; hidden unless `CLOUDINARY_*` is set. **Not tested with real keys.** |
| Vercel deployment | Deployed: https://sakura-no-ma.vercel.app/ (hosted PostgreSQL) |

### Deploying to Vercel with Neon or Supabase

1. Create a free **Neon** (or Supabase) project. Copy the *pooled* connection string and the *direct* one.
2. Run the schema once from your machine: put the **direct** URL in `.env` as `DIRECT_URL` (and the pooled URL as `DATABASE_URL`), then `npx prisma migrate deploy` and `npx prisma db seed`.
3. Push the repo to GitHub and import it in Vercel (framework: Next.js, nothing else to change; the build script already runs `prisma generate`).
4. In Vercel → Settings → Environment Variables add: `DATABASE_URL` (pooled), `AUTH_SECRET` (new random value), and optionally the OAuth / AI / Cloudinary keys. For OAuth set the callback URL to `https://<your-app>.vercel.app/api/auth/callback/github` (or `/google`).
5. Deploy, open the URL, log in with the test accounts, and paste the link in the **Links** table above. Change the seeded account passwords before sharing the URL publicly.

## Security summary

Passwords: bcrypt cost 12 (never stored or returned in plain text) · sessions: signed JWT in an HttpOnly cookie · every Route Handler / Server Action / protected page re-checks session + role (role re-read from the DB) · ownership checks on reservations · Zod validation on the server · same-origin-only `callbackUrl` · login lockout after 5 wrong passwords (15 minutes) · Prisma `select` everywhere, so hashes never leave the server · generic 500 messages, stack traces only in server logs · secrets only in `.env` (git-ignored; `.env.example` is committed).

## Contribution table

| Member | Roll no. | What they built |
|---|---|---|
| AbdulRahim (group leader) | 24I-2065 | **Foundations and security.** Project setup, configs, shared helpers and the original Assignment 3 files.<br>**Authentication:** register, login, logout, bcrypt password hashing, login lockout, Auth.js setup (`auth.ts`, `auth.config.ts`, `lib/services/users.ts`, login and register pages and forms).<br>**Authorisation:** role helpers (`lib/authz.ts`) and `proxy.ts` with `lib/safeRedirect.ts`.<br>**API:** `/api/register`, `/api/me`, `/api/users`, `/api/tables`, `/api/upload`, plus the shared error format (`lib/api.ts`).<br>**Admin pages:** users (role management) and tables.<br>**Validation and secrets:** `lib/validation.ts`, `.env.example`, `.gitignore`.<br>**Bonuses:** OAuth login (GitHub and Google), signed image-upload endpoint, Vercel deployment.<br>**Docs and testing:** Postman collection and the test scripts in `scripts/`. |
| Tehrem Wasim | 24I-2102 | **Database and menu.** Prisma schema, migrations, seed script, shared Prisma client (`lib/prisma.ts`) and the ERD (`docs/erd.png`).<br>**Menu API:** full CRUD with search, filter, sort and pagination (`app/api/menu/**`, `lib/services/menu.ts`).<br>**Favourites:** API, Server Actions and the favourites context.<br>**Admin menu:** create, edit and delete dishes (`app/actions/admin.ts`, `app/admin/menu/**`).<br>**Public pages connected to the database:** home, menu, dish detail and favourites.<br>**Bonus:** the image field in the admin dish form. |
| Ramla Shamsher | 24I-2039 | **Reservations.** API (`app/api/reservations/**`), service layer (`lib/services/reservations.ts`), Server Actions (`app/actions/reservations.ts`) and the reservation validation schema (`lib/validateReservation.ts`).<br>**Double-booking protection** and ownership checks on reservations.<br>**Dashboards:** user dashboard, admin overview and admin reservations page.<br>**Staff area:** the `/staff` page (third role bonus).<br>**Loading and error pages:** `loading.tsx`, `error.tsx`, `ErrorPanel` and `PageLoading` components.<br>**Bonus:** AI menu assistant (`lib/services/assistant.ts`, `app/api/assistant/**`, `components/MenuAssistant.tsx`). |

## AI tools used
Claude used to refine code and fix errors. 

Note: the app itself uses the Vercel AI SDK for the optional menu assistant (Bonus feature).
