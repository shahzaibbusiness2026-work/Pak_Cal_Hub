import React from 'react';
import Link from 'next/link';
import type { Post } from '../../lib/cms/posts';

export default function ArticlesSection({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="wrap">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Guides</h2>
      <ul className="mt-4 grid gap-x-10 border-t border-slate-200 dark:border-slate-800 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id} className="border-b border-slate-200 dark:border-slate-800">
            <Link href={`/blog/${post.slug}`} className="group block py-4">
              <h3 className="text-xl font-semibold text-emerald-900 group-hover:underline dark:text-emerald-300">{post.title}</h3>
              <p className="mt-1 line-clamp-2 text-[15px] text-slate-600 dark:text-slate-400">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
