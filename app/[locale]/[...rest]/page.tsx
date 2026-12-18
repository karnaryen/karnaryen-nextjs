import { notFound } from 'next/navigation';

/**
 * Catches every URL no other page matches. Without it such a URL would match
 * nothing under `[locale]` at all, and Next would answer with a bare 404
 * outside the root layout — no header, no footer, no language.
 *
 * That is for the URLs `proxy.ts` rewrites. A path with a dot skips the proxy,
 * so its first segment arrives as the locale (`nope.png`, or `img` for
 * `/img/nope.png`); the layout refuses it and the 404 is the bare one.
 */
export default function CatchAllPage() {
  notFound();
}
