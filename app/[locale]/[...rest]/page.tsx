import { notFound } from 'next/navigation';

/**
 * Catches every URL no other page matches. Without it such a URL would match
 * nothing under `[locale]` at all, and Next would answer with a bare 404
 * outside the root layout — no header, no footer, no language.
 *
 * That is for the URLs `proxy.ts` rewrites. A path with a dot skips the proxy
 * and gets the bare 404 regardless: `/nope.png` from the prebuilt page, as
 * `dynamicParams = false` in the layout rejects it as a locale, and
 * `/img/nope.png` from this route, rendered on demand under a locale (`img`)
 * the layout refuses.
 */
export default function CatchAllPage() {
  notFound();
}
