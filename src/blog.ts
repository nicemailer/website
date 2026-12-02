import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

/**
 * Blog posts of a language, newest first.
 * A post is src/content/blog/<lang>/<slug>.md; both languages share the same
 * slug so the language switch and hreflang links stay symmetrical.
 */
export async function postsOf(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
  const all = await getCollection('blog', (e) => e.id.startsWith(`${lang}/`));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function blogSlugOf(entry: CollectionEntry<'blog'>): string {
  return entry.id.split('/').slice(1).join('/');
}

/** Routes of src/pages/(fr/)blog/[...slug].astro; /blog/ lists the posts. */
export async function blogPaths(lang: Lang) {
  const list = await postsOf(lang);
  return [
    { params: { slug: undefined }, props: { id: null } },
    ...list.map((e) => ({ params: { slug: blogSlugOf(e) }, props: { id: e.id } })),
  ];
}

export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').replace(/```[\s\S]*?```/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatPostDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
