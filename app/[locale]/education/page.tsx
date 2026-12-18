import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { CourseCard } from '@/components/education/course-card';
import { RevealGrid } from '@/components/shared/reveal-grid';
import { courses, mainEducation } from '@/data/education';
import { type LocaleProps, requireLocale } from '@/i18n/params';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'EducationPage' });
  return pageMetadata({
    locale,
    path: '/education',
    title: t('title'),
    description: t('metaDescription'),
  });
}

export default function EducationPage({ params }: LocaleProps) {
  setRequestLocale(requireLocale(use(params).locale));

  const t = useTranslations('EducationPage');

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-3xl font-semibold text-foreground">{t('title')}</h1>

      <h2 className="mt-10 text-2xl font-semibold text-foreground">{t('coursesTitle')}</h2>
      <RevealGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, index) => (
          <CourseCard key={course.id} course={course} index={index} />
        ))}
      </RevealGrid>

      <h2 className="mt-16 text-2xl font-semibold text-foreground">{t('mainTitle')}</h2>
      <div className="mt-8 flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-6 text-center shadow-sm sm:flex-row sm:text-left dark:shadow-lg dark:shadow-black/25">
        <Image
          src={mainEducation.image}
          alt=""
          className="size-24 shrink-0 object-contain p-1"
        />
        <div>
          <p className="text-sm font-medium text-muted-foreground">{mainEducation.years}</p>
          <h3 className="mt-1 text-lg font-semibold text-foreground">
            {t(`main.${mainEducation.id}.institution`)}
          </h3>
          <p className="mt-1 text-muted-foreground">{t(`main.${mainEducation.id}.degree`)}</p>
        </div>
      </div>
    </main>
  );
}
