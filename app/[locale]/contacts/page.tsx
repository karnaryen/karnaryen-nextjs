import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { ContactCard } from '@/components/contacts/contact-card';
import { RevealGrid } from '@/components/shared/reveal-grid';
import { contacts } from '@/data/contacts';
import { type LocaleProps, requireLocale } from '@/i18n/params';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'ContactsPage' });
  return pageMetadata({
    locale,
    path: '/contacts',
    title: t('title'),
    description: t('metaDescription'),
  });
}

export default function ContactsPage({ params }: LocaleProps) {
  setRequestLocale(requireLocale(use(params).locale));

  const t = useTranslations('ContactsPage');

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-3xl font-semibold text-foreground">{t('title')}</h1>
      <p className="mt-4 text-muted-foreground">{t('intro')}</p>
      <RevealGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact, index) => (
          <ContactCard key={contact.id} contact={contact} index={index} />
        ))}
      </RevealGrid>
    </main>
  );
}
