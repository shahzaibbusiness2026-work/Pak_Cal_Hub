/** Guards against the page-level SEO faults found in the December 2026 audit. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCalculatorBySlug } from '../lib/data/categories';
import { canonicalUrl, pageMetadata } from '../lib/site';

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
console.log('SEO regression checks passed.');
