import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts, formatDate } from '../data/blogPosts';

export default function Blog() {
  return (
    <div className="bg-white">
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 pb-24 space-y-10">
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Website and marketing guides for Lucknow businesses
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Plain answers to the questions business owners ask us about websites, SEO, ads and video.
        </p>
      </header>
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {blogPosts.map((p) => (
          <article key={p.slug} className="py-8 space-y-3">
            <time dateTime={p.date} className="text-sm text-slate-600">{formatDate(p.date)}</time>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              <Link to={`/blog/${p.slug}`} className="hover:text-brand-blue">{p.title}</Link>
            </h2>
            <p className="text-slate-600 leading-relaxed">{p.description}</p>
          </article>
        ))}
      </div>
    </div>
    </div>
  );
}
