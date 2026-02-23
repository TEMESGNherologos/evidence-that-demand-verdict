import React, { useState, useEffect } from 'react';
import { Bookmark, Plus, Trash2 } from 'lucide-react';

export const NotesBook = () => {
  const [notes, setNotes] = useState<string[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('evidence_notes');
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  const addNote = () => {
    if (!input.trim()) return;
    const newNotes = [input, ...notes];
    setNotes(newNotes);
    localStorage.setItem('evidence_notes', JSON.stringify(newNotes));
    setInput('');
  };

  const removeNote = (index: number) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
    localStorage.setItem('evidence_notes', JSON.stringify(newNotes));
  };

  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">Study Notes</h2>
        <p className="text-sm text-gray-500">Document your journey through the evidence.</p>
      </header>

      <div className="relative">
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Capture an insight..."
          className="w-full bg-white border border-gray-200 rounded-3xl p-6 min-h-[120px] text-sm focus:ring-2 focus:ring-[#D4AF37]/30 transition-all outline-none"
        />
        <button 
          onClick={addNote}
          className="absolute bottom-4 right-4 p-3 gold-gradient text-white rounded-full shadow-lg active:scale-95 transition-transform"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {notes.map((note, i) => (
          <div key={i} className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm flex gap-4 animate-in fade-in slide-in-from-bottom-2">
            <Bookmark size={18} className="text-[#D4AF37] shrink-0" />
            <p className="text-sm text-gray-700 flex-1">{note}</p>
            <button onClick={() => removeNote(i)} className="text-gray-300 hover:text-red-400">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {notes.length === 0 && (
          <div className="text-center py-20 opacity-20">
            <Bookmark size={48} className="mx-auto mb-2" />
            <p className="serif text-lg">No notes yet</p>
          </div>
        )}
      </div>
    </div>
  );
};