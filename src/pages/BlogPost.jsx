import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatDate, getBlogPost } from '../data/blogPosts';
import NotFound from './NotFound';

const text = 'text-slate-700 text-base sm:text-lg leading-relaxed';

function Block({ block }) {
  if (block.h) return <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 pt-6">{block.h}</h2>;
  if (block.p) {
    return (
      <p className={text}>
        {block.p.map((part) =>
          typeof part === 'string' ? (
            part
          ) : (
            <Link key={part.to} to={part.to} className="text-blue-700 font-semibold underline underline-offset-2">
              {part.text}
            </Link>
          )
        )}
      </p>
    );
  }
  if (block.list) {
    return (
      <ul className={`${text} list-disc pl-6 space-y-3`}>
        {block.list.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }
  const { head, rows } = block.table;
  return (
    <>
      {/* Phones: one block per row, so the price is never off screen */}
      <div className="sm:hidden divide-y divide-slate-200 border-y border-slate-200">
        {rows.map((row) => (
          <dl key={row[0]} className="py-4 space-y-1.5 text-base">
            {row.map((cell, i) => (
              <div key={head[i]} className="grid grid-cols-[130px_1fr] gap-3">
                <dt className="text-slate-600">{head[i]}</dt>
                <dd className="text-slate-900 font-semibold">{cell}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
      <table className="hidden sm:table w-full text-left text-base">
        <thead>
          <tr className="border-b-2 border-slate-300 text-slate-900">
            {head.map((h) => <th key={h} scope="col" className="py-3 pr-4 font-bold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-slate-200 text-slate-700 align-top">
              {row.map((cell, i) => <td key={head[i]} className="py-3 pr-4">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPost(slug);
  if (!post) return <NotFound />;

  return (
    <div className="bg-white">
    <article className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 pb-24 space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-600 flex flex-wrap gap-2">
        <Link to="/" className="hover:text-brand-blue">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/blog" className="hover:text-brand-blue">Blog</Link>
      </nav>
      <header className="space-y-4 pb-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">{post.title}</h1>
        <p className="text-sm text-slate-600">
          Aspire MediaTech Solutions, <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </header>
      {post.blocks.map((b, i) => <Block key={i} block={b} />)}
      <div className="pt-6 flex flex-col sm:flex-row gap-3">
        <Link
          to={`/services/${post.relatedService}`}
          className="px-6 py-4 rounded-xl bg-brand-blue hover:bg-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2"
        >
          {post.relatedText} <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/contact"
          className="px-6 py-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm flex items-center justify-center"
        >
          Ask for a quote
        </Link>
      </div>
    </article>
    </div>
  );
}
