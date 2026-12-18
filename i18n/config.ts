export const locales = ['en', 'nl'] as const;

export type Locale = (typeof locales)[number];

/**
 * Also the language the site is indexed in. Locale comes from the `NEXT_LOCALE`
 * cookie alone, so a crawler — which never sends one — is always served this
 * language, and the other translations share its URLs rather than having their
 * own. Changing this changes what Google sees on every page.
 */
export const defaultLocale: Locale = 'en';

/**
 * The one check for "is this a language the site has", whatever the value came
 * from: the cookie in `proxy.ts`, the `[locale]` segment in `i18n/params.ts`,
 * or next-intl's request locale in `i18n/request.ts`.
 */
export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/**
 * Written in the browser by the locale switcher and read by `proxy.ts`, which
 * turns it into the hidden `[locale]` segment every page is rendered under.
 */
export const LOCALE_COOKIE = 'NEXT_LOCALE';

/**
 * Named formats, so a date reads the same everywhere it appears and each
 * locale still gets its own wording. Typed through `AppConfig` in
 * `global.d.ts`, which makes the names autocomplete and typos fail the build.
 */
export const formats = {
  dateTime: {
    long: { year: 'numeric', month: 'long', day: 'numeric' },
  },
} as const;
