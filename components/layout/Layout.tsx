
import React from 'react';
import { 
  Home, Book, MessageSquare, Search, Menu, 
  Settings, Bookmark, History, Microscope, 
  Info, Scale, FileText, List, Map, Scroll, 
  Lightbulb, Database, Award, User, Clock
} from 'lucide-react';
import { PageID } from '../../index';

interface LayoutProps {
  children: React.ReactNode;
  current: PageID;
  setPage: (p: PageID) => void;
}

export const Layout = ({ children, current, setPage }: LayoutProps) => {
  const [isSidebarOpen, setSidebarOpen] = React.useState(false);

  const getTitle = (id: PageID) => {
    return id.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFD] max-w-md mx-auto relative shadow-2xl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#D4AF37]/10 px-6 py-4 flex justify-between items-center">
        <button onClick={() => setSidebarOpen(true)} className="text-gray-400">
          <Menu size={20} />
        </button>
        <h1 className="serif text-xl font-bold gold-text tracking-tighter">
          {getTitle(current)}
        </h1>
        <button onClick={() => setPage('search')} className="text-gray-400">
          <Search size={20} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex justify-around py-3 px-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        {[
          { id: 'home', icon: Home, label: 'Home' },
          { id: 'evidence', icon: Book, label: 'Evidence' },
          { id: 'ai', icon: MessageSquare, label: 'Scholar' },
          { id: 'study', icon: Microscope, label: 'Study' },
          { id: 'library', icon: List, label: 'More' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id as PageID)}
            className={`flex flex-col items-center gap-1 transition-all ${current === item.id ? 'text-[#D4AF37] scale-105' : 'text-gray-300'}`}
          >
            <item.icon size={22} fill={current === item.id ? '#D4AF37' : 'none'} />
            <span className="text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Drawer Menu (The 20 Folders Simulation) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div 
            className="absolute inset-0 bg-black/30 backdrop-blur-sm" 
            onClick={() => setSidebarOpen(false)} 
          />
          <div className="relative w-72 bg-white h-full shadow-2xl overflow-y-auto animate-in slide-in-from-left duration-300">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="serif text-lg font-bold gold-text">Knowledge Hub</h2>
              <button onClick={() => setSidebarOpen(false)} className="p-2 text-gray-400"><Menu size={18} /></button>
            </div>
            
            <div className="p-4 space-y-1">
              {[
                { id: 'home', icon: Home, label: 'Home View' },
                { id: 'evidence', icon: Database, label: 'Evidence Matrix' },
                { id: 'ai', icon: MessageSquare, label: 'AI Consultation' },
                { id: 'manuscripts', icon: Scroll, label: 'Manuscript Lab' },
                { id: 'prophecy', icon: Lightbulb, label: 'Prophecy Tracker' },
                { id: 'resurrection', icon: Scale, label: 'The Empty Tomb' },
                { id: 'archaeology', icon: Map, label: 'The Archaeology Dig' },
                { id: 'skeptics', icon: User, label: 'Skeptics Corner' },
                { id: 'legal', icon: Award, label: 'Legal Standards' },
                { id: 'unique-bible', icon: FileText, label: 'The Unique Bible' },
                { id: 'canon', icon: List, label: 'Canon History' },
                { id: 'jesus', icon: Info, label: 'Historical Jesus' },
                { id: 'science', icon: History, label: 'Science & Faith' },
                { id: 'study', icon: Microscope, label: 'Study Suite' },
                { id: 'notes', icon: Bookmark, label: 'Notes & Bookmarks' },
                { id: 'glossary', icon: Book, label: 'Terms Glossary' },
                { id: 'timeline', icon: Clock, label: 'History Timeline' },
                { id: 'library', icon: List, label: 'Bibliography' },
                { id: 'about', icon: Info, label: 'About the Author' },
                { id: 'settings', icon: Settings, label: 'App Settings' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setPage(m.id as PageID); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors ${current === m.id ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <m.icon size={18} />
                  <span className="text-sm font-medium">{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
