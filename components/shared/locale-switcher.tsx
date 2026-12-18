'use client';

import { Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { type Locale, LOCALE_COOKIE } from '@/i18n/config';

/**
 * Stores the language and loads the page again — a full reload on purpose.
 *
 * The language is the hidden `[locale]` segment the root layout sits under, so
 * changing it remounts the whole document: a soft refresh would lose the
 * scroll position and all client state just the same, and would also leave the
 * theme class to be put back by hand. A reload asks for the page once, now
 * with the new cookie, so `proxy.ts` answers with the copy prerendered in the
 * new language; the browser restores the scroll position, next-themes' inline
 * script sets the theme before the first paint, and every page the router
 * prefetched in the old language is gone with the old document.
 *
 * No `max-age`: a session cookie, as it has always been.
 *
 * The button is not disabled while the reload is under way: a second click
 * only repeats the same cookie and the same reload, whereas a disabled button
 * would stay dead if the visitor stopped the reload.
 */
function reloadInLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; SameSite=Lax`;
  window.location.reload();
}

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations('LocaleSwitcher');
  const nextLocale: Locale = locale === 'en' ? 'nl' : 'en';

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={t('switchTo', { language: t(nextLocale) })}
      onClick={() => reloadInLocale(nextLocale)}
    >
      <Languages className="size-4" />
      <span className="text-xs font-semibold uppercase">{locale}</span>
    </Button>
  );
}
