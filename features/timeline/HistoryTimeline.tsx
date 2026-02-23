import React from 'react';
import { Clock, History } from 'lucide-react';

const EVENTS = [
  { year: '4000 BC', title: 'Creation / Early Civilizations', type: 'Biblical' },
  { year: '2000 BC', title: 'Abrahamic Covenant', type: 'Biblical' },
  { year: '1440 BC', title: 'The Exodus', type: 'Biblical' },
  { year: '1000 BC', title: 'King David', type: 'Biblical' },
  { year: '400 BC', title: 'Malachi / End of OT Canon', type: 'Biblical' },
  { year: '4 BC', title: 'Birth of Jesus', type: 'Secular' },
  { year: 'AD 30', title: 'The Resurrection', type: 'Biblical' },
  { year: 'AD 70', title: 'Destruction of Jerusalem', type: 'Secular' },
  { year: 'AD 325', title: 'Council of Nicaea', type: 'Church' },
];

export const HistoryTimeline = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Historical Timeline</h2>
        <p className="text-sm text-gray-500">Verifying faith through the lens of time.</p>
      </header>

      <div className="relative border-l-2 border-[#D4AF37]/20 ml-4 pl-8 space-y-12 py-4">
        {EVENTS.map((event, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[41px] top-1 w-6 h-6 rounded-full bg-white border-4 border-[#D4AF37] shadow-sm z-10" />
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">{event.year}</span>
              <h4 className="text-sm font-bold text-gray-800">{event.title}</h4>
              <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                event.type === 'Biblical' ? 'bg-amber-100 text-amber-700' : 
                event.type === 'Church' ? 'bg-blue-100 text-blue-700' : 
                'bg-gray-100 text-gray-600'
              }`}>
                {event.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};