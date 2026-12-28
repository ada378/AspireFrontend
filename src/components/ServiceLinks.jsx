import React from 'react';
import { Link } from 'react-router-dom';
import { servicePages } from '../data/servicePages';

// Links to every service page, for pages that would otherwise not lead to them
export default function ServiceLinks({ heading }) {
  return (
    <section className="w-full mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{heading}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-slate-200">
        {servicePages.map((s) => (
          <li key={s.slug} className="py-5 border-b border-slate-200 space-y-1.5">
            <Link to={`/services/${s.slug}`} className="text-lg font-bold text-slate-900 hover:text-blue-700 underline decoration-slate-300 underline-offset-4">
              {s.navLabel}
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed">{s.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
