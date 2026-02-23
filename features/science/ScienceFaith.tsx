import React from 'react';
import { Microscope, TestTube, Lightbulb } from 'lucide-react';

export const ScienceFaith = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Science & Faith</h2>
        <p className="text-sm text-gray-500">The historical method meets the scientific method.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex gap-4 items-start">
          <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl"><Microscope size={24} /></div>
          <div className="space-y-2">
            <h4 className="font-bold text-sm">Scientific vs Historical Proof</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Science relies on repeatable experiments. History relies on evidentiary proof from the past. The Resurrection is an evidentiary historical claim, not a repeatable scientific one.
            </p>
          </div>
        </div>
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex gap-4 items-start">
          <div className="p-3 bg-amber-50 text-amber-500 rounded-2xl"><TestTube size={24} /></div>
          <div className="space-y-2">
            <h4 className="font-bold text-sm">Fine-Tuning Evidence</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              The delicate balance of cosmological constants points toward a designer, supporting the theistic worldview required for miracles.
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 gold-gradient rounded-3xl text-white shadow-xl relative overflow-hidden">
        <Lightbulb size={120} className="absolute -right-10 -bottom-10 opacity-10" />
        <p className="text-sm font-bold leading-relaxed relative z-10">
          "The heavens declare the glory of God; the skies proclaim the work of his hands." — Psalm 19:1
        </p>
      </div>
    </div>
  );
};