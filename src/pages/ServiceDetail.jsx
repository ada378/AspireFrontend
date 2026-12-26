import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { getServicePage, servicePages } from '../data/servicePages';
import { blogPosts } from '../data/blogPosts';
import NotFound from './NotFound';

const wrap = 'w-full mx-auto px-4 sm:px-6 lg:px-10';

export default function ServiceDetail() {
  const { slug } = useParams();
  const page = getServicePage(slug);
  if (!page) return <NotFound />;

  return (
    <div className="space-y-16 py-10 pb-24 bg-white">
      <section className={`${wrap} space-y-6`}>
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600 flex flex-wrap gap-2">
          <Link to="/" className="hover:text-brand-blue">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services" className="hover:text-brand-blue">Services</Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-semibold">{page.navLabel}</span>
        </nav>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl">{page.h1}</h1>
        {page.intro.map((p) => (
          <p key={p} className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl">{p}</p>
        ))}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/contact"
            className="px-6 py-4 rounded-xl bg-brand-blue hover:bg-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2"
          >
            Get Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`tel:${companyInfo.phoneClean}`}
            className="px-6 py-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-emerald-600" /> {companyInfo.phone}
          </a>
        </div>
      </section>

      <section className={`${wrap} space-y-8`}>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{page.pricesHeading || `${page.navLabel} prices`}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {page.items.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-card">
              <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.title}</h3>
              <p className="text-base font-extrabold text-emerald-800">{item.price}</p>
              {item.duration && <p className="text-sm text-slate-600">Timeline: {item.duration}</p>}
              <ul className="space-y-2 pt-3 border-t border-slate-100">
                {item.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {page.sections?.map((s) => (
        <section key={s.heading} className={`${wrap} space-y-5`}>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{s.heading}</h2>
          {s.text && <p className="text-slate-600 leading-relaxed max-w-3xl">{s.text}</p>}
          {s.points && (
            <dl className="max-w-4xl divide-y divide-slate-200 border-y border-slate-200">
              {s.points.map(([term, detail]) => (
                <div key={term} className="py-4 grid gap-1 md:grid-cols-[220px_1fr] md:gap-6">
                  <dt className="font-bold text-slate-900">{term}</dt>
                  <dd className="text-slate-600 leading-relaxed">{detail}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      ))}

      <section className={`${wrap} space-y-6`}>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Common questions</h2>
        <div className="max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {page.faqs.map((f) => (
            <div key={f.q} className="py-5 space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">{f.q}</h3>
              <p className="text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        {blogPosts.filter((p) => p.relatedService === page.slug).map((p) => (
          <p key={p.slug} className="text-slate-600">
            Guide:{' '}
            <Link to={`/blog/${p.slug}`} className="text-blue-700 font-semibold underline underline-offset-2">{p.title}</Link>
          </p>
        ))}
      </section>

      <section className={`${wrap} space-y-6`}>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Visit us in Lucknow</h2>
        <p className="text-slate-600 max-w-3xl">
          {companyInfo.address}. We are open Monday to Saturday, 9:30 AM to 7:30 PM.
        </p>
        <div className="flex flex-wrap gap-3">
          {servicePages.filter((s) => s.slug !== page.slug).map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-sm font-bold hover:border-brand-blue hover:text-brand-blue"
            >
              {s.navLabel}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
