/**
 * Single source of truth for the site's public identity and base URL.
 * All canonical URLs, OpenGraph URLs, JSON-LD `url` fields, sitemap and robots
 * entries must derive from SITE_URL — never hardcode a domain in a page.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || 'https://pak-cal-hub.vercel.app'
).replace(/\/$/, '');

export const SITE_NAME = 'Pak Calc Hub';
export const SITE_FULL_NAME = 'Pakistan Calculator Hub';

/** Build an absolute canonical URL from a site-relative path. */
export function canonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

/**
 * Canonical + OpenGraph metadata for a page. Spread this into `metadata` so a
 * page can never inherit another page's canonical or share URL.
 */
export function pageMetadata(path: string, title: string, description: string) {
  const url = canonicalUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website' as const,
      siteName: SITE_FULL_NAME,
      locale: 'en_PK',
      url,
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}
