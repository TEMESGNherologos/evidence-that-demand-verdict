import React from 'react';
import { List, CheckCircle2, ShieldCheck } from 'lucide-react';

export const CanonHistory = () => {
  const criteria = [
    { title: 'Apostolicity', desc: 'Written by an apostle or someone close to them.' },
    { title: 'Orthodoxy', desc: 'Consistently teaching the established faith.' },
    { title: 'Catholicty', desc: 'Widely used by the early universal church.' },
  ];

  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Canon & Councils</h2>
        <p className="text-sm text-gray-500">How the early church recognized inspired scripture.</p>
      </header>

      <section className="space-y-4">
        <h3 className="serif text-lg font-bold">The Three-Fold Test</h3>
        {criteria.map((c, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 flex gap-4">
            <div className="shrink-0 text-[#D4AF37]"><ShieldCheck size={24} /></div>
            <div>
              <h4 className="text-sm font-bold text-gray-800">{c.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{c.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl space-y-2">
        <h4 className="text-sm font-bold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 size={16} /> Canon vs List
        </h4>
        <p className="text-xs text-emerald-700 leading-relaxed">
          The church did not "create" the canon; it recognized the books that were already recognized as authoritative by the early believers.
        </p>
      </div>
    </div>
  );
};