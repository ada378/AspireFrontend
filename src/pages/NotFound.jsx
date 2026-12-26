import React from 'react';
import { Link } from 'react-router-dom';
import { servicePages } from '../data/servicePages';

export default function NotFound() {
  return (
    <section className="w-full mx-auto px-4 sm:px-6 lg:px-10 py-24 text-center space-y-6 bg-white">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Page not found</h1>
      <p className="text-slate-600 max-w-xl mx-auto">
        This page does not exist or has moved. Try one of these instead.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="px-5 py-3 rounded-xl bg-brand-blue text-white font-bold text-sm">Home</Link>
        {servicePages.map((s) => (
          <Link
            key={s.slug}
            to={`/services/${s.slug}`}
            className="px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-sm hover:border-brand-blue"
          >
            {s.navLabel}
          </Link>
        ))}
      </div>
    </section>
  );
}
