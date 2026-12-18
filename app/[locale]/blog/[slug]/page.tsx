import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';

import { MdxContent } from '@/components/blog/mdx/mdx-content';
import { buttonVariants } from '@/components/ui/button';
import { createPostJsonLd } from '@/data/post-json-ld';
import { isLocale } from '@/i18n/config';
import { requireLocale } from '@/i18n/params';
import { getPost, getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { cn } from '@/lib/utils';

interface PostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

/**
 * Each post, once per language it is published in. The `locale` comes from
 * the layout's `generateStaticParams`, so the check only narrows its type.
 *
 * Any other slug — a typo, or a post with no file for this language — is
 * rendered on demand and ends in the `notFound()` below. Do not turn that off
 * with `dynamicParams = false`, here or in the layout: on Netlify such a slug
 * then gets a bare 404 without the site layout, and a client-side navigation
 * to it a 500.
 */
export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];

  const posts = await getPosts(params.locale);

  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { locale: segment, slug } = await params;
  const locale = requireLocale(segment);
  const post = await getPost(slug, locale);

  // A missing post is a 404; Next resolves that segment's metadata instead.
  if (!post) return {};

  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.description,
    article: { publishedTime: post.date || undefined, tags: post.tags },
  });
}

export default async function PostPage({ params }: PostPageProps) {
  const { locale: segment, slug } = await params;
  const locale = requireLocale(segment);
  setRequestLocale(locale);

  const post = await getPost(slug, locale);

  if (!post) notFound();

  const t = await getTranslations('BlogPage');
  const format = await getFormatter();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(createPostJsonLd(post, locale)) }}
      />
      <Link href="/blog" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
        <ArrowLeft data-icon="inline-start" className="size-4" />
        {t('backToBlog')}
      </Link>

      <article className="mt-8">
        <header>
          <h1 className="text-3xl font-semibold text-foreground">{post.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            {post.date && (
              <time dateTime={post.date}>{format.dateTime(new Date(post.date), 'long')}</time>
            )}
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-8">
          <MdxContent source={post.body} />
        </div>
      </article>
    </main>
  );
}
