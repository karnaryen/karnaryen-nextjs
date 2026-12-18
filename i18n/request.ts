import { getRequestConfig } from 'next-intl/server';

import { defaultLocale, formats, isLocale } from '@/i18n/config';
import type en from '@/messages/en.json';

export default getRequestConfig(async ({ requestLocale }) => {
  // The `[locale]` segment, as handed over by `setRequestLocale` in the layout
  // and pages. Reading it this way rather than from the cookie is what lets
  // every page be prerendered; the cookie is only ever read in `proxy.ts`.
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : defaultLocale;
  const messages = (await import(`../messages/${locale}.json`)) as { default: typeof en };

  return {
    locale,
    messages: messages.default,
    // Content dates are day-precision, so pin the zone: without it the
    // server's own zone decides, and a date can render a day off.
    timeZone: 'UTC',
    formats,
  };
});
