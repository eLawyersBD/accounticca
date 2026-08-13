import React, { useState } from 'react';
import { Menu, X, Calendar, PhoneCall, Search, Video, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { AccounticcaLogo } from './AccounticcaLogo';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenMeeting: () => void;
  onOpenGoogleMeet?: () => void;
  onOpenWorkspaceSuite?: (tab?: 'drive' | 'sheets' | 'gmail' | 'calendar' | 'forms') => void;
  onOpenSearch?: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
  onOpenMeeting,
  onOpenGoogleMeet,
  onOpenWorkspaceSuite,
  onOpenSearch,
  activeSection,
  setActiveSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'services', label: 'Services' },
    { id: 'packages', label: 'Packages' },
    { id: 'blog', label: 'Blog & Resources' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl text-slate-800 border-b border-slate-200/60 shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Ecosystem Badge */}
          <AccounticcaLogo onClick={() => handleNavClick('home')} size="md" variant="dark" />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1 text-sm font-medium bg-slate-100/70 p-1.5 rounded-full border border-slate-200/80">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                    isActive ? 'text-blue-700 font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-white rounded-full shadow-xs border border-slate-200/90 -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* CTAs & Global Search Button */}
          <div className="hidden lg:flex items-center space-x-3">
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                className="px-3.5 py-2 rounded-full border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-blue-50/50 hover:border-blue-200 text-xs font-semibold transition flex items-center space-x-2 bg-slate-50/50"
                title="Search services, articles, FAQs (Ctrl+K)"
              >
                <Search className="w-4 h-4 text-blue-600" />
                <span className="hidden xl:inline text-slate-500">Search...</span>
                <kbd className="hidden xl:inline-block font-mono text-[10px] text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs">
                  Ctrl+K
                </kbd>
              </button>
            )}

            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition shadow-md shadow-blue-500/20 flex items-center space-x-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Consultation</span>
            </button>
          </div>

          {/* Mobile Menu Button & Search Trigger */}
          <div className="flex xl:hidden items-center space-x-2">
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                className="p-2 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
                aria-label="Search"
              >
                <Search className="w-4 h-4 text-blue-600" />
              </button>
            )}

            <button
              onClick={onOpenConsultation}
              className="px-3 py-1.5 rounded-full bg-blue-600 text-white font-semibold text-xs sm:hidden"
            >
              Consult
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-fadeIn shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium transition ${
                activeSection === link.id
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-200 flex flex-col space-y-3">
            {onOpenWorkspaceSuite && (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenWorkspaceSuite(); }}
                className="w-full py-3 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-sm font-bold flex items-center justify-center space-x-2 shadow-2xs"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Google Workspace Suite</span>
              </button>
            )}
            {onOpenGoogleMeet && (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenGoogleMeet(); }}
                className="w-full py-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-sm font-semibold flex items-center justify-center space-x-2 shadow-2xs"
              >
                <Video className="w-4 h-4 text-emerald-600" />
                <span>Google Meet Live Conference</span>
              </button>
            )}
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenMeeting(); }}
              className="w-full py-3 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Schedule a Meeting</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConsultation(); }}
              className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center space-x-2 shadow-md shadow-blue-500/20"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Business Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
