import type { Metadata } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Fragment, type ReactNode, use } from 'react';

import {
  ExperienceTimeline,
  type ExperienceTimelineEntry,
} from '@/components/experience/experience-timeline';
import { experienceItems } from '@/data/experience';
import { type LocaleProps, requireLocale } from '@/i18n/params';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'ExperiencePage' });
  return pageMetadata({
    locale,
    path: '/experience',
    title: t('title'),
    description: t('metaDescription'),
  });
}

/**
 * Bullets may wrap a phrase in `<experiments>…</experiments>` to link to the
 * early experiments on the projects page.
 */
function renderBullet(line: string, key: number): ReactNode {
  const [before, label, after] = line.split(/<\/?experiments>/);
  if (label === undefined) return line;

  return (
    <Fragment key={key}>
      {before}
      <Link
        href="/projects#early-experiments"
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        {label}
      </Link>
      {after}
    </Fragment>
  );
}

export default function ExperiencePage({ params }: LocaleProps) {
  setRequestLocale(requireLocale(use(params).locale));

  const t = useTranslations('ExperiencePage');

  const entries: ExperienceTimelineEntry[] = experienceItems.map((item) => ({
    ...item,
    title: t(`timeline.${item.id}.title`),
    period: t(`timeline.${item.id}.period`),
    description: (t.raw(`timeline.${item.id}.description`) as string)
      .split('\n')
      .map(renderBullet),
  }));

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-3xl font-semibold text-foreground">{t('title')}</h1>
      <div className="mt-10">
        <ExperienceTimeline entries={entries} />
      </div>
    </main>
  );
}
