import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site';
import { CATEGORIES_DATA, ALL_CALCULATORS } from '../lib/data/categories-meta';
import { listPosts } from '../lib/cms/posts';

export const revalidate = 3600; // list newly published guides without a redeploy

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  // lastModified is only set where a real edit date exists (blog posts). A build
  // timestamp on every URL teaches Google to ignore the field.

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // SEO landing pages (top-level calculator pages)
  const landingSlugs = [
    'government-salary-calculator-2026',
    'punjab-government-salary-calculator',
    'sindh-government-salary-calculator',
    'pension-calculator-pakistan',
    'electricity-bill-calculator-lesco',
    'fuel-cost-calculator-pakistan',
    'gold-rate-calculator-pakistan',
  ];
  for (const slug of landingSlugs) {
    staticPages.push({ url: `${base}/${slug}`, changeFrequency: 'weekly', priority: 0.9 });
  }

  // Category + calculator pages
  for (const cat of CATEGORIES_DATA) {
    staticPages.push({
      url: `${base}/${cat.slug}`,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }
  for (const calc of ALL_CALCULATORS) {
    staticPages.push({
      url: `${base}/${calc.category}/${calc.slug}`,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  // Published CMS posts (best-effort; empty when Supabase is unconnected)
  try {
    const { posts } = await listPosts({ status: 'published', limit: 500 });
    if (posts.length > 0) {
      staticPages.push({ url: `${base}/blog`, changeFrequency: 'daily', priority: 0.8 });
    }
    for (const post of posts.filter((p) => !p.noindex)) {
      staticPages.push({
        url: `${base}/blog/${post.slug}`,
        lastModified: post.updated_at ? new Date(post.updated_at) : undefined,
        changeFrequency: 'weekly',
        priority: 0.6,
      });
    }
  } catch {
    // Supabase unconfigured — sitemap still serves without post URLs.
  }

  return staticPages;
}
