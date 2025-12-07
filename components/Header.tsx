import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: Page.HOME },
    { label: 'About', value: Page.ABOUT },
    { label: 'Services', value: Page.SERVICES },
    { label: 'Projects', value: Page.PROJECTS },
    { label: 'Team', value: Page.TEAM },
    { label: 'Community', value: Page.COMMUNITY },
    { label: 'Process', value: Page.PROCESS },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-brand-black/80 backdrop-blur-xl border-b border-white/5 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => setPage(Page.HOME)}
          >
            <div className="relative w-10 h-10 mr-3 bg-gradient-to-br from-brand-blue to-brand-purple rounded-xl flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(30,63,245,0.5)] transition-shadow duration-300">
              <Zap className="text-white w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold text-white tracking-wide">
                NEXORA<span className="text-brand-blue">CREW</span>
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <div className="flex items-baseline space-x-1 bg-white/5 rounded-full px-2 py-1 border border-white/5">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setPage(item.value)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    currentPage === item.value
                      ? 'text-white bg-brand-blue shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setPage(Page.CONTACT)}
              className="ml-4 px-6 py-2.5 rounded-full bg-white text-black font-bold text-sm hover:bg-brand-gold hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-brand-black/95 border-b border-white/10 backdrop-blur-xl absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setPage(item.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-4 rounded-xl text-base font-medium ${
                  currentPage === item.value
                    ? 'text-brand-blue bg-white/5'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
               onClick={() => {
                  setPage(Page.CONTACT);
                  setIsMobileMenuOpen(false);
               }}
               className="block w-full text-left px-4 py-4 rounded-xl text-brand-gold font-bold hover:bg-white/5"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;