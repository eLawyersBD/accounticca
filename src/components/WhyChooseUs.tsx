import React, { useEffect, useRef, useState } from 'react';
import { Award, Target, Layers, Sliders, Handshake, CheckCircle, TrendingUp } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

interface Reason {
  title: string;
  description: string;
  icon: React.ReactNode;
  metric: string;
  metricLabel: string;
  percentage: number;
  accentFrom: string;
  accentTo: string;
}

const reasons: Reason[] = [
  {
    title: 'Experienced Professionals',
    description: 'Our consultants combine practical business experience with professional advisory expertise.',
    icon: <Award className="w-6 h-6" />,
    metric: '15+',
    metricLabel: 'Years Avg. Experience',
    percentage: 92,
    accentFrom: 'from-blue-500',
    accentTo: 'to-indigo-500',
  },
  {
    title: 'Business-Focused Approach',
    description: 'We focus strictly on solutions that create measurable business improvement and bottom-line impact.',
    icon: <Target className="w-6 h-6" />,
    metric: '97%',
    metricLabel: 'Client ROI Success Rate',
    percentage: 97,
    accentFrom: 'from-emerald-500',
    accentTo: 'to-teal-500',
  },
  {
    title: 'Complete Business Understanding',
    description: 'From finance and bookkeeping to operations and HR, we analyze the complete business ecosystem.',
    icon: <Layers className="w-6 h-6" />,
    metric: '88%',
    metricLabel: 'Full-Domain Coverage',
    percentage: 88,
    accentFrom: 'from-purple-500',
    accentTo: 'to-violet-500',
  },
  {
    title: 'Customized Solutions',
    description: 'Every business is unique. Our solutions are custom-designed according to your specific goals and budget.',
    icon: <Sliders className="w-6 h-6" />,
    metric: '100%',
    metricLabel: 'Bespoke Strategy Rate',
    percentage: 100,
    accentFrom: 'from-amber-500',
    accentTo: 'to-orange-500',
  },
  {
    title: 'Long-Term Partnership',
    description: 'We do not just advise and leave; we work as an extended, committed partner of your organization.',
    icon: <Handshake className="w-6 h-6" />,
    metric: '89%',
    metricLabel: '3+ Year Client Retention',
    percentage: 89,
    accentFrom: 'from-rose-500',
    accentTo: 'to-pink-500',
  },
];

interface ProgressBarProps {
  percentage: number;
  accentFrom: string;
  accentTo: string;
  trigger: boolean;
  delay: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage, accentFrom, accentTo, trigger, delay }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const t = setTimeout(() => setWidth(percentage), delay);
    return () => clearTimeout(t);
  }, [trigger, percentage, delay]);

  return (
    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${accentFrom} ${accentTo} transition-all duration-[1200ms] ease-out`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

export const WhyChooseUs: React.FC = () => {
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
    <section id="why-choose-us" ref={sectionRef} className="py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200 overflow-hidden">
      {/* Subtle dot-grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.4,
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 bg-blue-50/90 border border-blue-200/90 px-4 py-1.5 rounded-full text-blue-700 text-xs font-bold tracking-widest uppercase shadow-2xs">
            <TrendingUp className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Why Choose Accounticca</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-slate-900 tracking-tight leading-tight">
            More Than Consultancy — We Become Your Growth Partner
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Discover why entrepreneurs, startups, and established enterprises across industries trust Accounticca for their strategic evolution.
          </p>
        </AnimatedSection>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, idx) => (
            <AnimatedSection
              key={idx}
              animation="fade-up"
              delay={(idx % 3) * 100}
              duration={600}
            >
              <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 space-y-4 h-full group">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accentFrom} ${item.accentTo} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>

                <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-blue-700 transition">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>

                {/* KPI Progress Bar */}
                <div className="pt-2 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">{item.metricLabel}</span>
                    <span className={`font-extrabold text-sm bg-gradient-to-r ${item.accentFrom} ${item.accentTo} bg-clip-text text-transparent`}>
                      {item.metric}
                    </span>
                  </div>
                  <ProgressBar
                    percentage={item.percentage}
                    accentFrom={item.accentFrom}
                    accentTo={item.accentTo}
                    trigger={triggered}
                    delay={idx * 200}
                  />
                </div>
              </div>
            </AnimatedSection>
          ))}

          {/* E-Lawyers Partnership Highlight Card */}
          <AnimatedSection animation="fade-up" delay={200} duration={600}>
            <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50/50 border border-blue-200 rounded-2xl p-6 shadow-md space-y-4 flex flex-col justify-between h-full">
              <div>
                <div className="inline-block bg-blue-600 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-full mb-3">
                  E-Lawyers Ecosystem
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900">Seamless Advisory Integration</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Need corporate legal structuring or compliance alongside business growth? Seamlessly coordinate with the E-Lawyers ecosystem for complete 360-degree coverage.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-blue-100">
                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-slate-500 font-medium">Legal + Business Synergy</span>
                  <span className="font-extrabold text-blue-600 ml-auto">360°</span>
                </div>
                <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-[1400ms] ease-out"
                    style={{ width: triggered ? '100%' : '0%' }}
                  />
                </div>
                <div className="flex items-center space-x-2 text-blue-600 text-xs font-semibold pt-1">
                  <CheckCircle className="w-4 h-4" />
                  <span>Unified Business &amp; Legal Synergy</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};
