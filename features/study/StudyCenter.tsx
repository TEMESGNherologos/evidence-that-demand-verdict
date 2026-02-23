import React from 'react';
import { Microscope, Award, BookOpen, Clock } from 'lucide-react';

export const StudyCenter = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header className="space-y-2">
        <h2 className="serif text-2xl font-bold">Study Suite</h2>
        <p className="text-sm text-gray-500">Master the evidence through repetition and testing.</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-gray-100 p-6 rounded-3xl flex flex-col items-center text-center gap-3">
          <BookOpen className="text-[#D4AF37]" size={32} />
          <h4 className="text-sm font-bold">Flashcards</h4>
          <span className="text-[9px] font-bold text-gray-400 uppercase">120 Terms</span>
        </div>
        <div className="bg-white border border-gray-100 p-6 rounded-3xl flex flex-col items-center text-center gap-3">
          <Award className="text-[#D4AF37]" size={32} />
          <h4 className="text-sm font-bold">Exam Center</h4>
          <span className="text-[9px] font-bold text-gray-400 uppercase">12 Modules</span>
        </div>
      </div>

      <section className="space-y-4">
        <h4 className="serif text-lg font-bold">Learning Progress</h4>
        <div className="bg-white border border-gray-100 p-6 rounded-3xl space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-gray-700">Bibliographical Evidence</span>
              <span className="text-xs font-bold text-[#D4AF37]">85%</span>
            </div>
            <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
              <div className="h-full gold-gradient w-[85%]" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-gray-700">Messianic Prophecies</span>
              <span className="text-xs font-bold text-[#D4AF37]">42%</span>
            </div>
            <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
              <div className="h-full gold-gradient w-[42%]" />
            </div>
          </div>
        </div>
      </section>

      <button className="w-full py-4 bg-gray-900 text-white rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all">
        <Clock size={20} />
        <span className="text-sm font-bold uppercase tracking-widest">Start Daily Review</span>
      </button>
    </div>
  );
};