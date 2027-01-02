# Anusham Decors — Full-Stack Rebuild (Public Website + Standalone Admin Panel)

Official production monorepo for **Anusham Decors** (associated brand: **Nekha Blinds**, established 2012, *"Commitment in Quality Service"*).

## Architecture

Two independently deployable **Next.js 16 (App Router)** applications connected to the same shared **Supabase PostgreSQL**, **Supabase Auth**, and **Supabase Storage (`site-media`)** backend:

| Application | Directory | Production Domain | Purpose |
| --- | --- | --- | --- |
| **Public Website** | `apps/web/` | `https://anushamdecors.vercel.app` | Customer-facing website (no `/admin` routes exposed) |
| **Admin Panel** | `apps/admin/` | `https://anusham-admin.vercel.app` | Secure standalone CMS (`/` dashboard, `/login`, `/content`, `/products`, `/services`, `/gallery`, `/clients`, `/enquiries`, `/seo`, `/settings`) |

Every edit saved inside the Admin Panel writes directly to Supabase. The Public Website reads live published content with dynamic rendering (`force-dynamic`), so changes appear immediately without requiring a source code edit or redeployment.

## Official Brand Theme

Derived directly from the untouched official Anusham Decors logo (`public/images/brand/anusham-logo-official.png`):

- **Primary Forest Green:** `#326009` (logo seamless background match: `#336109`)
- **Secondary Natural Green:** `#4C6A24`
- **Lime Green Accent:** `#9DC333`
- **Light Green:** `#B3D38E`
- **Golden / Orange Accent:** `#CF9B63`
- **Warm Ivory:** `#F8F7F0`
- **White:** `#FFFFFF`

Typography: **Cormorant Garamond** (display) and **DM Sans** (UI/body).

## Repository Layout

```text
apps/
  web/                # Standalone Public Website (Next.js 16 + Tailwind v4)
  admin/              # Standalone Admin Panel (Next.js 16 + @supabase/ssr + Tailwind v4)
supabase/
  migrations/         # Versioned PostgreSQL + RLS + Storage SQL migrations
  seed.sql            # Idempotent seed script generated from legacy site content
scripts/
  seed-data/          # Canonical Anusham Decors content & asset inventory
  generate-seed-sql.ts
  seed-database.ts
  promote-admin.ts
tests/                # Vitest unit, security, and binary asset integrity tests
assets/               # Preserved original legacy asset archive
legacy-archive/       # Preserved original static HTML files
```

## Technology Stack

- **Frontend / Server:** Next.js 16.5.3 (App Router), React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5
- **Database / Auth / Storage:** Supabase PostgreSQL, Supabase Auth (`@supabase/ssr` v0.12.7 with `src/proxy.ts` and `getClaims()`/`getUser()` verification), Supabase Storage bucket `site-media`
- **Validation & Icons:** Zod 4.6.7, Lucide React 1.98.0
- **Testing:** Vitest 5.1.2
- **Hosting:** Vercel (two separate projects linked to `madrasboy7-creator/Anusham-decors`)

## Local Development

```bash
# Install dependencies in each standalone app
npm --prefix apps/web install
npm --prefix apps/admin install

# Copy env templates and fill values from your Supabase project
cp apps/web/.env.example apps/web/.env.local
cp apps/admin/.env.example apps/admin/.env.local

# Run Public Website on http://localhost:3000
npm run dev:web

# Run Admin Panel on http://localhost:3001
npm run dev:admin
```

## Verification Commands

```bash
npm run test          # Unit tests + binary image integrity across both apps
npm run typecheck     # TypeScript check for apps/web and apps/admin
npm run lint          # ESLint check for apps/web and apps/admin
npm run build         # Production builds for apps/web and apps/admin
```

## Environment Variables

### `apps/web` (Vercel Project: `anushamdecors`)

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable key
- `NEXT_PUBLIC_SITE_URL` — `https://anushamdecors.vercel.app`

### `apps/admin` (Vercel Project: `anusham-admin`)

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable key
- `NEXT_PUBLIC_SITE_URL` — `https://anushamdecors.vercel.app`
- `NEXT_PUBLIC_ADMIN_URL` — `https://anusham-admin.vercel.app`

Never expose `SUPABASE_SECRET_KEY` or service-role keys to browser bundles or commit `.env.local` files to Git.

## Supabase Setup & Admin Provisioning

1. Apply SQL migrations under `supabase/migrations/` in chronological order.
2. Run `supabase/seed.sql` (or `npm run seed:db` with server-only `SUPABASE_SECRET_KEY`).
3. Create an administrator account inside **Supabase Dashboard → Authentication → Users → Add User**.
4. Promote that account to active admin in SQL Editor:
   ```sql
   UPDATE public.profiles
   SET role = 'admin', is_active = true
   WHERE email = 'your-admin@example.com';
   ```
5. Configure **Supabase Auth → URL Configuration**:
   - Site URL: `https://anusham-admin.vercel.app`
   - Redirect URLs:
     - `https://anusham-admin.vercel.app/auth/callback`
     - `http://localhost:3001/auth/callback`

## Legacy URL Redirects (`apps/web/next.config.ts`)

- `/index.html` → `/`
- `/about-us.html` → `/about`
- `/products.html` → `/products`
- `/products1.html` → `/products/decor-exterior`
- `/services.html` → `/services`
- `/contact.html` → `/contact`

## Security Architecture

- Row Level Security (RLS) enabled on all 12 database tables.
- Public (`anon`) role can only read published content and insert validated enquiry rows (`status = 'new'`, `admin_notes IS NULL`).
- Enquiries and `profiles` are strictly private to active admins.
- `app_private.is_admin()` (`SECURITY DEFINER` in unexposed schema) prevents recursive RLS policies.
- Trigger `prevent_profile_privilege_escalation` blocks unauthorized role self-escalation.
- Storage bucket `site-media` permits public reads and restricts insert/update/delete to active admins. Uploads validate MIME type, file size (≤ 5 MB), and binary magic bytes.
- Admin Panel sets `X-Robots-Tag: noindex, nofollow, noarchive`, `X-Frame-Options: DENY`, `Disallow: /` in `robots.txt`, and `Cache-Control: private, no-store` on authenticated responses.

## Preserved Content Inventory

- 16 product categories (7 Window Blinds + 9 Decor & Exterior)
- 71 product design photographs
- 18 individual services & technical specifications
- 34 project gallery photos + 8 About archive photos
- 20 client logos + official Anusham Decors logo + Nekha Blinds mark
- 14 service regions & 5 guiding principles

## Troubleshooting

- **Admin login says account is not authorized:** Ensure the user row in `public.profiles` has `role = 'admin'` and `is_active = true`.
- **Content edits not visible on public site:** Confirm the record is marked **Published** in Admin Panel and hard-refresh `https://anushamdecors.vercel.app`.
- **Password reset link fails:** Verify `https://anusham-admin.vercel.app/auth/callback` is listed under Supabase Auth → Redirect URLs.
