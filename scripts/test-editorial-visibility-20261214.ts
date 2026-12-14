import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { articles } from '../src/data/articleMetadata';
import { localizedPath } from '../src/utils/localizedRoutes';

const origin = 'https://www.ingbroker.md';
const paths = new Set([...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1].replace(/&amp;/g, '&')).pathname.replace(/\/$/, '') || '/'));
const targets: Record<string, string> = {
  'asigurare-drone-comerciale': '/asigurare-drone-moldova/',
  'asigurare-cyber-companii': '/servicii/asigurare-cyber-moldova',
  'asigurare-raspundere-profesionala': '/servicii/asigurare-raspundere-profesionala',
  'asigurari-transport-logistica-cmr-cargo-moldova': '/oferte/flote-auto',
  'asigurari-corporative-companii-moldova-2026': '/business',
};
const locales = ['ro', 'ru', 'en'] as const;
const revisedSlugs = new Set(Object.keys(targets));
let validated = 0, edited = 0;
const titles = new Set<string>(), descriptions = new Set<string>();
for (const lang of locales) for (const a of articles[lang].filter(a => a.reviewStatus === 'approved')) {
  const key = lang + '/' + a.slug;
  const body = JSON.parse(readFileSync('src/data/article-content-published/' + key + '.json', 'utf8'));
  const route = new URL(localizedPath('/news/' + a.slug, lang), origin);
  assert.ok(paths.has(route.pathname), key + ' sitemap');
  const html = readFileSync('dist/_editorial/' + (lang === 'ro' ? '' : lang + '/') + a.slug + '.html', 'utf8');
  assert.ok(!titles.has(a.seo.title), key + ' unique SEO title');
  assert.ok(!descriptions.has(a.seo.description), key + ' unique description');
  titles.add(a.seo.title); descriptions.add(a.seo.description);
  // Internal editorial link targets should point straight at a canonical public URL,
  // including valid locale fallbacks and standalone landing pages.
  for (const m of body.content.matchAll(/href="(\/[^"]+)"/g)) {
    const path = new URL(m[1].replace(/&amp;/g, '&'), origin).pathname.replace(/\/$/, '') || '/';
    assert.ok(paths.has(path), key + ' points to non-canonical or absent sitemap route: ' + path);
  }
  if (revisedSlugs.has(a.slug)) {
    const destination = localizedPath(targets[a.slug], lang);
    const opening = body.content.split(/<h2\b/i)[0];
    assert.match(opening, /<p><strong>[^<]+/i, key + ' direct answer at the start');
    assert.ok(opening.includes('href="' + destination + '"'), key + ' early relevant next-step link');
    assert.equal(a.contentUpdatedAt || a.updatedAt, '2026-12-14', key + ' actual content update');
    assert.ok(html.includes('href="' + destination + '"'), key + ' rendered answer');
    assert.ok(html.includes('FAQPage'), key + ' visible FAQ schema');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, key + ' no hero duplication');
    assert.doesNotMatch(html,/\bINTACT\b|intact\.md\b|ИНТАКТ/,key);
    edited++;
  }
  validated++;
}
assert.equal(validated, 310, 'No approved articles added or withdrawn');
assert.equal(edited, 11, 'All three locales of PI, cyber and drone plus CMR and corporate RO');
assert.equal(paths.size, 390, 'No canonical sitemap URL added or withdrawn');
console.log(JSON.stringify({ result: 'PASS', approvedArticles: validated, editedVariants: edited, canonicalSitemapUrls: paths.size, uniqueTitles: titles.size, uniqueDescriptions: descriptions.size, nonCanonicalEditorialLinks: 0 }));
