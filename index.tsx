import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Layout } from './components/layout/Layout';
import { HomeView } from './features/home/HomeView';
import { EvidenceDashboard } from './features/evidence/EvidenceDashboard';
import { AIChatRoom } from './features/ai/AIChatRoom';
import { ManuscriptLab } from './features/manuscripts/ManuscriptLab';
import { ProphecyTracker } from './features/prophecy/ProphecyTracker';
import { ResurrectionCase } from './features/resurrection/ResurrectionCase';
import { ArchaeologyMap } from './features/archaeology/ArchaeologyMap';
import { SkepticsHub } from './features/skeptics/SkepticsHub';
import { LegalStandards } from './features/legal/LegalStandards';
import { UniqueBible } from './features/bible/UniqueBible';
import { CanonHistory } from './features/canon/CanonHistory';
import { HistoricalJesus } from './features/jesus/HistoricalJesus';
import { ScienceFaith } from './features/science/ScienceFaith';
import { StudyCenter } from './features/study/StudyCenter';
import { NotesBook } from './features/notes/NotesBook';
import { Glossary } from './features/glossary/Glossary';
import { HistoryTimeline } from './features/timeline/HistoryTimeline';
import { Bibliography } from './features/library/Bibliography';
import { AboutJosh } from './features/about/AboutJosh';
import { SettingsPage } from './features/settings/SettingsPage';
import { SearchPortal } from './features/search/SearchPortal';

export type PageID = 
  | 'home' | 'evidence' | 'ai' | 'manuscripts' | 'prophecy' 
  | 'resurrection' | 'archaeology' | 'skeptics' | 'legal' | 'unique-bible' 
  | 'canon' | 'jesus' | 'science' | 'study' | 'notes' 
  | 'glossary' | 'timeline' | 'library' | 'about' | 'settings' | 'search';

const App = () => {
  const [currentPage, setCurrentPage] = useState<PageID>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomeView setPage={setCurrentPage} />;
      case 'evidence': return <EvidenceDashboard setPage={setCurrentPage} />;
      case 'ai': return <AIChatRoom />;
      case 'manuscripts': return <ManuscriptLab />;
      case 'prophecy': return <ProphecyTracker />;
      case 'resurrection': return <ResurrectionCase />;
      case 'archaeology': return <ArchaeologyMap />;
      case 'skeptics': return <SkepticsHub />;
      case 'legal': return <LegalStandards />;
      case 'unique-bible': return <UniqueBible />;
      case 'canon': return <CanonHistory />;
      case 'jesus': return <HistoricalJesus />;
      case 'science': return <ScienceFaith />;
      case 'study': return <StudyCenter />;
      case 'notes': return <NotesBook />;
      case 'glossary': return <Glossary />;
      case 'timeline': return <HistoryTimeline />;
      case 'library': return <Bibliography />;
      case 'about': return <AboutJosh />;
      case 'settings': return <SettingsPage />;
      case 'search': return <SearchPortal />;
      default: return <HomeView setPage={setCurrentPage} />;
    }
  };

  return (
    <Layout current={currentPage} setPage={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);