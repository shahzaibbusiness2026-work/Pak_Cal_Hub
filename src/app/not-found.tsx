import type { Metadata } from 'next';
import SearchTrigger from '../components/layout/SearchTrigger';
import ToolList from '../components/ui/ToolList';
import { POPULAR_TOOLS } from '../lib/search';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="wrap py-14">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">This page does not exist</h1>
      <p className="mt-3 max-w-xl text-lg text-slate-700 dark:text-slate-300">It may have moved. Search for the calculator you need, or pick a popular one.</p>
      <SearchTrigger className="btn-primary mt-6">Search calculators</SearchTrigger>
      <div className="mt-10"><ToolList tools={POPULAR_TOOLS.slice(0, 6)} /></div>
    </div>
  );
}
