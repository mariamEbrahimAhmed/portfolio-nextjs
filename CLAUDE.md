# CLAUDE.md

@AGENTS.md

Personal portfolio built with **Next.js 16 (App Router)**, TypeScript, Tailwind CSS v4 and **next-intl** (English + Arabic/RTL).

## Commands

- `npm run dev`: dev server (Turbopack) at http://localhost:3000
- `npm run build`: production build (run it before pushing; it type-checks too)
- `npm run lint`: ESLint
- `npm start`: serve the production build

## Git workflow (strict)

- **Never commit or push directly to `master`.** `master` only changes through a reviewed PR from `develop`.
- `develop` is the integration branch. `test` is for QA.
- Create every working branch **from `develop`**: `feat/<short-name>` for features, `chore/<short-name>` for tooling, config, docs and deps. Open PRs back into `develop`.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`, `test:`).
- Remote uses SSH alias `git@github-personal:mariamEbrahimAhmed/portfolio-nextjs.git`.

## Project structure

```
messages/            en.json, ar.json (translation keys must match across files)
src/
  app/[locale]/      all routes live under the locale segment (layout.tsx = root layout)
  app/api/           route handlers (e.g. cv/route.ts serves the CV download)
  components/
    <section>/       one folder per page section: hero, about, work, stack, how, contact.
                     Each has <Name>Section.tsx (async server component, loads its own
                     translations), its child components, and data.ts for its lists.
    layout/          PageSection, SiteHeader
    ui/              shared sticker primitives (StickerButton, StickerCard, Badge, Heading, Highlighter)
    controls/        ThemeToggle, SoundToggle, LocaleSwitcher
    icons/           shared SVG icon components (Icon wrapper + named icons)
    providers/       ThemeProvider, SoundProvider
  hooks/             shared client hooks
  lib/               site-wide helpers: fonts.ts, sticker.ts, site.ts (links, downloads), effects
  i18n/
    routing.ts       locales, default locale, RTL helper (getDirection)
    navigation.ts    locale-aware Link / useRouter / usePathname / redirect
    request.ts       loads messages per request
  proxy.ts           next-intl locale detection and redirects (Next 16 "proxy" = old middleware)
  global.d.ts        types next-intl messages, so translation keys are type-checked
```

## Localization rules

- No hard-coded user-facing text. Add the key to **both** `messages/en.json` and `messages/ar.json`.
- Import `Link`, `useRouter`, `usePathname` and `redirect` from `@/i18n/navigation`, **not** `next/link` or `next/navigation`. Otherwise the locale prefix is lost.
- Server components: `getTranslations` from `next-intl/server`. Client components: `useTranslations`.
- The locale comes from Next's root params (`next/root-params`, read in `src/i18n/request.ts`), so pages stay static without passing it around. Don't use `setRequestLocale`: it's deprecated. Need the locale value in a server component? `import { locale } from "next/root-params"` (or `getLocale()` from next-intl).
- Arabic is RTL. Use logical Tailwind utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) instead of `ml/mr/pl/pr/left/right`. Flip direction-specific icons with `rtl:rotate-180` or `rtl:` variants.
- Add a new locale: update `routing.ts` (and `rtlLocales` if needed), then add `messages/<locale>.json`.

## Design system ("Sticker notebook")

Design source: the "Mariam portfolio designs" canvas, artboards **2 · Sticker notebook** (light) and **2b** (dark).

- All colors, radii and shadows are tokens in `src/app/globals.css`. **Never hard-code hex values in components.** Use the Tailwind utilities: `bg-paper`, `text-ink`, `bg-mint` / `bg-pink` / `bg-butter` / `bg-sky` / `bg-sun`, `bg-sticker-paper`, `text-sticker-ink`, `border-sticker-ink`, `bg-inverse text-inverse-ink`, `rounded-chip|button|card|panel|avatar`, `shadow-sticker-sm|sticker|sticker-md|sticker-lg`, `shadow-on-sticker-xs|on-sticker` (for stickers placed on a white card: stays ink in dark mode).
- Stickers (cards, chips, buttons) keep the same colors in both themes. Their text and borders always use `sticker-ink`. Only the page (`paper`, `ink`, shadow color, links, inverse chip) changes in dark mode.
- Fonts: `font-display` (Shantell Sans, Baloo Bhaijaan 2 for Arabic) for headings, logo and card titles; `font-sans` (Inter, IBM Plex Sans Arabic) for body. Defined in `src/lib/fonts.ts`.
- Theme: `next-themes` (`class` strategy, follows the OS by default). Use `dark:` variants only if a token can't cover it.
- SVGs: by default save them as files in `public/images/` (illustrations, logos, decorative art, like the avatar). Keep an SVG as code only when there's a reason: UI icons that must follow the text color and theme (`currentColor`) go in `src/components/icons/index.tsx` as named components on the shared `Icon` wrapper (`aria-hidden`, `size`). Never paste raw `<svg>` into a component.
- Sound: spread `usePop()` from `@/components/providers/SoundProvider` on clickable stickers; `SoundToggle` mutes.
- New components: check them on the page in light/dark and en/ar against the design values before opening the PR.
- Site-wide links live in `src/lib/site.ts`. A section's lists (toolbox, projects, traits…) live in its own `components/<section>/data.ts`. `lib/` never imports from `components/`. Every visible text goes in `messages/*.json`.
- `app/[locale]/page.tsx` only lists sections. Put section markup in its `<Name>Section.tsx`, not in the page.

## Next.js best practices

### Server vs Client Components
- Components are **Server Components by default**. Add `"use client"` only for state, effects, event handlers or browser APIs.
- Put `"use client"` as low in the tree as possible (leaf components). Pass server-rendered content into client components as `children`.
- Never import server-only code (secrets, DB, fs) into client components. Use `import "server-only"` to enforce it.
- Props passed from server to client components must be serializable.

### Data fetching and caching (Cache Components are enabled)
- Fetch data in Server Components with `async`/`await`. Don't fetch in `useEffect` when the server can do it.
- Cache with the `"use cache"` directive (function, component or file level). Pair it with `cacheLife(...)`, and with `cacheTag(...)` when it needs targeted invalidation.
- Uncached or request-time data (cookies, headers, `searchParams`, fresh fetches) must sit inside a `<Suspense>` boundary with a meaningful fallback.
- Fetch in parallel (`Promise.all`) rather than in sequential waterfalls.
- Invalidate with `revalidateTag` / `updateTag` / `revalidatePath` after mutations.
- Use Server Actions (`"use server"`) for mutations and form submissions. Validate input on the server.

### Routing and files
- Use the file conventions: `loading.tsx`, `error.tsx` (client component), `not-found.tsx`, `layout.tsx`.
- `params` and `searchParams` are **Promises**: `const { locale } = await params`. Type them with the global `PageProps<"/route">` / `LayoutProps<"/route">` helpers.
- Use `generateStaticParams` for dynamic segments that can be prerendered.
- Keep `proxy.ts` lightweight (redirects, rewrites, headers). No heavy logic or data fetching there.

### Performance and assets
- Images: always `next/image` with `width`/`height` (or `fill` + `sizes`). `priority` is deprecated in Next 16: use `loading="eager"` for above-the-fold images, and `preload` only for a known LCP image. SVGs are served unoptimized automatically.
- Fonts: `next/font` only (no `<link>` to Google Fonts).
- Links: `Link` from `@/i18n/navigation` for internal navigation (prefetching).
- Lazy-load heavy client-only parts (e.g. Three.js, animations) with `next/dynamic`.
- Keep client bundles small. Check what a `"use client"` file imports.

### SEO and metadata
- Use `generateMetadata` / `metadata` exports (localized via `getTranslations`), not manual `<head>` tags.
- Add `sitemap.ts`, `robots.ts` and Open Graph images via file conventions. Include `alternates.languages` for en/ar.

### Code quality
- TypeScript strict. No `any`. Use the `@/*` import alias.
- Environment variables: only `NEXT_PUBLIC_*` reach the browser. Never commit `.env*`.
- Accessibility: semantic HTML, `alt` text on images, labels on inputs, visible focus states.
- Run `npm run lint` and `npm run build` before opening a PR.
