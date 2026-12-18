import { notFound } from 'next/navigation';

import { isLocale, type Locale } from '@/i18n/config';

/** Props of the layout and of every page directly under `app/[locale]/`. */
export interface LocaleProps {
  params: Promise<{ locale: string }>;
}

/**
 * Narrows the `[locale]` segment to a language the site has, and 404s on
 * anything else. `proxy.ts` only ever rewrites to a valid one, so the 404 is
 * for requests that bypass it and still land on a route rendered on demand —
 * a missing file below the top level such as `/img/nope.png`, which matches
 * `[...rest]` with `img` as its locale. A single junk segment (`/nope.png`)
 * never gets this far: `dynamicParams = false` in the layout answers it with
 * the prebuilt 404.
 */
export function requireLocale(locale: string): Locale {
  if (!isLocale(locale)) notFound();
  return locale;
}
