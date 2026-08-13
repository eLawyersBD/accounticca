import React, { useState, useEffect } from 'react';
import { Calendar, Sparkles, MessageSquare, X } from 'lucide-react';

interface FloatingActionButtonProps {
  onOpenConsultation: () => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ onOpenConsultation }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  // Show tooltip after a short delay on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 right-6 z-40 flex flex-col items-end space-y-2 pointer-events-auto">
      {/* Tooltip bubble */}
      {showTooltip && (
        <div className="bg-slate-900/95 backdrop-blur-md text-slate-100 border border-slate-700/80 rounded-2xl p-3 shadow-2xl max-w-xs text-xs space-y-1.5 animate-fade-in relative group">
          <div className="flex items-center justify-between">
            <span className="flex items-center space-x-1.5 font-bold text-blue-400 text-[11px] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Instant Business Advisory</span>
            </span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-200 p-0.5 rounded-full transition"
              title="Close message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Need expert financial or strategic guidance? Book a free consultation with Accounticca advisors.
          </p>
          <div className="pt-1 flex items-center justify-end">
            <button
              onClick={() => {
                setShowTooltip(false);
                onOpenConsultation();
              }}
              className="text-blue-400 hover:text-blue-300 font-semibold text-[11px] underline underline-offset-2"
            >
              Book Now &rarr;
            </button>
          </div>
          {/* Arrow pointing down */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-slate-900 border-r border-b border-slate-700/80 rotate-45" />
        </div>
      )}

      {/* Main Floating Action Button */}
      <div className="relative group">
        {/* Pulsing glow aura */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 opacity-60 blur-md group-hover:opacity-100 transition duration-300 animate-pulse" />
        
        <button
          onClick={onOpenConsultation}
          aria-label="Book Advisory Consultation"
          className="relative flex items-center space-x-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-xl shadow-blue-600/30 border border-blue-400/30 font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          {/* Status Indicator */}
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>

          <Calendar className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white shrink-0" />
          
          <span className="whitespace-nowrap font-medium">Book Advisory</span>

          <span className="hidden md:inline-block bg-blue-500/50 border border-blue-400/40 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ml-1">
            Free
          </span>
        </button>
      </div>
    </div>
  );
};
