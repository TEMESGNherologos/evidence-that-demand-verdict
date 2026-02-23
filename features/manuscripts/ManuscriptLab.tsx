import React from 'react';
import { Scroll, BarChart, Info } from 'lucide-react';

const DATA = [
  { name: 'New Testament', copies: 24000, gap: '25 yrs', date: 'AD 50-100' },
  { name: 'Iliad', copies: 1757, gap: '400 yrs', date: '800 BC' },
  { name: 'Sophocles', copies: 193, gap: '1400 yrs', date: '496 BC' },
  { name: 'Aristotle', copies: 49, gap: '1400 yrs', date: '384 BC' },
];

export const ManuscriptLab = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="space-y-2">
        <h2 className="serif text-2xl font-bold">Bibliographical Test</h2>
        <p className="text-sm text-gray-500">Evaluating the authenticity of the text through physical evidence.</p>
      </header>

      <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 p-5 rounded-3xl flex gap-4 items-center">
        <Scroll className="text-[#D4AF37] shrink-0" size={32} />
        <p className="text-[11px] font-medium text-[#D4AF37] leading-relaxed">
          The New Testament has survived with greater accuracy and in more copies than any other ancient work.
        </p>
      </div>

      <div className="space-y-4">
        {DATA.map((item) => (
          <div key={item.name} className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-gray-800">{item.name}</h4>
              <span className="text-[10px] font-bold text-[#D4AF37] uppercase bg-[#D4AF37]/10 px-2 py-1 rounded">
                {item.date}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold text-gray-400">Copies</span>
                <p className="text-lg font-bold text-gray-800">{item.copies.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold text-gray-400">Time Gap</span>
                <p className="text-lg font-bold text-gray-800">{item.gap}</p>
              </div>
            </div>

            <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
              <div 
                className="h-full gold-gradient transition-all duration-1000"
                style={{ width: `${Math.min(100, (item.copies / 24000) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-gray-900 rounded-3xl text-white shadow-xl">
        <div className="flex gap-4 mb-4">
          <BarChart className="text-[#D4AF37]" size={24} />
          <h4 className="font-bold">Summary Conclusion</h4>
        </div>
        <p className="text-xs opacity-70 leading-relaxed">
          Statistically, the time interval between the original and the earliest extant copy is virtually zero for the New Testament when compared to the 1,000+ year gaps of classical authors.
        </p>
      </div>
    </div>
  );
};