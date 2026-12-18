# Karnaryen Next.js Portfolio

## Goal

Rebuild Natalia Karaseva's portfolio (legacy site at `../natkdev/natkdev.com`)
as a modern, high-quality, AI-friendly Next.js portfolio. Performance, modern
frontend best practices, and a clean design system are priorities.

## Decided so far

- Next.js 16 + TypeScript + Tailwind CSS v4
- shadcn/ui (CLI v4, `base-maia` style + Base UI primitives) + lucide-react
- Dark + light mode (via `next-themes`)
- Brand: mint primary on stone neutrals, soft/rounded aesthetic
- pnpm
- Pages: `/` (about), `/projects`, `/blog`, `/experience`, `/education`,
  `/contacts`; project sub-pages under `/projects/`
- i18n: English + Dutch with next-intl, strings in `messages/en.json` and
  `messages/nl.json`. The language comes from the `NEXT_LOCALE` cookie and
  never appears in a public URL. English is the default and the only indexed
  language. See "Routing and languages".

## Not yet decided — discuss before assuming

- **Sections** of the main page — TBD.
- **Three.js / R3F.** Maybe; TBD.
- Anything else not in "Decided so far".

## How to work in this repo

- Don't guess scope. If something isn't in "Decided so far", ask before
  building it.
- Old site is read-only reference at `../natkdev/natkdev.com` — read it
  for content, but re-author components idiomatically here.

## Routing and languages

Every page lives under `app/[locale]/` and is prerendered once per language.
Public URLs have no prefix: `proxy.ts` rewrites `/blog` to `/en/blog` or
`/nl/blog` from the cookie. No cookie, or an invalid one, means
`defaultLocale`. `Accept-Language` is ignored on purpose, so a crawler always
gets the indexed language.

Adding a page:

- The file goes under `app/[locale]/`.
- Call `requireLocale` (`i18n/params.ts`) on the segment, then
  `setRequestLocale`, before any next-intl call.
- In `generateMetadata`, pass the locale explicitly:
  `getTranslations({ locale, namespace })` and
  `pageMetadata({ locale, path, ... })` from `lib/metadata.ts`.
- Add it to `STATIC_ROUTES` in `app/sitemap.ts`, unless it is `noindex`.
- Put its strings in both message files.
- Nothing may read `cookies()`, `headers()` or `searchParams` at render time,
  or the page turns dynamic. Check the `next build` route table: every page is
  `●`, only `[...rest]` is `ƒ`.

Constraints:

- No dot in a page path or a blog slug: the `proxy.ts` matcher skips such
  URLs, so the public URL 404s while `/en/...` and `/nl/...` serve the page.
  The build fails on a blog folder with a dot; nothing checks page paths.
- `/en/...` and `/nl/...` must stay 404, so they never duplicate the real
  URLs. The proxy prefixes them a second time (`/en/nl/blog`).
- `dynamicParams = false` on the locale layout applies to every segment below
  it, and a page cannot override it. Give a dynamic segment
  `generateStaticParams`, or it is rendered per request (`ƒ`). A param it
  does not return falls through to `[...rest]`, which answers 404; in
  production its RSC request gets a 500 first (see `blog/[slug]`).
- Do not render from `usePathname()`: it is `/en/blog` at prerender and
  `/blog` in the browser. The header uses layout segments instead.
- Links are plain `next/link` with unprefixed paths (`/blog`). No next-intl
  routing or middleware: a URL built from the locale is a 404.
- The language switcher sets the cookie in the browser and does a full
  reload, as a soft refresh would remount the whole document anyway.
- Hosted on Netlify. `proxy.ts` uses no Node-only API: if a host needs the
  edge runtime, it can become `middleware.ts` with the function renamed to
  `middleware`.

## Component layout

`components/` is grouped by feature, mirroring the routes in `app/[locale]/`:

- `components/ui/` — shadcn/ui primitives (owned by the CLI, don't hand-edit).
- `components/shared/` — used by more than one feature, or by the app shell
  (header, footer, theme, locale switcher, reveal grid, tech stack…).
- `components/<feature>/` — `home`, `blog`, `projects`, `experience`,
  `education`, `contacts`. Sub-features nest further (e.g.
  `projects/tic-tac-toe/`, `blog/mdx/`).

A component used by a second feature moves to `shared/`, unless it clearly
belongs to one feature's domain and the other is just consuming it (e.g.
`home/latest-posts` renders `blog/post-card`).
