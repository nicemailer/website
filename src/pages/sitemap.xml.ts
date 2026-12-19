// The list of the site's pages for search engines, at /sitemap.xml
// (named in public/robots.txt). Each page is given with its translation
// (`xhtml:link hreflang`), so that a search in French finds the French page.
//
// Written by hand rather than with @astrojs/sitemap: the site has a dozen
// pages, all known here, and one dependency less.
import type { APIRoute } from 'astro';
import { blogSlugOf, postsOf } from '../blog';
import { docsOf, slugOf } from '../docs';
import { lastModified } from '../git';
import { href, type Lang } from '../i18n';

function sourcesFor(lang: Lang, path: string): string[] {
  if (path === '/') return [`src/i18n/${lang}.ts`, 'src/components/Home.astro'];
  if (path === '/features/') return [`src/content/pages/${lang}/features.md`];
  if (path === '/privacy/') return [`src/content/pages/${lang}/privacy.md`];
  if (path === '/apple-mail-alternative/') return [`src/content/pages/${lang}/apple-mail-alternative.md`];
  if (path === '/gmail-alternative/') return [`src/content/pages/${lang}/gmail-alternative.md`];
  if (path === '/hey-alternative/') return [`src/content/pages/${lang}/hey-alternative.md`];
  if (path === '/superhuman-mimestream-spark-alternative/')
    return [`src/content/pages/${lang}/superhuman-mimestream-spark-alternative.md`];
  if (path === '/thunderbird-alternative/') return [`src/content/pages/${lang}/thunderbird-alternative.md`];
  if (path === '/changelog/') return ['src/changelog.md', `src/i18n/${lang}.ts`];
  if (path === '/docs/') return [`src/content/docs/${lang}`, `src/i18n/${lang}.ts`];
  if (path === '/blog/') return [`src/content/blog/${lang}`, `src/i18n/${lang}.ts`];
  const m = path.match(/^\/docs\/(.+)\/$/);
  if (m) return [`src/content/docs/${lang}/${m[1]}.md`, `src/content/docs/${lang}/${m[1]}.mdx`];
  const b = path.match(/^\/blog\/(.+)\/$/);
  if (b) return [`src/content/blog/${lang}/${b[1]}.md`, `src/content/blog/${lang}/${b[1]}.mdx`];
  return [];
}

export const GET: APIRoute = async ({ site }) => {
  const paths = [
    '/',
    '/features/',
    '/apple-mail-alternative/',
    '/gmail-alternative/',
    '/hey-alternative/',
    '/superhuman-mimestream-spark-alternative/',
    '/thunderbird-alternative/',
    '/blog/',
    '/docs/',
    '/changelog/',
    '/privacy/',
  ];
  for (const post of await postsOf('en')) paths.push(`/blog/${blogSlugOf(post)}/`);
  for (const doc of await docsOf('en')) paths.push(`/docs/${slugOf(doc)}/`);

  const url = (path: string) => new URL(path, site).href;
  const entries = paths.map((path) => {
    const en = url(href('en', path));
    const fr = url(href('fr', path));
    const alternates =
      `    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n` +
      `    <xhtml:link rel="alternate" hreflang="fr" href="${fr}"/>\n` +
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>\n`;
    return (
      [
        { lang: 'en' as const, loc: en },
        { lang: 'fr' as const, loc: fr },
      ]
        .map(({ lang, loc }) => {
          const mod = lastModified(...sourcesFor(lang, path));
          const lastmod = mod ? `    <lastmod>${mod}</lastmod>\n` : '';
          return `  <url>\n    <loc>${loc}</loc>\n${lastmod}${alternates}  </url>`;
        })
        .join('\n')
    );
  });

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    entries.join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
