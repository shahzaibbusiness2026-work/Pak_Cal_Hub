import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES_DATA, getCategoryById } from '../../lib/data/categories-meta';
import { CATEGORY_SEO } from '../../lib/data/categories-seo';
import { applyToolOverride, isToolDisabled, parseCategoryOverrides, parseToolOverrides } from '../../lib/cms/overrides';
import { getSiteSettings } from '../../lib/cms/settings';
import { pageMetadata } from '../../lib/site';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ToolList from '../../components/ui/ToolList';

export const revalidate = 1800;

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES_DATA.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryById((await params).category);
  if (!category) return { title: 'Category not found' };
  return pageMetadata(`/${category.slug}`, CATEGORY_SEO[category.id]?.metaTitle ?? `${category.name} calculators`, category.description);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryById((await params).category);
  if (!category) notFound();

  const settings = await getSiteSettings();
  const toolOverrides = parseToolOverrides(settings);
  const categoryOverride = parseCategoryOverrides(settings).categories[category.id];
  const tools = category.tools
    .filter((tool) => !isToolDisabled(tool.id, toolOverrides))
    .map((tool) => applyToolOverride(tool, toolOverrides));

  return (
    <div className="wrap py-6 sm:py-8">
      <Breadcrumb items={[{ label: category.name, href: `/${category.slug}` }]} />
      <header className="mb-8 mt-5 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          {categoryOverride?.name?.trim() || CATEGORY_SEO[category.id]?.heading || category.name}
        </h1>
        <p className="mt-3 text-lg text-slate-700 dark:text-slate-300">{categoryOverride?.description?.trim() || category.description}</p>
      </header>
      <ToolList tools={tools} />
    </div>
  );
}
