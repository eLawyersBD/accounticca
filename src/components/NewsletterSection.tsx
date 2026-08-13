import React, { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import {
  Mail, Send, CheckCircle2, Sparkles, ShieldCheck, ArrowRight,
  BookOpen, Calculator, TrendingUp, Users
} from 'lucide-react';

const BENEFITS = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: 'Weekly Insights',
    desc: 'Curated SME growth tips & strategies every Thursday.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    icon: <Calculator className="w-5 h-5" />,
    title: 'Tax & Compliance',
    desc: 'Finance Act 2026 updates, deadlines & filing guides.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: 'Free Templates',
    desc: 'Business plans, financial models & HR frameworks.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
];

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid business email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
    }, 600);
  };

  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden border-t border-b border-slate-800">
      {/* Ambient glows */}
      <div className="absolute -top-24 right-10 w-[500px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection animation="fade-up">
          {/* Main Card with gradient animated border effect */}
          <div className="relative rounded-3xl overflow-hidden">
            {/* Gradient border simulation */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 via-indigo-500/20 to-blue-600/30 rounded-3xl" />
            <div className="absolute inset-[1px] bg-gradient-to-r from-slate-800/95 via-slate-800/90 to-slate-900/95 rounded-3xl" />

            <div className="relative p-8 sm:p-12">
              {/* Social proof bar */}
              <div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b border-slate-700/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Joined by <span className="text-white font-extrabold">2,500+</span> SME founders, CFOs &amp; executives</span>
                </div>
                <div className="flex items-center gap-1.5 ml-auto">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                  <span className="text-xs text-slate-400 ml-1">4.9/5 Rating</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Text content */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-medium tracking-wide uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Accounticca Executive Insights</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                    Stay Ahead with Strategic Advisory Briefings
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Receive weekly curated insights on financial optimization, legal compliance, and business growth strategies—delivered straight to your inbox.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                    <span className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>No spam, strictly actionable guides</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>Unsubscribe anytime in 1-click</span>
                    </span>
                  </div>

                  {/* Benefit Icons */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {BENEFITS.map((b, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl border ${b.border} ${b.bg}/10 flex flex-col items-center text-center gap-1.5 group hover:scale-105 transition-transform duration-200`}
                      >
                        <div className={`${b.color} opacity-80 group-hover:opacity-100 transition`}>{b.icon}</div>
                        <p className="text-[11px] font-bold text-white">{b.title}</p>
                        <p className="text-[10px] text-slate-400 leading-relaxed hidden sm:block">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form / Subscription box */}
                <div className="lg:col-span-6">
                  {subscribed ? (
                    <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-8 text-center space-y-4 animate-fade-in">
                      <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-400/30 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-success-pop">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h4 className="text-xl font-serif font-bold text-white">Subscription Confirmed!</h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Thank you! We've sent a confirmation to{' '}
                        <span className="text-emerald-300 font-medium">{email}</span>{' '}
                        along with your free Business Health Checklist.
                      </p>
                      <button
                        onClick={() => { setSubscribed(false); setEmail(''); }}
                        className="text-xs text-slate-400 hover:text-white underline inline-block transition"
                      >
                        Subscribe another email
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 space-y-4">
                        <p className="text-sm font-semibold text-white">Get your free subscription now</p>
                        <form onSubmit={handleSubmit} className="space-y-3">
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                              <Mail className="w-5 h-5" />
                            </div>
                            <input
                              type="email"
                              id="newsletter-email"
                              value={email}
                              onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
                              placeholder="Enter your business email"
                              className="w-full pl-11 pr-4 py-4 rounded-xl bg-slate-900/90 border border-slate-600 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition"
                            />
                          </div>

                          {error && (
                            <p className="text-xs text-rose-400 pl-1 font-medium">{error}</p>
                          )}

                          <button
                            type="submit"
                            id="newsletter-submit"
                            disabled={loading}
                            className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-sm transition flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/30 disabled:opacity-50 animate-glow-pulse"
                          >
                            {loading ? (
                              <span>Subscribing...</span>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                <span>Subscribe &amp; Get Free Resources</span>
                              </>
                            )}
                          </button>
                        </form>
                        <p className="text-[11px] text-slate-500 text-center">
                          By subscribing, you agree to Accounticca's privacy terms. We protect your data.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
