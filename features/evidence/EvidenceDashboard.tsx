import React from 'react';
import { Database, TrendingUp, CheckCircle, Shield } from 'lucide-react';
import { PageID } from '../../index';

export const EvidenceDashboard = ({ setPage }: { setPage: (p: PageID) => void }) => {
  const stats = [
    { label: 'MSS Copies', value: '24k+', icon: <Database className="text-[#D4AF37]" size={20} /> },
    { label: 'Accuracy', value: '99.5%', icon: <CheckCircle className="text-emerald-500" size={20} /> },
    { label: 'Witnesses', value: '500+', icon: <Shield className="text-blue-500" size={20} /> },
  ];

  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Evidence Matrix</h2>
        <p className="text-sm text-gray-500">Global overview of the case for Christianity.</p>
      </header>

      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white border border-gray-100 p-4 rounded-2xl text-center shadow-sm">
            <div className="flex justify-center mb-2">{stat.icon}</div>
            <p className="text-lg font-bold text-gray-800">{stat.value}</p>
            <p className="text-[9px] uppercase font-bold text-gray-400 tracking-tighter">{stat.label}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <h3 className="serif text-lg font-bold">Categories</h3>
        <div className="space-y-3">
          {[
            { id: 'manuscripts', title: 'The Bibliographical Test', count: '12 sub-points' },
            { id: 'resurrection', title: 'The Resurrection Factor', count: '8 sub-points' },
            { id: 'prophecy', title: 'Messianic Prophecy', count: '61 sub-points' },
            { id: 'archaeology', title: 'Archaeological Dig', count: '15 sub-points' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setPage(cat.id as PageID)}
              className="w-full flex items-center justify-between p-5 bg-white border border-gray-100 rounded-3xl hover:border-[#D4AF37]/30 transition-all text-left group"
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-gray-800">{cat.title}</h4>
                <p className="text-[10px] text-gray-400 font-medium">{cat.count}</p>
              </div>
              <TrendingUp size={16} className="text-gray-300 group-hover:text-[#D4AF37]" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};