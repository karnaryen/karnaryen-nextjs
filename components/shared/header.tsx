'use client';

import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSelectedLayoutSegments } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { LocaleSwitcher } from '@/components/shared/locale-switcher';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'about', href: '/' },
  { key: 'projects', href: '/projects' },
  { key: 'blog', href: '/blog' },
  { key: 'experience', href: '/experience' },
  { key: 'education', href: '/education' },
  { key: 'contacts', href: '/contacts' },
] as const;

export function Header() {
  const t = useTranslations('Header');
  // Rebuilt from the route segments below `app/[locale]/` instead of read with
  // `usePathname`: a prerendered page is generated for its internal path
  // (`/en/blog`) while the browser is on the public one (`/blog`), so the
  // pathname differs between server and client and the active link with it.
  const pathname = `/${useSelectedLayoutSegments().join('/')}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  // Next prefetches a link once it is on screen, and below `lg` the menu's
  // links do not exist until the menu is opened — so a tap right after opening
  // it would still wait for the page. Asking for the routes up front has them
  // ready by then. On wide screens the nav is visible and Next has already
  // done this; the second request for the same route is not sent.
  //
  // In reverse, as the router fetches what was asked for last first: this way
  // the routes are ready in menu order, Projects and Blog ahead of Contacts.
  useEffect(() => {
    for (const item of [...navItems].reverse()) router.prefetch(item.href);
  }, [router]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-4xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logo192.webp"
            alt=""
            width={36}
            height={36}
            priority
            className="size-9 shrink-0 rounded-full"
          />
          <span className="truncate font-semibold text-foreground">{t('name')}</span>
        </Link>

        <nav aria-label={t('navLabel')} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'sm' }),
                isActive(item.href) && 'bg-muted text-foreground',
              )}
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <LocaleSwitcher />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label={t('navLabel')} className="border-t border-border lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    buttonVariants({ variant: 'ghost' }),
                    'w-full justify-start text-base',
                    isActive(item.href) && 'bg-muted text-foreground',
                  )}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
