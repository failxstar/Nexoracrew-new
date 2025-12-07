import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Team from './pages/Team';
import Process from './pages/Process';
import Community from './pages/Community';
import Contact from './pages/Contact';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME: return <Home setPage={setCurrentPage} />;
      case Page.ABOUT: return <About />;
      case Page.SERVICES: return <Services />;
      case Page.PROJECTS: return <Projects />;
      case Page.TEAM: return <Team />;
      case Page.COMMUNITY: return <Community />;
      case Page.PROCESS: return <Process setPage={setCurrentPage} />;
      case Page.CONTACT: return <Contact />;
      default: return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col font-sans selection:bg-brand-blue selection:text-white">
      <Header currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-grow">
        {/* Noise Texture Overlay for cinematic grain */}
        <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        
        {renderPage()}
      </main>

      <Chatbot />
      <Footer setPage={setCurrentPage} />
    </div>
  );
};

export default App;