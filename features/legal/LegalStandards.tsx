import React from 'react';
import { Scale, FileCheck, Gavel } from 'lucide-react';

export const LegalStandards = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Legal Standards</h2>
        <p className="text-sm text-gray-500">Applying the rules of evidence to the gospel claims.</p>
      </header>

      <section className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <Gavel className="text-[#D4AF37]" size={28} />
          <h3 className="serif text-lg font-bold">The Rule of Ancient Documents</h3>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          In legal trials, the rule of "Ancient Documents" dictates that if a document is 30 years old or more, it is admitted as evidence without proof of authenticity unless suspicious. The NT meets and exceeds this bar.
        </p>
        <div className="pt-4 border-t border-gray-50 space-y-4">
          <div className="flex gap-4">
            <FileCheck className="text-emerald-500 shrink-0" size={18} />
            <div>
              <h4 className="text-xs font-bold">Hearsay Exemption</h4>
              <p className="text-[11px] text-gray-400">Eye-witness testimony recorded while survivors were still alive.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <FileCheck className="text-emerald-500 shrink-0" size={18} />
            <div>
              <h4 className="text-xs font-bold">Burden of Proof</h4>
              <p className="text-[11px] text-gray-400">Placing the weight of evidence on historical verifiability.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="p-6 bg-gray-900 rounded-3xl text-white">
        <h4 className="serif text-md font-bold mb-3 text-[#D4AF37]">Legal Conclusion</h4>
        <p className="text-xs opacity-70 leading-relaxed italic">
          "If the New Testament evidence were brought before a court of law today, it would be admitted as reliable and conclusive historical evidence."
        </p>
      </div>
    </div>
  );
};