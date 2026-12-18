import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { ProjectCard } from '@/components/projects/project-card';
import { ProjectSection } from '@/components/projects/project-section';
import { ProjectsToc } from '@/components/projects/projects-toc';
import { RevealGrid } from '@/components/shared/reveal-grid';
import { earlyExperiments } from '@/data/early-experiments';
import { personalProjects } from '@/data/personal-projects';
import { featuredPersonalProjects, projects } from '@/data/projects';
import { type LocaleProps, requireLocale } from '@/i18n/params';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'ProjectsPage' });
  return pageMetadata({
    locale,
    path: '/projects',
    title: t('title'),
    description: t('metaDescription'),
  });
}

export default function ProjectsPage({ params }: LocaleProps) {
  setRequestLocale(requireLocale(use(params).locale));

  const t = useTranslations('ProjectsPage');
  const tocItems = [
    { id: 'work-projects', title: t('workProjects') },
    { id: 'personal-projects', title: t('personalProjects') },
    { id: 'early-experiments', title: t('earlyExperiments') },
  ];

  return (
    <main className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Only wide screens have room for the TOC in the left gutter. */}
      <aside className="absolute inset-y-0 right-full mr-4 hidden w-44 min-[1600px]:block">
        <ProjectsToc label={t('onThisPage')} items={tocItems} />
      </aside>

      <h1 className="text-3xl font-semibold text-foreground">{t('title')}</h1>

      <h2
        id="work-projects"
        className="mt-10 scroll-mt-24 text-2xl font-semibold text-foreground lg:mt-14"
      >
        {t('workProjects')}
      </h2>
      <div className="mt-8 flex flex-col gap-16 lg:gap-24">
        {projects.map((project, index) => (
          <ProjectSection
            key={project.id}
            project={project}
            imageLeft={index % 2 === 0}
            eager={index < 2}
          />
        ))}
      </div>

      <h2
        id="personal-projects"
        className="mt-16 scroll-mt-24 text-2xl font-semibold text-foreground lg:mt-24"
      >
        {t('personalProjects')}
      </h2>
      <div className="mt-8 flex flex-col gap-16 lg:gap-24">
        {featuredPersonalProjects.map((project, index) => (
          <ProjectSection key={project.id} project={project} imageLeft={index % 2 === 0} />
        ))}
      </div>
      <RevealGrid className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 xl:grid-cols-4">
        {personalProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            translationNamespace="personal"
            index={index}
          />
        ))}
      </RevealGrid>

      <h2
        id="early-experiments"
        className="mt-16 scroll-mt-24 text-2xl font-semibold text-foreground lg:mt-24"
      >
        {t('earlyExperiments')}
      </h2>
      <RevealGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {earlyExperiments.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            translationNamespace="experiments"
            index={index}
          />
        ))}
      </RevealGrid>
    </main>
  );
}
