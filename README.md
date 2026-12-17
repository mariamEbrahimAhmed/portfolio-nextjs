# Portfolio (Next.js)

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and [next-intl](https://next-intl.dev) for localization (English + Arabic/RTL).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/en`. Arabic is at `/ar` (RTL).

## Localization

- Locales are defined in `src/i18n/routing.ts` (`en` default, `ar` RTL).
- Translations live in `messages/<locale>.json`; keep keys identical across files.
- `src/proxy.ts` detects the locale and redirects to the prefixed path.
- Use `Link`, `useRouter`, etc. from `@/i18n/navigation` instead of `next/link` / `next/navigation` so links keep the locale.

## Branches

- `master` — production
- `develop` — integration branch
- `test` — QA / testing
- `feat/<name>` — new features (branch from `develop`)
- `chore/<name>` — tooling, config, maintenance (branch from `develop`)
