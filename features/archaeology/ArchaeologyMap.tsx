import React from 'react';
import { Map, Landmark, Search } from 'lucide-react';

const SITES = [
  { name: 'House of Peter', location: 'Capernaum', period: '1st Century' },
  { name: 'Pool of Siloam', location: 'Jerusalem', period: 'AD 30' },
  { name: 'Dead Sea Scrolls', location: 'Qumran', period: '2nd BC - 1st AD' },
  { name: 'Tel Dan Stele', location: 'North Israel', period: '9th Century BC' },
];

export const ArchaeologyMap = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="space-y-2">
        <h2 className="serif text-2xl font-bold">The Archaeology Dig</h2>
        <p className="text-sm text-gray-500">Stones that cry out the truth of the scriptures.</p>
      </header>

      <div className="aspect-square bg-gray-100 rounded-3xl relative overflow-hidden flex items-center justify-center border-2 border-dashed border-[#D4AF37]/30">
        <Map size={48} className="text-[#D4AF37]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-200/50 to-transparent" />
        {/* Mock Map Markers */}
        <div className="absolute top-1/4 left-1/2 p-2 gold-gradient rounded-full shadow-lg animate-bounce">
          <Landmark size={12} className="text-white" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 p-2 bg-gray-900 rounded-full shadow-lg">
          <Landmark size={12} className="text-white" />
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="serif text-lg font-bold">Recent Discoveries</h4>
        {SITES.map((site) => (
          <div key={site.name} className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl">
            <div className="w-12 h-12 bg-[#D4AF37]/5 rounded-xl flex items-center justify-center text-[#D4AF37]">
              <Search size={20} />
            </div>
            <div>
              <h5 className="text-sm font-bold text-gray-800">{site.name}</h5>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tighter">
                {site.location} • {site.period}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};