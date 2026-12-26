import React from 'react';
import { companyInfo } from '../data/companyInfo';

// Shown when a form could not be saved, so the enquiry is not lost.
// `details` is a list of [label, value] pairs to pre-fill in WhatsApp.
export default function FormError({ details }) {
  const text = ['Hello Aspire MediaTech, I have an enquiry.', ...details.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n');
  const number = companyInfo.phoneClean.replace(/\D/g, '');

  return (
    <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-300 text-sm text-red-900 space-y-3">
      <p>We could not send your enquiry. Please send it on WhatsApp or call us.</p>
      <div className="flex flex-wrap gap-2">
        <a
          href={`https://wa.me/${number}?text=${encodeURIComponent(text)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
        >
          Send on WhatsApp
        </a>
        <a href={`tel:${companyInfo.phoneClean}`} className="px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold">
          Call {companyInfo.phone}
        </a>
      </div>
    </div>
  );
}
