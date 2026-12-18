import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { PostCard } from '@/components/blog/post-card';
import { RevealGrid } from '@/components/shared/reveal-grid';
import { type LocaleProps, requireLocale } from '@/i18n/params';
import { getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'BlogPage' });
  return pageMetadata({ locale, path: '/blog', title: t('title'), description: t('intro') });
}

export default async function BlogPage({ params }: LocaleProps) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);

  const t = await getTranslations('BlogPage');
  const posts = await getPosts(locale);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="text-3xl font-semibold text-foreground">{t('title')}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t('intro')}</p>

      {posts.length === 0 ? (
        <p className="mt-10 text-muted-foreground">{t('empty')}</p>
      ) : (
        <RevealGrid className="mt-10 grid gap-5 sm:grid-cols-2">
          {posts.map((post, index) => (
            <PostCard key={post.slug} post={post} index={index} />
          ))}
        </RevealGrid>
      )}
    </main>
  );
}
