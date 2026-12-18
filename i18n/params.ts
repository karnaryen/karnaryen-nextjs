import { notFound } from 'next/navigation';

import { isLocale, type Locale } from '@/i18n/config';

/** Props of the layout and of every page directly under `app/[locale]/`. */
export interface LocaleProps {
  params: Promise<{ locale: string }>;
}

/**
 * Narrows the `[locale]` segment to a language the site has, and 404s on
 * anything else. `proxy.ts` only ever rewrites to a valid one, so the 404 is
 * for requests that bypass it: a path with a dot, such as a missing file
 * (`/nope.png`), whose first segment then arrives here as the locale. Such a
 * 404 is rendered once per URL and cached until the next deploy.
 */
export function requireLocale(locale: string): Locale {
  if (!isLocale(locale)) notFound();
  return locale;
}
