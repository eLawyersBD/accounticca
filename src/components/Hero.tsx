import React, { useState, useEffect } from 'react';
import { ShieldCheck, TrendingUp, Users, Award, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

interface HeroProps {
  onOpenConsultation: () => void;
  onOpenMeeting: () => void;
  onOpenHealthAssessment: () => void;
}

const TYPEWRITER_WORDS = ['Confidence', 'Clarity', 'Growth', 'Success'];

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onOpenMeeting,
  onOpenHealthAssessment
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedWord, setDisplayedWord] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const target = TYPEWRITER_WORDS[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedWord.length < target.length) {
      timeout = setTimeout(() => setDisplayedWord(target.slice(0, displayedWord.length + 1)), 80);
    } else if (!isDeleting && displayedWord.length === target.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedWord.length > 0) {
      timeout = setTimeout(() => setDisplayedWord(displayedWord.slice(0, -1)), 45);
    } else if (isDeleting && displayedWord.length === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayedWord, isDeleting, wordIndex]);

  return (
    <section id="home" className="relative bg-slate-50 text-slate-900 border-b border-slate-200 overflow-hidden py-20 lg:py-28">

      {/* Animated Dot-Grid Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #94a3b8 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.3,
        }}
      />

      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-500/12 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-sky-400/8 blur-[90px] rounded-full pointer-events-none" />

      {/* Background Pinned Pictures (PinPictures Layer) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-20 sm:opacity-25 lg:opacity-30">
        {/* Pinned Picture 1 - Top Left */}
        <div className="absolute top-6 left-[-2rem] sm:left-4 lg:left-12 transform -rotate-6 w-40 sm:w-52 bg-white p-2 sm:p-2.5 rounded-xl shadow-2xl border border-slate-200/80 animate-float-slow">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-5 h-5 bg-red-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-red-200 rounded-full" />
          </div>
          <div className="overflow-hidden rounded-lg aspect-[4/3] bg-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" 
              alt="Corporate Headquarters" 
              className="w-full h-full object-cover grayscale brightness-105 contrast-110"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[10px] text-slate-500 font-serif text-center mt-1.5 italic">Accounticca HQ</p>
        </div>

        {/* Pinned Picture 2 - Bottom Left */}
        <div className="absolute bottom-8 left-10 lg:left-24 transform rotate-6 w-44 sm:w-56 bg-white p-2 sm:p-2.5 rounded-xl shadow-2xl border border-slate-200/80 hidden sm:block animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-5 h-5 bg-blue-600 rounded-full border-2 border-white shadow-md flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-blue-200 rounded-full" />
          </div>
          <div className="overflow-hidden rounded-lg aspect-[4/3] bg-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" 
              alt="Advisory Team" 
              className="w-full h-full object-cover grayscale brightness-105 contrast-110"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[10px] text-slate-500 font-serif text-center mt-1.5 italic">Executive Strategy Session</p>
        </div>

        {/* Pinned Picture 3 - Top Right */}
        <div className="absolute top-10 right-4 lg:right-16 transform rotate-3 w-40 sm:w-52 bg-white p-2 sm:p-2.5 rounded-xl shadow-2xl border border-slate-200/80 hidden lg:block animate-float-slow" style={{ animationDelay: '0.8s' }}>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-emerald-200 rounded-full" />
          </div>
          <div className="overflow-hidden rounded-lg aspect-[4/3] bg-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80" 
              alt="Financial Planning" 
              className="w-full h-full object-cover grayscale brightness-105 contrast-110"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-[10px] text-slate-500 font-serif text-center mt-1.5 italic">Financial Performance Analytics</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <AnimatedSection animation="fade-right" className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-50/90 border border-blue-200/90 px-4 py-1.5 rounded-full text-blue-700 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-2xs">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Part of the E-Lawyers Ecosystem • Beyond Legal Services</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-extrabold font-serif tracking-tight text-slate-900 leading-[1.12] lg:leading-[1.08]">
              Build, Manage &amp; Grow Your Business With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 inline-flex items-baseline">
                {displayedWord || <span className="opacity-0">C</span>}
                <span className="w-[3px] h-[0.85em] bg-blue-600 ml-0.5 mb-0.5 rounded animate-blink inline-block align-middle shrink-0" />
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mt-4">
              Accounticca provides professional business consultancy solutions designed to help entrepreneurs, startups, SMEs, and growing companies build strong foundations, improve operational efficiency, strengthen financial management, and achieve sustainable growth.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={onOpenConsultation}
                className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base transition shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-3 group animate-glow-pulse"
              >
                <span>Get Business Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onOpenMeeting}
                className="px-8 py-4 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-semibold text-base transition flex items-center justify-center space-x-3 shadow-sm"
              >
                <span>Schedule a Meeting</span>
              </button>
            </div>

            {/* Free Tool Banner Callout */}
            <div className="pt-4">
              <div 
                onClick={onOpenHealthAssessment}
                className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-md hover:border-blue-500/50 transition cursor-pointer flex items-center justify-between group hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition">Free Business Health Assessment Scorecard</h3>
                    <p className="text-xs text-slate-500">Evaluate your business across 6 core operational dimensions in 3 minutes.</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-blue-600 underline whitespace-nowrap pl-2">Start Assessment →</span>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-sm text-slate-700">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Financial Advisory</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Process Optimization</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>SME Growth Strategy</span>
              </div>
            </div>

          </AnimatedSection>

          {/* Hero Visual Card / Stats Grid */}
          <AnimatedSection animation="fade-left" delay={150} className="lg:col-span-5">
            <div className="relative bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-200/60">
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Growth Partner
              </div>

              <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">Expert Advisory at Every Stage</h3>
              <p className="text-sm text-slate-500 mb-6">From business planning and accounting systems to HR solutions, automation, and scaling.</p>

              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex items-center space-x-4 hover:border-blue-200 transition group">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Strategic Excellence</h4>
                    <p className="text-xs text-slate-500">Transforming operational challenges into sustainable growth opportunities.</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex items-center space-x-4 hover:border-indigo-200 transition group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Extended Team Support</h4>
                    <p className="text-xs text-slate-500">Outsourced accounting, reporting, and advisory without internal overhead.</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex items-center space-x-4 hover:border-emerald-200 transition group">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Proven Methodology</h4>
                    <p className="text-xs text-slate-500">Assessment → Strategy → Implementation → Continuous Monitoring.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span>Direct Contact: info@accounticca.com</span>
                <span className="text-blue-600 font-semibold">www.accounticca.com</span>
              </div>

            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
};
