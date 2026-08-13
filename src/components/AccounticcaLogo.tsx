import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  onClick?: () => void;
}

export const AccounticcaLogoIcon: React.FC<{ sizeClass?: string; className?: string }> = ({
  sizeClass = 'w-10 h-10',
  className = ''
}) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClass} ${className} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        {/* Main Gradient: Executive Sapphire to Deep Navy */}
        <linearGradient id="accLogoGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        {/* Accent Gradient: Bright Azure Glow */}
        <linearGradient id="accLogoGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>

        {/* Gold Growth Pillar Accent */}
        <linearGradient id="accLogoGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        {/* Subtle drop shadow filter for depth */}
        <filter id="accLogoGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1E40AF" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Rounded Container Shield Background */}
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#accLogoGrad1)" filter="url(#accLogoGlow)" />
      <rect x="2" y="2" width="44" height="44" rx="12" stroke="white" strokeOpacity="0.15" strokeWidth="1" />

      {/* Geometric 'A' + Ascending Growth Pillars SVG Paths */}

      {/* Pillar 1: Base Strategic Foundation (Left leg of A) */}
      <path
        d="M 13 34 L 13 23 C 13 21.895 13.895 21 15 21 C 16.105 21 17 21.895 17 23 L 17 34 Z"
        fill="white"
        fillOpacity="0.6"
      />

      {/* Pillar 2: Core Growth Accelerator (Middle peak of A) */}
      <path
        d="M 21 34 L 21 17 C 21 15.895 21.895 15 23 15 C 24.105 15 25 15.895 25 17 L 25 34 Z"
        fill="url(#accLogoGrad2)"
      />

      {/* Pillar 3: High Horizon Trajectory (Right bar of A) */}
      <path
        d="M 29 34 L 29 12 C 29 10.895 29.895 10 31 10 C 32.105 10 33 10.895 33 12 L 33 34 Z"
        fill="url(#accLogoGold)"
      />

      {/* Dynamic Chevron Apex - Joining the Pillars into an 'A' Crown & Ascending Arrow */}
      <path
        d="M 12 22 L 23 11 C 23.55 10.45 24.45 10.45 25 11 L 36 22 L 32.5 25.5 L 24 17 L 15.5 25.5 Z"
        fill="white"
        fillOpacity="0.95"
      />

      {/* Connecting Bridge (Crossbar of A representing Partnership/Advisory Stability) */}
      <rect x="14" y="27" width="20" height="3" rx="1.5" fill="white" fillOpacity="0.9" />

      {/* High-Precision Apex Sparkle Point */}
      <circle cx="24" cy="9" r="2" fill="#FBBF24" />
    </svg>
  );
};

export const AccounticcaLogo: React.FC<LogoProps> = ({
  className = '',
  iconOnly = false,
  size = 'md',
  variant = 'dark',
  onClick
}) => {
  const sizeMap = {
    sm: { icon: 'w-8 h-8', text: 'text-lg', subtext: 'text-[9px]' },
    md: { icon: 'w-10 h-10', text: 'text-2xl', subtext: 'text-[10px]' },
    lg: { icon: 'w-12 h-12', text: 'text-3xl', subtext: 'text-xs' }
  };

  const currentSize = sizeMap[size];
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';
  const subtextColor = variant === 'light' ? 'text-slate-300' : 'text-slate-600';

  if (iconOnly) {
    return <AccounticcaLogoIcon sizeClass={currentSize.icon} className={className} />;
  }

  return (
    <div
      onClick={onClick}
      className={`flex items-center space-x-3.5 select-none ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      <div className="relative group-hover:scale-105 transition-transform duration-300">
        <AccounticcaLogoIcon sizeClass={currentSize.icon} />
      </div>

      <div className="flex flex-col justify-center">
        <div className="flex items-center space-x-2">
          <span className={`${currentSize.text} font-extrabold tracking-tight font-serif ${textColor} group-hover:text-blue-600 transition-colors leading-none`}>
            Accounticca
          </span>
          <span className="text-[9px] uppercase font-bold tracking-wider bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-600/20 dark:border-blue-500/30 px-1.5 py-0.5 rounded-xs">
            Advisory
          </span>
        </div>
        <p className={`${currentSize.subtext} ${subtextColor} tracking-wider uppercase font-semibold mt-1 flex items-center space-x-1.5`}>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block shrink-0 animate-pulse" />
          <span>Business Consultancy & Growth Advisory</span>
        </p>
      </div>
    </div>
  );
};
