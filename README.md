# clone-nike

A Nike-inspired storefront built with:

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Drizzle ORM](https://orm.drizzle.team) + [Neon Postgres](https://neon.tech) (HTTP driver)
- [Better Auth](https://www.better-auth.com) for email/password auth
- [Zustand](https://github.com/pmndrs/zustand) for client-side cart state
- ESLint (flat config)

The homepage (`src/app/page.tsx`) is a Server Component that queries the
`products` table with Drizzle and renders the results.

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

- `DATABASE_URL` — your Neon Postgres connection string (e.g.
  `postgresql://user:password@ep-xxxx.neon.tech/neondb?sslmode=require`).
- `BETTER_AUTH_SECRET` — any random string (`openssl rand -base64 32`).
- `BETTER_AUTH_URL` — base URL of the app (e.g. `http://localhost:3000`).

### 3. Push the schema and seed products

```bash
npm run db:push      # creates products + auth tables on Neon
npm run db:seed      # inserts sample Nike products
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the seeded
products rendered from the database.

## Project layout

```
src/
  app/
    api/auth/[...all]/route.ts   # Better Auth Next.js handler
    layout.tsx
    page.tsx                     # Server Component -> Drizzle query -> UI
  components/
    add-to-cart-button.tsx       # Client component using Zustand
    cart-badge.tsx               # Client component using Zustand (SSR-safe)
  db/
    index.ts                     # Drizzle + Neon client
    schema.ts                    # products + Better Auth tables
    seed.ts                      # sample Nike products
  lib/
    auth.ts                      # Better Auth server instance
    auth-client.ts               # Better Auth React client
  store/
    cart-store.ts                # Zustand cart store (persisted)
drizzle.config.ts
```

## Scripts

| Command              | Description                                  |
| -------------------- | -------------------------------------------- |
| `npm run dev`        | Start the Next.js dev server                 |
| `npm run build`      | Production build                             |
| `npm run start`      | Start the production build                   |
| `npm run lint`       | Run ESLint                                   |
| `npm run db:generate`| Generate SQL migrations from the schema      |
| `npm run db:push`    | Push the schema directly to the database     |
| `npm run db:studio`  | Open Drizzle Studio                          |
| `npm run db:seed`    | Seed the database with sample Nike products  |
