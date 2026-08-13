import React, { useState, useEffect } from 'react';
import { X, Sparkles, ArrowRight, Calculator } from 'lucide-react';

const DISMISS_KEY = 'accounticca_announcement_bar_dismissed_v1';

interface AnnouncementBarProps {
  onOpenTaxCalculator?: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onOpenTaxCalculator }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(DISMISS_KEY);
    if (!dismissed) {
      // Small delay for smoother page load experience
      const t = setTimeout(() => setVisible(true), 300);
      return () => clearTimeout(t);
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem(DISMISS_KEY, '1');
  };

  if (!visible) return null;

  return (
    <div
      className="relative z-[60] bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white text-xs sm:text-sm animate-slide-down overflow-hidden"
      role="banner"
      aria-label="Announcement"
    >
      {/* Animated shimmer overlay */}
      <div className="absolute inset-0 animate-shimmer opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 sm:gap-3 text-center sm:text-left">
          {/* Pulsing badge */}
          <span className="shrink-0 hidden sm:flex items-center justify-center w-6 h-6 rounded-full bg-white/20 border border-white/30">
            <Calculator className="w-3.5 h-3.5 text-white" />
          </span>

          <span className="font-semibold tracking-wide">
            🎉 Finance Act 2026 Tax Engine is now live!
          </span>

          <span className="hidden md:inline text-blue-200 text-xs">
            Calculate your exact business tax, VAT & compliance obligations instantly.
          </span>

          {onOpenTaxCalculator && (
            <button
              onClick={onOpenTaxCalculator}
              className="shrink-0 inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 border border-white/30 px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 whitespace-nowrap group"
            >
              <Sparkles className="w-3 h-3 text-yellow-300" />
              <span>Try Now</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>

        <button
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="shrink-0 p-1 rounded-full hover:bg-white/20 transition text-white/80 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
