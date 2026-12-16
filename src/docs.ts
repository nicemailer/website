import { getCollection, render, type CollectionEntry } from 'astro:content';
import { href, type Lang } from './i18n';

export const DOC_GROUPS = ['start', 'daily', 'ai', 'advanced'] as const;
export type DocGroup = (typeof DOC_GROUPS)[number];

/**
 * The pages of the user guide of a language, in reading order.
 *
 * A page is src/content/docs/<lang>/<slug>.md; its id is "<lang>/<slug>".
 * Both languages use the same slugs, so the language switch of the header
 * finds the same page in the other language.
 */
export async function docsOf(lang: Lang): Promise<CollectionEntry<'docs'>[]> {
  const all = await getCollection('docs', (e) => e.id.startsWith(`${lang}/`));
  return all.sort(
    (a, b) =>
      DOC_GROUPS.indexOf(a.data.group) - DOC_GROUPS.indexOf(b.data.group) ||
      a.data.order - b.data.order,
  );
}

export function groupDocs(list: CollectionEntry<'docs'>[]): { group: DocGroup; entries: CollectionEntry<'docs'>[] }[] {
  return DOC_GROUPS.map((group) => ({
    group,
    entries: list.filter((e) => e.data.group === group),
  })).filter((g) => g.entries.length > 0);
}

export function slugOf(entry: CollectionEntry<'docs'>): string {
  return entry.id.split('/').slice(1).join('/');
}

/** Routes of src/pages/(fr/)docs/[...slug].astro; /docs/ itself lists the pages. */
export async function docPaths(lang: Lang) {
  const list = await docsOf(lang);
  return [
    { params: { slug: undefined }, props: { id: null } },
    ...list.map((e) => ({ params: { slug: slugOf(e) }, props: { id: e.id } })),
  ];
}

export interface SearchRecord {
  url: string;
  title: string;
  section: string;
  text: string;
}

function cleanMarkdown(raw: string): string {
  return raw
    .replace(/^import\s+.*$/gm, '')
    .replace(/<[A-Z][^>]*\/>/g, '')
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?/, '').replace(/```$/, ''))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~>#|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Compact static search index for a language's documentation: one record per
 * page intro and one per H2/H3 section, using Astro's exact heading slugs.
 */
export async function searchIndexOf(lang: Lang): Promise<SearchRecord[]> {
  const list = await docsOf(lang);
  const records: SearchRecord[] = [];

  for (const entry of list) {
    const baseUrl = href(lang, `/docs/${slugOf(entry)}/`);
    const { headings } = await render(entry);
    const body = entry.body ?? '';
    const lines = body.split('\n');

    let headingIndex = 0;
    let currentSection = '';
    let currentAnchor = '';
    let buffer: string[] = [];

    const flush = () => {
      const text = cleanMarkdown(buffer.join('\n'));
      if (!text && !currentSection) return;
      records.push({
        url: currentAnchor ? `${baseUrl}#${currentAnchor}` : baseUrl,
        title: entry.data.title,
        section: currentSection,
        text: currentSection ? text : `${entry.data.description} ${text}`.trim(),
      });
    };

    for (const line of lines) {
      const match = line.match(/^(#{2,3})\s+(.+)$/);
      if (match) {
        flush();
        buffer = [];
        const depth = match[1].length;
        const matchedHeading = headings.slice(headingIndex).find((h) => h.depth === depth);
        if (matchedHeading) {
          headingIndex = headings.indexOf(matchedHeading) + 1;
          currentSection = matchedHeading.text;
          currentAnchor = matchedHeading.slug;
        } else {
          currentSection = cleanMarkdown(match[2]);
          currentAnchor = '';
        }
      } else {
        buffer.push(line);
      }
    }
    flush();
  }

  return records;
}
