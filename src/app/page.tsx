import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ALL_CALCULATORS, CATEGORIES_DATA } from '../lib/data/categories-meta';
import { applyToolOverride, isToolDisabled, parseCategoryOverrides, parseToolOverrides } from '../lib/cms/overrides';
import { listPosts } from '../lib/cms/posts';
import { getSiteSettings } from '../lib/cms/settings';
import { POPULAR_TOOLS } from '../lib/search';
import { pageMetadata, SITE_NAME } from '../lib/site';
import SearchTrigger from '../components/layout/SearchTrigger';
import ArticlesSection from '../components/ui/ArticlesSection';
import { CategoryIcon } from '../components/ui/categoryIcons';
import LiveRatesStrip from '../components/ui/LiveRatesStrip';
import TakeHomePay from '../components/ui/TakeHomePay';

export const revalidate = 300; // pick up newly published guides

const TITLE = 'Pakistan Calculators: Salary, Tax, Bills & Zakat';

export const metadata: Metadata = {
  ...pageMetadata('/', TITLE, 'Free Pakistan calculators for income tax, BPS salary, pension, electricity bills, MDCAT aggregate, zakat and land area, with sources and dates shown.'),
  title: { absolute: `${TITLE} | ${SITE_NAME}` },
};

const HERO_TITLE = 'Pakistan calculators for salary, tax, bills and zakat';
const HERO_TEXT = `${ALL_CALCULATORS.length} free tools that use current Pakistani rates. Start with your salary, or search for what you need.`;

export default async function HomePage() {
  const settings = await getSiteSettings();
  const { posts } = await listPosts({ status: 'published', limit: 6 });
  const toolOverrides = parseToolOverrides(settings);
  const categoryOverrides = parseCategoryOverrides(settings);

  // The old default heading was a brand name, not a description, so it no longer overrides the hero.
  const customTitle = [settings.hero_title, settings.hero_accent].filter(Boolean).join(' ').trim();
  const isCustom = customTitle && !/^pak(istan)? calc(ulator)?( hub)?$/i.test(customTitle);
  const customText = String(settings.hero_subtitle ?? '').trim();

  const categories = CATEGORIES_DATA.map((category) => ({
    ...category,
    name: categoryOverrides.categories[category.id]?.name?.trim() || category.name,
    tools: category.tools.filter((tool) => !isToolDisabled(tool.id, toolOverrides)).map((tool) => applyToolOverride(tool, toolOverrides)),
  }));
  const popular = POPULAR_TOOLS.filter((tool) => !isToolDisabled(tool.id, toolOverrides)).map((tool) => applyToolOverride(tool, toolOverrides));

  return (
    <>
      <section className="bg-emerald-900 text-white dark:bg-emerald-950">
        <div className="wrap grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] sm:text-6xl">{isCustom ? customTitle : HERO_TITLE}</h1>
            <p className="mt-4 max-w-lg text-lg text-emerald-100">{isCustom && customText ? customText : HERO_TEXT}</p>
            <SearchTrigger className="mt-7 flex h-14 w-full max-w-lg items-center gap-3 rounded-lg border border-white/40 px-4 text-left text-lg text-emerald-50 transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-gold-300">
              Search all calculators
            </SearchTrigger>
          </div>
          <TakeHomePay />
        </div>
      </section>

      <LiveRatesStrip />

      <section className="wrap pt-14">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Popular calculators</h2>
        <ul className="mt-4 grid border-t border-slate-200 dark:border-slate-800 sm:grid-cols-2 sm:gap-x-10">
          {popular.map((tool) => (
            <li key={tool.id} className="border-b border-slate-200 dark:border-slate-800">
              <Link href={`/${tool.category}/${tool.slug}`} className="flex min-h-[56px] items-center py-2.5 text-xl font-semibold text-emerald-900 hover:underline dark:text-emerald-300">
                {tool.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="all-tools" className="wrap scroll-mt-20 pt-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">All calculators</h2>
        <div className="mt-6 gap-x-10 sm:columns-2 lg:columns-3">
          {categories.map((category) => (
            <div key={category.id} className="mb-9 break-inside-avoid">
              <h3 className="border-b-2 border-emerald-900 pb-2 dark:border-emerald-400">
                <Link href={`/${category.slug}`} className="flex items-center gap-2.5 text-xl font-semibold text-slate-900 hover:underline dark:text-white">
                  <CategoryIcon icon={category.icon} className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
                  {category.name}
                </Link>
              </h3>
              <ul className="mt-1.5">
                {category.tools.map((tool) => (
                  <li key={tool.id}>
                    <Link href={`/${tool.category}/${tool.slug}`} className="block py-1.5 text-slate-700 hover:text-emerald-800 hover:underline dark:text-slate-300 dark:hover:text-emerald-300">
                      {tool.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10"><ArticlesSection posts={posts} /></div>
    </>
  );
}
