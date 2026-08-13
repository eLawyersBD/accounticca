import React, { useEffect, useRef, useState } from 'react';
import {
  Users, TrendingUp, DollarSign, Award, Globe2, Clock, ArrowRight
} from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
  accentColor: string;
  bgColor: string;
  borderColor: string;
  iconBg: string;
}

const STATS: StatItem[] = [
  {
    value: 500,
    suffix: '+',
    label: 'Businesses Served',
    sub: 'Across 40+ global industries',
    icon: <Users className="w-5 h-5" />,
    accentColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    iconBg: 'bg-blue-500/20 text-blue-300',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    sub: 'Measured via quarterly NPS',
    icon: <Award className="w-5 h-5" />,
    accentColor: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    iconBg: 'bg-emerald-500/20 text-emerald-300',
  },
  {
    value: 2.4,
    suffix: 'B+',
    prefix: 'BDT ',
    label: 'Revenue Growth Driven',
    sub: 'Cumulative client revenue uplift',
    icon: <DollarSign className="w-5 h-5" />,
    accentColor: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    iconBg: 'bg-amber-500/20 text-amber-300',
  },
  {
    value: 12,
    suffix: '+',
    label: 'Years of Excellence',
    sub: 'Trusted advisory heritage',
    icon: <TrendingUp className="w-5 h-5" />,
    accentColor: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    iconBg: 'bg-indigo-500/20 text-indigo-300',
  },
  {
    value: 40,
    suffix: '+',
    label: 'Industries Covered',
    sub: 'Sector-specific advisory expertise',
    icon: <Globe2 className="w-5 h-5" />,
    accentColor: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    iconBg: 'bg-cyan-500/20 text-cyan-300',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Advisory Support',
    sub: 'Round-the-clock dedicated access',
    icon: <Clock className="w-5 h-5" />,
    accentColor: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    iconBg: 'bg-purple-500/20 text-purple-300',
  },
];

function useCountUp(target: number, duration = 1600, trigger: boolean) {
  const [count, setCount] = useState(0);
  const isDecimal = target % 1 !== 0;

  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isDecimal
        ? parseFloat((eased * target).toFixed(1))
        : Math.floor(eased * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration, isDecimal]);

  return isDecimal ? count.toFixed(1) : count.toString();
}

const StatCard: React.FC<{ stat: StatItem; delay: number; trigger: boolean }> = ({
  stat,
  delay,
  trigger,
}) => {
  const displayValue = useCountUp(stat.value, 1600 + delay * 100, trigger);

  return (
    <div
      className={`relative rounded-2xl p-6 border ${stat.borderColor} ${stat.bgColor} backdrop-blur-sm
        hover:scale-[1.03] hover:border-opacity-60 transition-all duration-300 group overflow-hidden`}
      style={{ animationDelay: `${delay * 120}ms` }}
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500
        bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${stat.iconBg}`}>
          {stat.icon}
        </div>

        {/* Number */}
        <div className={`font-extrabold font-mono text-3xl sm:text-4xl ${stat.accentColor} leading-none`}>
          {trigger ? (
            <span className="animate-counter-pop inline-block">
              {stat.prefix ?? ''}{displayValue}{stat.suffix}
            </span>
          ) : (
            <span className="opacity-0">0</span>
          )}
        </div>

        {/* Label */}
        <div className="mt-2 text-white font-semibold text-sm leading-snug">{stat.label}</div>
        <div className="mt-0.5 text-slate-400 text-xs leading-relaxed">{stat.sub}</div>
      </div>
    </div>
  );
};

interface StatsSectionProps {
  onOpenConsultation?: () => void;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ onOpenConsultation }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800/80 py-16 sm:py-20 overflow-hidden"
    >
      {/* Decorative ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-blue-600/8 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-indigo-600/8 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-purple-600/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection animation="fade-up" className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full text-blue-400 text-xs font-bold tracking-widest uppercase mb-4">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Proven Track Record</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-white tracking-tight">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-3 leading-relaxed">
            Built through years of disciplined advisory, measurable execution, and lasting client partnerships.
          </p>
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {STATS.map((stat, idx) => (
            <StatCard key={stat.label} stat={stat} delay={idx} trigger={triggered} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        {onOpenConsultation && (
          <AnimatedSection animation="fade-up" delay={300} className="mt-10 text-center">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition shadow-lg shadow-blue-600/25 animate-glow-pulse group"
            >
              <span>Join Our Client Success Stories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
};
