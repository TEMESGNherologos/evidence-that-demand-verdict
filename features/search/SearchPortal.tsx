import React, { useState } from 'react';
import { Search, History, ArrowRight } from 'lucide-react';

export const SearchPortal = () => {
  const [query, setQuery] = useState('');
  const recent = ['Manuscript counts', 'Resurrection witnesses', 'Isaiah 53'];

  return (
    <div className="p-6 space-y-8 pb-24 h-full bg-white">
      <div className="relative">
        <input 
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find evidence..."
          className="w-full bg-gray-100 rounded-2xl py-5 px-6 pr-14 text-lg serif font-bold outline-none border-2 border-transparent focus:border-[#D4AF37]/30 transition-all"
        />
        <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <History size={16} />
          <h4 className="text-[10px] font-bold uppercase tracking-widest">Recent Searches</h4>
        </div>
        <div className="space-y-2">
          {recent.map((r, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group cursor-pointer hover:bg-white border border-transparent hover:border-gray-100 transition-all">
              <span className="text-sm text-gray-700">{r}</span>
              <ArrowRight size={14} className="text-gray-300 group-hover:text-[#D4AF37]" />
            </div>
          ))}
        </div>
      </section>

      <div className="p-10 text-center opacity-20 mt-10">
        <Search size={64} className="mx-auto mb-4" />
        <p className="serif text-xl">Enter a query to begin</p>
      </div>
    </div>
  );
};