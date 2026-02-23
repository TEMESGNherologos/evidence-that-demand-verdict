import React from 'react';
import { ChevronRight, Star, ArrowRight } from 'lucide-react';
import { PageID } from '../../index';

export const HomeView = ({ setPage }: { setPage: (p: PageID) => void }) => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="space-y-2">
        <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/5 px-2 py-1 rounded">Volume I & II</span>
        <h1 className="serif text-3xl font-bold leading-tight">Evidence That Demands a Verdict</h1>
        <p className="text-sm text-gray-500 leading-relaxed italic">Historical Notes for the Christian Faith</p>
      </header>

      <section className="bg-white border border-[#D4AF37]/10 rounded-3xl p-6 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Star size={100} fill="#D4AF37" />
        </div>
        <h3 className="serif text-lg font-bold mb-3 flex items-center gap-2 text-gray-800">
          <Star size={18} className="text-[#D4AF37]" /> Featured Thesis
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          "The historical reliability of the New Testament is superior to any other ancient document. If we reject it, we must reject all history."
        </p>
        <button 
          onClick={() => setPage('manuscripts')}
          className="w-full py-4 gold-gradient rounded-xl text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 active:scale-95 transition-transform"
        >
          Explore the Lab <ArrowRight size={16} />
        </button>
      </section>

      <div className="grid grid-cols-2 gap-4">
        {[
          { id: 'resurrection', label: 'Empty Tomb', color: 'bg-emerald-50 text-emerald-600' },
          { id: 'prophecy', label: 'Prophecy', color: 'bg-blue-50 text-blue-600' },
          { id: 'archaeology', label: 'Dig Sites', color: 'bg-orange-50 text-orange-600' },
          { id: 'legal', label: 'Legal Case', color: 'bg-purple-50 text-purple-600' },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setPage(item.id as PageID)}
            className={`p-6 rounded-2xl flex flex-col gap-3 text-left transition-all active:scale-95 ${item.color}`}
          >
            <span className="text-xs font-bold uppercase tracking-tight opacity-70">Focus</span>
            <span className="text-sm font-bold">{item.label}</span>
          </button>
        ))}
      </div>

      <section className="space-y-4">
        <h3 className="serif text-lg font-bold px-1">Curated Directories</h3>
        <div className="space-y-3">
          {[
            { id: 'unique-bible', title: 'The Unique Bible', desc: 'Why this book stands alone.' },
            { id: 'canon', title: 'Canon & Councils', desc: 'How we got our Bible.' },
            { id: 'jesus', title: 'Historical Jesus', desc: 'Extra-biblical sources.' }
          ].map((dir) => (
            <div 
              key={dir.id}
              onClick={() => setPage(dir.id as PageID)}
              className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="w-1.5 h-10 gold-gradient rounded-full" />
              <div className="flex-1">
                <h4 className="text-sm font-bold text-gray-800">{dir.title}</h4>
                <p className="text-[11px] text-gray-400">{dir.desc}</p>
              </div>
              <ChevronRight className="text-gray-300" size={18} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};