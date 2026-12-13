import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { articles } from '../src/data/articles';

const slug = 'asigurare-energie-regenerabila-moldova';
const canonical = articles.ro.find(a => a.slug === slug)!;
const generated = JSON.parse(readFileSync('src/data/article-content-published/ro/' + slug + '.json', 'utf8'));
assert.equal(generated.content, canonical.content, 'Generated HTML must derive from preserved editorial source');
assert.equal(generated.updatedAt, canonical.updatedAt);
assert.equal(generated.updatedAt, '2026-11-30');
const html = readFileSync('dist/_editorial/' + slug + '.html', 'utf8');
for (const title of [
  'Biomasă: instalație, combustibil și continuitate',
  'Biogaz: digestor, gaz și conversie în energie',
  'Hidro micro-centrale: captare, turbinare și regim hidrologic',
]) {
  assert.ok(canonical.content.includes('<h2>' + title + '</h2>'), title + ' canonical source');
  assert.ok(html.includes(title), title + ' rendered');
}
assert.match(generated.seo.keywords, /biomasă, biogaz, micro-hidrocentrală Moldova/);
const xml = readFileSync('dist/sitemap.xml', 'utf8');
const entry = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].find(m => m[0].includes('/news/' + slug + '</loc>'));
assert.ok(entry?.[0].includes('<lastmod>2026-11-30</lastmod>'));
console.log('PASS: biomass, biogas and micro-hydro preserved at build; SEO keywords and lastmod retained');
