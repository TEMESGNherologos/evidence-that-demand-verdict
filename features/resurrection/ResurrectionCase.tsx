import React from 'react';
import { Scale, CheckCircle, XCircle } from 'lucide-react';

const POINTS = [
  { title: "The Sealed Tomb", status: "Verified", desc: "A Roman guard was dispatched to prevent theft." },
  { title: "The Empty Grave", status: "Verified", desc: "Even the earliest enemies admitted the tomb was empty." },
  { title: "Eye Witness Testimony", status: "Verified", desc: "Over 500 witnesses recorded in 1 Cor 15." },
  { title: "The Stolen Body Theory", status: "Refuted", desc: "The disciples were willing to die for their claim." },
];

export const ResurrectionCase = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="bg-gray-900 -mx-6 -mt-0 p-8 text-white rounded-b-[40px] shadow-2xl">
        <Scale size={32} className="text-[#D4AF37] mb-4" />
        <h2 className="serif text-2xl font-bold mb-2">The Resurrection Case</h2>
        <p className="text-xs opacity-60 uppercase font-bold tracking-widest">Legal Investigation: File #30AD</p>
      </header>

      <div className="space-y-4">
        {POINTS.map((p) => (
          <div key={p.title} className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-start gap-4">
            {p.status === "Verified" ? <CheckCircle className="text-emerald-500 shrink-0" size={20} /> : <XCircle className="text-red-500 shrink-0" size={20} />}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-gray-800">{p.title}</h4>
                <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${p.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                  {p.status}
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border-2 border-[#D4AF37] p-8 rounded-3xl shadow-lg">
        <h3 className="serif text-lg font-bold mb-4 gold-text">Closing Argument</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          If the Resurrection did not happen, there is no explanation for the sudden transformation of the cowardly disciples into bold martyrs. No one dies for a lie they know to be a lie.
        </p>
      </div>
    </div>
  );
};