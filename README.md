# Anusham Decors

Production full-stack rebuild of the **Anusham Decors** website (associated brand: **Nekha Blinds**, est. 2012) featuring a redesigned architectural storefront, a complete database-backed **Admin CMS Dashboard**, Supabase Auth & RLS security, Supabase Storage media uploads, and Vercel hosting.

---

## Architecture & Technology Stack

- **Framework:** Next.js 16 (App Router, `proxy.ts`, Server Components, Server Actions, Route Handlers)
- **UI & Styling:** React 19, TypeScript 5, Tailwind CSS v4, `Cormorant Garamond` & `DM Sans` (`next/font/google`), `lucide-react`
- **Database:** Supabase PostgreSQL with Row Level Security (RLS) on every table
- **Authentication:** Supabase Auth (`@supabase/ssr` cookie-based PKCE flow, `getClaims()` in `proxy.ts`, `getUser()` + active `admin` profile verification in server guards and actions)
- **Media Storage:** Supabase Storage (`site-media` bucket, public reads, admin-only uploads/updates/deletes, MIME + size + magic-byte validation)
- **Validation & Testing:** Zod v4, Vitest v5, ESLint 9 (`eslint-config-next`)
- **Hosting:** Vercel (production branch: `main`)

---

## Routes

### Public Website (Database-Driven)
- `/` — Home (hero, intro, featured categories, quote interlude, 5 principles, range overview, 20 client logos marquee, gallery preview, CTA)
- `/about` — About Us (profile, motive & leadership, 5 principles, brand logos, 14 service regions, archive snapshots)
- `/products` — Catalogue Page 1 (7 window blind categories, 31 design photographs)
- `/products/decor-exterior` — Catalogue Page 2 (9 curtains, decor & exterior categories, 40 design photographs)
- `/products/[slug]` — Category detail page with full photo gallery, technical specifications, lightbox, and pre-filled enquiry CTA
- `/services` — All 18 individual service offerings with specifications and quick-jump index
- `/gallery` — Full project gallery (34 photos) with category filters and accessible lightbox
- `/contact` — Contact details, Click-to-Call, WhatsApp button, and Supabase-backed Enquiry Form (stores enquiry + prepares WhatsApp message)

Legacy `.html` URLs permanently redirect via `next.config.ts`:
`/index.html` → `/`, `/about-us.html` → `/about`, `/products.html` → `/products`, `/products1.html` → `/products/decor-exterior`, `/services.html` → `/services`, `/contact.html` → `/contact`.

### Admin Dashboard (Protected)
- `/admin/login` — Administrator sign-in (public registration is not exposed)
- `/admin/forgot-password` & `/admin/reset-password` — Supabase PKCE password recovery flow
- `/admin` — Live database overview metrics & recent enquiries
- `/admin/content` — Home, About, and Contact sections, guiding principles, and service regions CRUD
- `/admin/products` — Categories & product design photographs CRUD with Storage upload
- `/admin/services` — All 18 services CRUD with specs editor and image upload
- `/admin/gallery` — Multi-image upload with preview queue, captions, categories, publish toggle & delete
- `/admin/clients` — Client logo marquee CRUD
- `/admin/enquiries` — Private enquiries inbox (search, status filters, internal notes, Call/WhatsApp reply, delete, safe CSV export)
- `/admin/seo` — Per-route metadata, OpenGraph, canonical & indexing controls
- `/admin/settings` — Business identity, contact details, logos, optional email/address/hours, social links

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Populate NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript strict type-checking |
| `npm run test` | Run Vitest unit & asset-integrity tests |
| `npm run build` | Production Next.js build |
| `npm run seed:sql` | Regenerate `supabase/seed.sql` from `src/lib/seed/anusham-content.ts` |
| `npm run seed:db` | Seed Supabase via JS client (requires `SUPABASE_SECRET_KEY`) |
| `npm run admin:promote -- <email>` | Promote an existing Auth user to active `admin` role |

---

## Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Server-only CLI scripts (NEVER prefix with NEXT_PUBLIC_)
# SUPABASE_SECRET_KEY=
```

Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel for **Development**, **Preview**, and **Production**.

---

## Database Setup & Migrations

Migrations live under `supabase/migrations/`:

1. `20270102000001_initial_schema.sql` — Creates `app_private` helper schema (`is_admin()`, `prevent_profile_privilege_escalation()`, `handle_new_user()`, `set_updated_at()`), all 12 tables (`profiles`, `site_settings`, `page_sections`, `principles`, `service_regions`, `product_categories`, `products`, `services`, `gallery_items`, `client_logos`, `enquiries`, `seo_metadata`), indexes, least-privilege `GRANT`s, and RLS policies.
2. `20270102000002_storage_bucket.sql` — Creates public `site-media` bucket (5 MB limit, JPG/PNG/WebP/AVIF) and admin-only Storage RLS policies on `storage.objects`.
3. `20270102000003_consolidate_select_policies.sql` — Consolidates `SELECT` policies per role (`anon` vs `authenticated`) to eliminate multiple-permissive-policy overhead.

Seed data (`supabase/seed.sql`) is idempotent (`ON CONFLICT DO NOTHING` / `singleton_key` upsert) and imports 100% of the legacy Anusham Decors content and image references.

---

## Administrator Provisioning Procedure

No default admin credentials or public signup UI exist in the codebase.

1. Open **Supabase Dashboard → Authentication → Users → Add User** and create your administrator email and strong password (confirm email).
   *(Recommended: disable public email sign-ups under Authentication → Providers → Email / Sign In settings.)*
2. Promote the user to active `admin` in the **Supabase SQL Editor**:
   ```sql
   UPDATE public.profiles
   SET role = 'admin', is_active = true
   WHERE email = 'your-admin@yourdomain.com';
   ```
   *(Or run `SUPABASE_SECRET_KEY=... npm run admin:promote -- your-admin@yourdomain.com` locally.)*
3. Configure **Supabase Dashboard → Authentication → URL Configuration**:
   - **Site URL:** your production Vercel URL (e.g. `https://anusham-decors.vercel.app`)
   - **Redirect URLs:** add `https://anusham-decors.vercel.app/auth/callback` and `http://localhost:3000/auth/callback`
4. Sign in at `/admin/login`.

Client-side requests cannot modify `profiles.role` or `profiles.is_active` due to both column-level SQL `GRANT` restrictions and the `trg_profiles_prevent_escalation` database trigger.

---

## Asset Archive & Legacy Files

- Validated production images are served from `public/images/` (235 valid images across `big/`, `small/`, `service/`, `gallery/`, `clients/`, and `brand/`).
- Original mirror archive (`assets/`) and legacy static HTML files (`legacy-archive/`) are retained safely for reference.
- Admin-uploaded images are saved directly to Supabase Storage (`site-media` bucket) with unique UUID paths and cleaned up automatically when replaced or deleted.

---

## Content Freshness (No Redeploy Needed)

All public routes render dynamically (`export const dynamic = "force-dynamic"`) and admin mutations invoke `revalidatePublicSite()` (`revalidatePath`), ensuring edits saved in `/admin` appear immediately on the live website without committing code or redeploying.

---

## GitHub & Vercel Deployment

1. Commit all tracked source files, `supabase/`, `public/images/`, and `.env.example` (never `.env.local`).
2. Push to `main` on `https://github.com/madrasboy7-creator/Anusham-decors.git`.
3. In Vercel, connect the repository, confirm Framework Preset is **Next.js**, Root Directory is `.`, Production Branch is `main`, and add the required environment variables.
4. Deploy and verify `/api/health`, public routes, `/contact` enquiry submission, and `/admin/login`.

---

## Troubleshooting

- **Admin login says "not authorized as an active administrator":** Run the SQL `UPDATE public.profiles SET role = 'admin', is_active = true WHERE email = '...';` check.
- **Image upload fails with 403:** Ensure the signed-in user has `role = 'admin'` and `is_active = true` in `public.profiles`, file is JPG/PNG/WebP/AVIF, and size ≤ 5 MB.
- **Enquiry form shows save error:** Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are set in Vercel and `public.enquiries` has the `anon` `INSERT` grant + policy.
