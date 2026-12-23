import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import ThemeRegistry from '../components/ui/ThemeRegistry';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Analytics from '../components/ui/Analytics';
import { authorSchema, SITE_AUTHOR, SITE_URL, SITE_NAME, SITE_FULL_NAME } from '../lib/site';
import { getSiteSettings } from '../lib/cms/settings';
import { Megaphone } from 'lucide-react';

const sansFont = localFont({ src: '../fonts/Figtree.woff2', weight: '300 900', variable: '--font-sans', display: 'swap' });
const displayFont = localFont({ src: '../fonts/AnekLatin.woff2', weight: '100 800', variable: '--font-display', display: 'swap' });

// Set the theme before first paint so dark-mode visitors never see a white flash.
const THEME_SCRIPT = `try{var t=localStorage.getItem('pak-calc-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Pakistan Calculators | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Free Pakistan calculators for income tax, BPS salary, pension, electricity bills, MDCAT aggregate, zakat and land area, with sources and dates shown.',
  authors: [{ name: SITE_AUTHOR }],
  openGraph: { type: 'website', siteName: SITE_FULL_NAME, locale: 'en_PK' },
  twitter: { card: 'summary_large_image' },
  // No canonical here: child pages would inherit it and point at the homepage.
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const announcementOn =
    (settings.announcement_enabled === true || settings.announcement_enabled === 'true') &&
    typeof settings.announcement_text === 'string' &&
    settings.announcement_text.trim().length > 0;
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_FULL_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    description:
      'Free calculators for Pakistan: salary, tax, electricity bills, solar, zakat, pension and more.',
    inLanguage: 'en-PK',
    author: authorSchema(),
  };
  return (
    <html lang="en-PK" suppressHydrationWarning className={`${sansFont.variable} ${displayFont.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Analytics />
        <ThemeRegistry>
          {announcementOn && (
            <div className="print-hide bg-emerald-900 px-4 py-2 text-center text-sm font-medium text-white">
              <span className="inline-flex items-center gap-2">
                <Megaphone className="h-4 w-4 shrink-0" />
                {settings.announcement_text}
              </span>
            </div>
          )}
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-slate-900">Skip to content</a>
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </ThemeRegistry>
      </body>
    </html>
  );
}
