import React from 'react';
import { FileText, Globe, RefreshCcw, Layers } from 'lucide-react';

export const UniqueBible = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="space-y-2">
        <h2 className="serif text-2xl font-bold">The Unique Bible</h2>
        <p className="text-sm text-gray-500">Unique in continuity, circulation, and translation.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {[
          { icon: <Layers className="text-[#D4AF37]" />, title: "Unity of Theme", desc: "Written over 1,500 years by 40+ authors from all walks of life, yet one unified message." },
          { icon: <Globe className="text-[#D4AF37]" />, title: "Massive Circulation", desc: "The most translated and read book in human history." },
          { icon: <RefreshCcw className="text-[#D4AF37]" />, title: "Survival", desc: "Surviving bans, burnings, and intense criticism for millennia." },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex gap-6">
            <div className="shrink-0">{item.icon}</div>
            <div className="space-y-2">
              <h4 className="font-bold text-gray-800">{item.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};