import React from 'react';
    import { HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';

    export const SkepticsHub = () => {
      const objections = [
        "Is the Bible full of contradictions?",
        "Did Jesus actually exist historically?",
        "What about the problem of evil?",
        "Aren't miracles scientifically impossible?",
        "Is the Old Testament God a moral monster?"
      ];

      return (
        <div className="p-6 space-y-8 pb-24">
          <header>
            <h2 className="serif text-2xl font-bold">Skeptics Hub</h2>
            <p className="text-sm text-gray-500">Addressing tough questions with honest evidence.</p>
          </header>

          <div className="space-y-3">
            {objections.map((q, i) => (
              <button key={i} className="w-full flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-3xl text-left hover:border-[#D4AF37]/30 transition-all group shadow-sm">
                <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:text-[#D4AF37] transition-colors">
                  <HelpCircle size={18} />
                </div>
                <span className="flex-1 text-sm font-bold text-gray-700">{q}</span>
                <ArrowRight size={16} className="text-gray-200 group-hover:text-[#D4AF37]" />
              </button>
            ))}
          </div>

          <div className="p-8 bg-[#D4AF37]/5 border-2 border-dashed border-[#D4AF37]/20 rounded-3xl text-center space-y-4">
            <MessageCircle className="mx-auto text-[#D4AF37]" size={32} />
            <h4 className="serif text-lg font-bold">Have a different question?</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Our AI Scholar is trained on the full text of Volume I & II to answer specific objections.
            </p>
            <button className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest">Consult the Scholar</button>
          </div>
        </div>
      );
    };