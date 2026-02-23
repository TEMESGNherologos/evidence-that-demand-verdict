import React from 'react';
import { Lightbulb, Target, Sparkles } from 'lucide-react';

export const ProphecyTracker = () => {
  const prophecies = [
    { source: 'Micah 5:2', event: 'Born in Bethlehem', status: 'Fulfilled' },
    { source: 'Isaiah 7:14', event: 'Born of a Virgin', status: 'Fulfilled' },
    { source: 'Zechariah 11:12', event: 'Betrayed for 30 Silver', status: 'Fulfilled' },
    { source: 'Psalm 22:16', event: 'Hands/Feet Pierced', status: 'Fulfilled' },
  ];

  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="space-y-2">
        <h2 className="serif text-2xl font-bold">Prophecy Tracker</h2>
        <p className="text-sm text-gray-500">Mathematical probability of fulfillment.</p>
      </header>

      <div className="bg-gray-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl">
        <Sparkles className="absolute -right-4 -top-4 text-white/10" size={100} />
        <h3 className="serif text-lg font-bold mb-2">The 1 in 10¹⁷ Odds</h3>
        <p className="text-xs opacity-70 leading-relaxed mb-4">
          The chance of just 8 prophecies being fulfilled in one person by coincidence is equivalent to covering the state of Texas 2 feet deep in silver dollars and finding one specific coin.
        </p>
        <div className="flex items-center gap-2">
          <Target className="text-[#D4AF37]" size={16} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Statistical Impossibility</span>
        </div>
      </div>

      <div className="space-y-4">
        {prophecies.map((p, i) => (
          <div key={i} className="flex gap-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <div className="shrink-0 w-10 h-10 bg-[#D4AF37]/5 rounded-full flex items-center justify-center text-[#D4AF37]">
              <Lightbulb size={20} />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase">{p.source}</span>
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{p.status}</span>
              </div>
              <h4 className="text-sm font-bold text-gray-800">{p.event}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};