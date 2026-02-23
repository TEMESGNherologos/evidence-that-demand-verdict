import React from 'react';
import { User, Award, ExternalLink } from 'lucide-react';

export const AboutJosh = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="text-center pt-8">
        <div className="w-24 h-24 gold-gradient rounded-full mx-auto mb-4 flex items-center justify-center text-white shadow-xl">
          <User size={48} />
        </div>
        <h2 className="serif text-2xl font-bold">Josh McDowell</h2>
        <p className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest mt-1">Founding Apologist</p>
      </header>

      <section className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
        <p className="text-sm text-gray-600 leading-relaxed italic">
          "I set out to write a book to refute Christianity. I thought it would be easy. I found instead that the evidence was so overwhelming that I couldn't reject it."
        </p>
      </section>

      <div className="space-y-4">
        <h4 className="serif text-lg font-bold">Biography</h4>
        <p className="text-xs text-gray-500 leading-relaxed">
          Josh McDowell has spoken to more than 25 million people in 128 countries. He has written or co-authored 150 books, including the classics 'More Than a Carpenter' and 'Evidence That Demands a Verdict'.
        </p>
        <div className="flex gap-4">
          <div className="flex-1 p-4 bg-gray-50 rounded-2xl text-center">
            <Award className="text-[#D4AF37] mx-auto mb-1" size={20} />
            <span className="text-[10px] font-bold text-gray-700">50+ Years</span>
            <p className="text-[8px] text-gray-400">of Ministry</p>
          </div>
          <div className="flex-1 p-4 bg-gray-50 rounded-2xl text-center">
            <ExternalLink className="text-[#D4AF37] mx-auto mb-1" size={20} />
            <span className="text-[10px] font-bold text-gray-700">Global Focus</span>
            <p className="text-[8px] text-gray-400">128 Countries</p>
          </div>
        </div>
      </div>
    </div>
  );
};