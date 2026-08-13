import React from 'react';
import { Mail, Globe, ShieldCheck, Phone, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { AccounticcaLogo } from './AccounticcaLogo';

interface FooterProps {
  setActiveSection: (section: string) => void;
  onOpenConsultation: () => void;
}

// Social Media SVG Icons
const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const XIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.254 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const SOCIAL_LINKS = [
  { label: 'LinkedIn',  href: '#', Icon: LinkedInIcon,  hoverColor: 'hover:bg-blue-600 hover:border-blue-600' },
  { label: 'X/Twitter', href: '#', Icon: XIcon,         hoverColor: 'hover:bg-slate-700 hover:border-slate-600' },
  { label: 'Facebook',  href: '#', Icon: FacebookIcon,  hoverColor: 'hover:bg-blue-700 hover:border-blue-700' },
  { label: 'YouTube',   href: '#', Icon: YouTubeIcon,   hoverColor: 'hover:bg-red-600 hover:border-red-600' },
];

export const Footer: React.FC<FooterProps> = ({ setActiveSection, onOpenConsultation }) => {
  const handleNav = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 text-slate-300 border-t border-slate-800/80 overflow-hidden relative">
      {/* Decorative subtle background glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── "Ready to Transform?" CTA Block ── */}
      <div className="relative border-b border-slate-800/80 py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/10 via-indigo-700/5 to-blue-700/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-3 py-1 rounded-full text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start Your Journey</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
                Ready to Transform Your Business?
              </h3>
              <p className="text-slate-400 text-sm max-w-xl">
                Join 500+ businesses that trust Accounticca for strategic advisory, financial excellence, and sustainable growth.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={onOpenConsultation}
                className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition shadow-lg shadow-blue-500/30 flex items-center gap-2 group animate-glow-pulse"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href="https://wa.me/8801XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-full bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-600/40 font-semibold text-sm transition flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-14 pb-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-slate-800/80">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <AccounticcaLogo onClick={() => handleNav('home')} size="md" variant="light" />

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Helping entrepreneurs and organizations build stronger, smarter, and more profitable businesses through structured advisory, financial discipline, and operational excellence.
            </p>

            <div className="space-y-2.5 pt-1 text-xs text-slate-400">
              <div className="flex items-center space-x-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <a href="mailto:info@accounticca.com" className="hover:text-white transition font-mono">info@accounticca.com</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <a href="https://www.accounticca.com" target="_blank" rel="noreferrer" className="hover:text-white transition font-mono">www.accounticca.com</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono">+880 1XXX-XXXXXX</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-1 space-y-2">
              <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Follow Us</p>
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map(({ label, href, Icon, hoverColor }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={`w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 ${hoverColor}`}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-serif flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => handleNav('about')} className="hover:text-blue-400 transition flex items-center space-x-1"><span>About Us</span></button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-blue-400 transition flex items-center space-x-1"><span>Services</span></button></li>
              <li><button onClick={() => handleNav('finance-act-2026')} className="hover:text-amber-400 transition flex items-center space-x-1 font-semibold text-slate-200"><span>Finance Act 2026 Tax Engine</span></button></li>
              <li><button onClick={() => handleNav('industries')} className="hover:text-blue-400 transition flex items-center space-x-1"><span>Industries</span></button></li>
              <li><button onClick={() => handleNav('resources')} className="hover:text-blue-400 transition flex items-center space-x-1"><span>Resources &amp; Blog</span></button></li>
              <li><button onClick={() => handleNav('casestudies')} className="hover:text-blue-400 transition flex items-center space-x-1"><span>Case Studies</span></button></li>
              <li><button onClick={() => handleNav('contact')} className="hover:text-blue-400 transition flex items-center space-x-1"><span>Contact Us</span></button></li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-serif flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>Core Services</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Startup Consultancy</li>
              <li>Business Strategy &amp; Planning</li>
              <li>Accounting &amp; Financial Control</li>
              <li>Bookkeeping Services</li>
              <li>Process Optimization</li>
              <li>Business Automation</li>
              <li>HR &amp; Organizational Design</li>
              <li>SME Growth Solutions</li>
            </ul>
          </div>

          {/* Ecosystem / CTA */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-serif flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>E-Lawyers Ecosystem</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Accounticca partners with E-Lawyers to provide comprehensive business growth solutions beyond traditional legal services.
            </p>

            {/* Trust badges */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ISO 9001 Advisory Standards</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Finance Act 2026 Compliant</span>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition shadow-lg shadow-blue-500/20 active:scale-98"
            >
              Get Free Consultation
            </button>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Accounticca. All rights reserved. Part of the E-Lawyers Ecosystem.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-400 transition cursor-pointer" onClick={() => handleNav('home')}>Privacy Policy</span>
            <span className="hover:text-slate-400 transition cursor-pointer" onClick={() => handleNav('home')}>Terms of Service</span>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-cookie-settings'))}
              className="hover:text-blue-400 text-slate-400 transition cursor-pointer"
            >
              Cookie Settings
            </button>
            <button
              onClick={scrollToTop}
              className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition text-[11px] font-semibold border border-slate-700"
            >
              ↑ Back to Top
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
