/** Guards against the page-level SEO faults found in the December 2026 audit. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCalculatorBySlug } from '../lib/data/categories';
import { canonicalUrl, pageMetadata, resolveSiteUrl } from '../lib/site';
import { ALL_CALCULATORS, CATEGORIES_DATA } from '../lib/data/categories-meta';
import { CATEGORY_SEO } from '../lib/data/categories-seo';
import { TOOL_SEO } from '../lib/data/tool-seo';
import { computeSalariedTax } from '../lib/calculators/take-home';
import { changeUniversity } from '../lib/data/universities-data';
import { searchTools } from '../lib/search';

function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? filesIn(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : []
  );
}

for (const file of [...filesIn('src/app'), ...filesIn('src/components')]) {
  const source = readFileSync(file, 'utf8');
  assert(!/'[^'\n`]*\$\{[^'\n`]*'/.test(source.replace(/`[^`]*`/g, '``')), `${file}: template placeholder inside a normal quoted string`);
  for (const [, slug] of Array.from(source.matchAll(/<DynamicCalculator slug="([^"]+)"/g))) {
    assert(getCalculatorBySlug(slug), `${file}: unknown calculator slug "${slug}"`);
  }
  // Internal links to calculators must point at a real tool.
  for (const [, category, slug] of Array.from(source.matchAll(/href[=:] ?["']\/([a-z-]+)\/([a-z-]+)["']/g))) {
    if (category === 'admin' || category === 'api') continue;
    const tool = getCalculatorBySlug(slug);
    assert(tool && tool.category === category, `${file}: broken internal link /${category}/${slug}`);
  }
}

for (const entry of readdirSync('src/app', { withFileTypes: true })) {
  const page = join('src/app', entry.name, 'page.tsx');
  if (!entry.isDirectory() || entry.name.startsWith('[') || ['admin', 'blog'].includes(entry.name) || !existsSync(page)) continue;
  assert(readFileSync(page, 'utf8').includes(`'/${entry.name}'`), `${page}: does not declare its own canonical path`);
}

const meta = pageMetadata('/about', 'About', 'x');
assert.equal(meta.alternates.canonical, canonicalUrl('/about'));
assert.equal(meta.openGraph.url, canonicalUrl('/about'));

// Every tool and category has its own search title, description, keywords and explanation.
const BRAND_LENGTH = ' | Pak Calc Hub'.length;
const entries = [...ALL_CALCULATORS.map((t) => ({ id: t.id, seo: TOOL_SEO[t.id] })), ...CATEGORIES_DATA.map((c) => ({ id: c.id, seo: CATEGORY_SEO[c.id] }))];
const titles = new Set<string>();
for (const { id, seo } of entries) {
  assert(seo, `${id}: no search content`);
  const description = 'metaDescription' in seo ? seo.metaDescription : seo.description;
  assert(seo.metaTitle.length + BRAND_LENGTH <= 65, `${id}: title is ${seo.metaTitle.length + BRAND_LENGTH} characters`);
  assert(description.length >= 70 && description.length <= 160, `${id}: description is ${description.length} characters`);
  assert(!titles.has(seo.metaTitle), `${id}: duplicate title`);
  titles.add(seo.metaTitle);
  if ('keywords' in seo) assert(seo.keywords.length >= 4 && seo.how, `${id}: needs short and long-tail keywords and an explanation`);
}
assert.equal(Object.keys(TOOL_SEO).length, ALL_CALCULATORS.length, 'search content for a tool that does not exist');

// A bad address setting must not break the build.
for (const bad of [undefined, '', '  ', 'https://', 'not a url']) assert.equal(resolveSiteUrl(bad), 'https://pak-cal-hub.vercel.app');
assert.equal(resolveSiteUrl('pakcalchub.com/'), 'https://pakcalchub.com');

assert.equal(computeSalariedTax(600000), 0);
assert.equal(computeSalariedTax(1200000), 6000);
assert.equal(computeSalariedTax(8000000), 1774000);

const moved = changeUniversity({ fscObtained: 990, fscTotal: 1100, testObtained: 144, testTotal: 180 }, 'nust-net');
assert.deepEqual([moved.fscObtained, moved.fscTotal, moved.testObtained, moved.testTotal], [468, 520, 160, 200]);

assert.equal(searchTools('zakat')[0].id, 'zakat-calculator');
assert.equal(searchTools('bijli bill')[0].id, 'electricity-bill-calculator');
assert.equal(searchTools('zzzz').length, 0);

console.log('SEO regression checks passed.');
