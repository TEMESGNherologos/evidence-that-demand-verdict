import React from 'react';
import { History, FileText, Quote } from 'lucide-react';

export const HistoricalJesus = () => {
  const sources = [
    { name: 'Josephus', date: 'AD 93', snippet: 'A wise man, if it be lawful to call him a man...' },
    { name: 'Tacitus', date: 'AD 116', snippet: 'Christus, from whom the name had its origin, suffered the extreme penalty...' },
    { name: 'Pliny the Younger', date: 'AD 112', snippet: 'They were in the habit of meeting on a certain fixed day before it was light...' },
  ];

  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Historical Jesus</h2>
        <p className="text-sm text-gray-500">Extra-biblical evidence for Jesus' life and death.</p>
      </header>

      <div className="space-y-4">
        {sources.map((s, i) => (
          <div key={i} className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-[#D4AF37]">{s.name}</h4>
              <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">{s.date}</span>
            </div>
            <div className="flex gap-3">
              <Quote className="text-gray-200 shrink-0" size={16} />
              <p className="text-xs text-gray-600 italic leading-relaxed">"{s.snippet}"</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-[#D4AF37]/5 rounded-3xl border border-[#D4AF37]/10 flex gap-4">
        <History className="text-[#D4AF37]" size={24} />
        <div>
          <h4 className="text-sm font-bold text-gray-800">Conclusion</h4>
          <p className="text-xs text-gray-500 leading-relaxed mt-1">
            Even without the Bible, we could reconstruct the core facts of Jesus' life, crucifixion, and the spread of his movement from hostile Roman and Jewish sources.
          </p>
        </div>
      </div>
    </div>
  );
};