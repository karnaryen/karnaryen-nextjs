import '../globals.css';

import type { Metadata } from 'next';
import { Open_Sans } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Analytics } from '@/components/shared/analytics';
import { Footer } from '@/components/shared/footer';
import { Header } from '@/components/shared/header';
import { ThemeProvider } from '@/components/shared/theme-provider';
import { locales } from '@/i18n/config';
import { type LocaleProps, requireLocale } from '@/i18n/params';
import { OG_LOCALES } from '@/lib/metadata';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-sans' });

/** One prerendered copy of every fixed page per language. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Nothing but those languages is a valid `[locale]`. Without this, any first
 * segment that skips `proxy.ts` — `/nope.png`, `/wp-login.php`, `/.env` — would
 * be rendered on demand and its 404 cached: one function call and one cache
 * entry per junk URL a bot scan tries. With it they all get the prebuilt 404.
 *
 * It reaches every dynamic segment below as well, and a page cannot override
 * it: `blog/[slug]` renders the posts its own `generateStaticParams` returns
 * and no other slug.
 */
export const dynamicParams = false;

/**
 * Site-wide defaults. `metadataBase` is what lets every other route express
 * its canonical URL and Open Graph URL as a plain path. Pages that set their
 * own title and description do so through `pageMetadata` in `lib/metadata.ts`.
 */
export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('defaultTitle'), template: `%s — ${SITE_NAME}` },
    description: t('defaultDescription'),
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: '/',
      locale: OG_LOCALES[locale],
      title: { default: t('defaultTitle'), template: `%s — ${SITE_NAME}` },
      description: t('defaultDescription'),
      images: [OG_IMAGE],
    },
    // Images are filled in from the Open Graph card above by Next.
    twitter: { card: 'summary_large_image' },
    // Only preview limits. Stating `index` here would put an indexable
    // directive on the pages Next marks `noindex` itself, such as 404s.
    robots: { googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<LocaleProps & { children: React.ReactNode }>) {
  const locale = requireLocale((await params).locale);
  // Must come before any next-intl call: it is what lets them read the locale
  // without a request header, and so lets the page be prerendered.
  setRequestLocale(locale);

  return (
    <html lang={locale} suppressHydrationWarning className={cn('font-sans', openSans.variable)}>
      <body className="flex min-h-svh flex-col">
        <NextIntlClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            {children}
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
