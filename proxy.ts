import { type NextRequest, NextResponse } from 'next/server';

import { defaultLocale, isLocale, LOCALE_COOKIE } from '@/i18n/config';

/**
 * Every page lives under `app/[locale]/` so it can be prerendered once per
 * language, but the locale never appears in a public URL. This puts it there
 * internally: `/blog` is rewritten — not redirected — to `/en/blog` or
 * `/nl/blog`, picked by the `NEXT_LOCALE` cookie.
 *
 * The cookie is the only input. No cookie, or a value that is not a locale,
 * gives `defaultLocale`; `Accept-Language` is deliberately ignored, so a
 * crawler is always served the language the site is indexed in.
 *
 * A URL that already carries a prefix gets a second one (`/nl/blog` becomes
 * `/en/nl/blog`), which matches no page and 404s. That is what keeps the
 * prefixed URLs from becoming public duplicates of the real ones.
 *
 * No Node-only API is used, here or in `i18n/config.ts`, so if the host needs
 * the edge runtime this can become `middleware.ts`, with the function renamed
 * to `middleware` as well.
 */
export function proxy(request: NextRequest) {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookie) ? cookie : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${url.pathname === '/' ? '' : url.pathname}`;

  return NextResponse.rewrite(url);
}

export const config = {
  /*
   * Everything that is a page, which is everything except:
   * - `_next/`: build output and the image optimiser
   * - `opengraph-image`: the social card, which lives outside `[locale]`
   * - any path with a dot: `sitemap.xml`, `robots.txt`, `icon.png` and the
   *   files in `public/`
   *
   * The last rule is why a page path must never contain a dot: the request
   * would skip this function, reach `[locale]` without a locale, and 404.
   */
  matcher: ['/((?!_next/|opengraph-image$|.*\\..*).*)'],
};
