import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { articles } from '../src/data/articleMetadata';
import { localizedPath } from '../src/utils/localizedRoutes';

const origin = 'https://www.ingbroker.md';
const locales = ['ro', 'ru', 'en'] as const;
const xml = readFileSync('dist/sitemap.xml', 'utf8');
const entries = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map(match => match[0]);
const articleEntries = entries.filter(entry => /<loc>[^<]*\/news\//.test(entry));
const approved = locales.flatMap(lang => articles[lang].filter(a => a.reviewStatus === 'approved').map(article => ({ lang, article })));
assert.equal(articleEntries.length, approved.length, 'Every approved article remains in sitemap');
const brand = /\bINTACT\b|\bIntact\s+Asigur\w*|ИНТАКТ/;
const domain = /(?:^|[^a-z0-9])intact\.md\b/i;
const absolute = (slug: string, lang: typeof locales[number]) => new URL(localizedPath('/news/' + slug, lang), origin).href;
const changed = new Set([
  'ro/asigurare-malpraxis-medical', 'ro/asigurare-eroare-omisiune', 'ro/asigurare-garantii-licitatie', 'ro/asigurare-bunuri-tranzit',
  'ru/asigurare-garantii-licitatie', 'ru/asigurare-bunuri-tranzit',
  'en/asigurare-eroare-omisiune', 'en/asigurare-garantii-licitatie', 'en/asigurare-bunuri-tranzit',
  'ru/asigurare-malpraxis-medical', 'en/asigurare-malpraxis-medical', 'ru/asigurare-eroare-omisiune',
  'en/asigurare-software-as-a-service', 'en/asigurare-raspundere-civila-it',
]);
const checked = new Set<string>();
for (const { lang, article } of approved) {
  const key = lang + '/' + article.slug;
  const url = absolute(article.slug, lang);
  const matches = articleEntries.filter(entry => entry.includes('<loc>' + url + '</loc>'));
  assert.equal(matches.length, 1, key + ' sitemap URL');
  const file = 'dist/_editorial/' + (lang === 'ro' ? '' : lang + '/') + article.slug + '.html';
  const html = readFileSync(file, 'utf8');
  assert.doesNotMatch(html, brand, key + ' rendered brand');
  assert.doesNotMatch(html, domain, key + ' rendered insurer URL');
  assert.ok(html.includes('<html lang="' + lang + '">'), key + ' language');
  assert.doesNotMatch(html, /<meta[^>]*name="robots"[^>]*noindex/i, key + ' indexable');
  const canonical = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)].map(x => new URL(x[1]).href);
  assert.deepEqual(canonical, [url], key + ' canonical');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, key + ' H1');
  const equivalents = locales.filter(locale => articles[locale].some(a => a.slug === article.slug && a.reviewStatus === 'approved'));
  if (equivalents.length === 3) {
    for (const locale of equivalents) {
      const target = absolute(article.slug, locale);
      assert.ok(matches[0].includes('hreflang="' + locale + '" href="' + target + '"'), key + ' sitemap hreflang ' + locale);
      assert.ok([...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/gi)].some(x => x[1] === locale && new URL(x[2]).href === target), key + ' HTML hreflang ' + locale);
    }
  }
  if (changed.has(key)) checked.add(key);
}
assert.deepEqual([...checked].sort(), [...changed].sort(), 'All corrected article variants remain published');
let scanned = 0;
for (const entry of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(?:html|js|json)$/i.test(entry.name)) continue;
  const path = entry.parentPath + '/' + entry.name;
  const content = readFileSync(path, 'utf8');
  assert.doesNotMatch(content, brand, path);
  assert.doesNotMatch(content, domain, path);
  scanned++;
}
console.log(JSON.stringify({ approvedArticleUrls: approved.length, totalSitemapUrls: entries.length, changedArticleVariants: checked.size, scannedBuiltFiles: scanned, excludedInsurer: 'PASS', canonical: 'PASS', hreflang: 'PASS', indexable: 'PASS' }));
