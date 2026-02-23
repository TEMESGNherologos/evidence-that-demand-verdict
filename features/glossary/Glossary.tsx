import React, { useState } from 'react';
import { Book, Search } from 'lucide-react';

export const Glossary = () => {
  const terms = [
    { term: 'Apostolicity', def: 'Having its origin in an apostle of Jesus.' },
    { term: 'Apologetics', def: 'A reasoned defense of the faith (from 1 Peter 3:15).' },
    { term: 'Bibliographical Test', def: 'An examination of textual transmission and manuscript counts.' },
    { term: 'Canon', def: 'The official list of inspired books recognized by the church.' },
    { term: 'Inerrancy', def: 'The belief that scripture is without error in its original form.' },
    { term: 'Skepticism', def: 'The practice of doubting or questioning particular claims.' },
  ];

  const [query, setQuery] = useState('');

  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Glossary</h2>
        <p className="text-sm text-gray-500">Master the language of the investigation.</p>
      </header>

      <div className="relative">
        <input 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms..."
          className="w-full bg-gray-100 rounded-full py-3 px-6 pr-12 text-sm outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
        />
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
      </div>

      <div className="space-y-4">
        {terms.filter(t => t.term.toLowerCase().includes(query.toLowerCase())).map((t, i) => (
          <div key={i} className="bg-white border-b border-gray-50 py-4 space-y-1">
            <h4 className="font-bold text-gray-800 text-sm">{t.term}</h4>
            <p className="text-xs text-gray-500 leading-relaxed">{t.def}</p>
          </div>
        ))}
      </div>
    </div>
  );
};