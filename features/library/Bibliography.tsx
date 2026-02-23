import React from 'react';
import { List, FileText, Share2 } from 'lucide-react';

const SOURCES = [
  { author: 'McDowell, Josh', title: 'Evidence That Demands a Verdict', year: '2017' },
  { author: 'Bruce, F.F.', title: 'The New Testament Documents', year: '1943' },
  { author: 'Josephus, Flavius', title: 'Antiquities of the Jews', year: 'AD 93' },
  { author: 'Habermas, Gary', title: 'The Case for the Resurrection', year: '2004' },
];

export const Bibliography = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Library & Sources</h2>
        <p className="text-sm text-gray-500">Every claim backed by peer-reviewed history.</p>
      </header>

      <div className="space-y-4">
        {SOURCES.map((source, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 flex gap-4 items-start group">
            <div className="p-3 bg-gray-50 rounded-xl text-gray-400 group-hover:text-[#D4AF37] transition-colors">
              <FileText size={20} />
            </div>
            <div className="flex-1 space-y-1">
              <h5 className="text-sm font-bold text-gray-800 italic">"{source.title}"</h5>
              <p className="text-xs text-gray-500">{source.author}, {source.year}</p>
            </div>
            <button className="text-gray-300 p-2"><Share2 size={16} /></button>
          </div>
        ))}
      </div>

      <div className="p-6 border-2 border-dashed border-[#D4AF37]/20 rounded-3xl text-center">
        <p className="text-xs text-gray-400 font-medium italic">
          Total of 2,300+ primary citations across both volumes.
        </p>
      </div>
    </div>
  );
};