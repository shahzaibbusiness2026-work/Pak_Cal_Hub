/**
 * Single source of truth for the site's public identity and base URL.
 * All canonical URLs, OpenGraph URLs, JSON-LD `url` fields, sitemap and robots
 * entries must derive from SITE_URL — never hardcode a domain in a page.
 */
const DEFAULT_SITE_URL = 'https://pak-cal-hub.vercel.app';

/** A blank or malformed setting must never break the build, so fall back instead. */
export function resolveSiteUrl(value: string | undefined): string {
  const raw = (value || '').trim();
  if (!raw) return DEFAULT_SITE_URL;
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_APP_URL);

export const SITE_NAME = 'Pak Calc Hub';
export const SITE_FULL_NAME = 'Pakistan Calculator Hub';
export const SITE_AUTHOR = 'Shah Zaib';
/** Public contact address. Change it here and every page follows. */
export const CONTACT_EMAIL = 'shahzaibbusiness2026@gmail.com';

/** Structured data for the person behind the site. */
export const authorSchema = () => ({ '@type': 'Person', name: SITE_AUTHOR, url: canonicalUrl('/about') });

export const SHARE_IMAGE = '/opengraph-image';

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
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
