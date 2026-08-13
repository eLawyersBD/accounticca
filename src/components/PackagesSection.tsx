import React, { useState } from 'react';
import { PACKAGES_DATA } from '../data/consultancyData';
import { CheckCircle2, Sparkles, ArrowRight, Tag, Check, X } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

// Indicative pricing ranges per package (monthly, in BDT)
const PACKAGE_PRICING: Record<string, { monthly: string; annual: string; annualSaving: string }> = {
  // Keyed by package position index
  '0': { monthly: 'From BDT 12,000', annual: 'From BDT 9,600', annualSaving: 'Save BDT 28,800/yr' },
  '1': { monthly: 'From BDT 25,000', annual: 'From BDT 20,000', annualSaving: 'Save BDT 60,000/yr' },
  '2': { monthly: 'Custom Quote',    annual: 'Custom Quote',    annualSaving: 'Volume Discounts' },
};

// Comparison feature matrix
const COMPARISON_FEATURES = [
  { label: 'Business Health Assessment',         values: [true, true, true] },
  { label: 'Monthly Financial Reporting',         values: [true, true, true] },
  { label: 'Strategy & Planning Sessions',        values: [false, true, true] },
  { label: 'Process Optimization Audit',          values: [false, true, true] },
  { label: 'HR & Organizational Design',          values: [false, true, true] },
  { label: 'Finance Act 2026 Compliance',         values: [true, true, true] },
  { label: 'Dedicated Advisory Manager',          values: [false, false, true] },
  { label: 'Custom Automation Implementation',    values: [false, false, true] },
  { label: 'Board-Level KPI Dashboard',           values: [false, false, true] },
  { label: 'Priority 24/7 Support',               values: [false, false, true] },
];

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="packages" className="py-24 bg-slate-50 text-slate-900 relative border-b border-slate-200 overflow-hidden">
      {/* Subtle background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-50/90 border border-blue-200/90 px-4 py-1.5 rounded-full text-blue-700 text-xs font-bold tracking-widest uppercase shadow-2xs">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Tailored Consultancy Plans</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-slate-900 tracking-tight leading-tight">
            Business Consultancy Packages
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Choose a structured advisory package designed for your business stage, or request a custom-tailored enterprise solution.
          </p>
        </AnimatedSection>

        {/* ── Billing Toggle ── */}
        <AnimatedSection animation="fade-up" delay={80} className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-4 bg-white border border-slate-200 rounded-full p-1.5 shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                !isAnnual
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setIsAnnual(true)}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                isAnnual
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Annual
              <span className="absolute -top-3 -right-2 bg-emerald-500 text-white text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full leading-tight">
                Save 20%
              </span>
            </button>
          </div>
        </AnimatedSection>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg, idx) => {
            const pricing = PACKAGE_PRICING[String(idx)];
            const priceText = isAnnual ? pricing?.annual : pricing?.monthly;
            const savingText = isAnnual ? pricing?.annualSaving : null;

            return (
              <AnimatedSection
                key={pkg.id}
                animation={pkg.popular ? "zoom-in" : "fade-up"}
                delay={idx * 150}
                duration={650}
                className="h-full"
              >
                <div
                  className={`rounded-2xl p-8 flex flex-col justify-between relative transition-all duration-300 h-full overflow-hidden
                    ${pkg.popular
                      ? 'bg-white border-2 border-blue-600 shadow-xl shadow-blue-500/15 lg:scale-105 z-10'
                      : 'bg-white border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg'
                    }`}
                >
                  {/* Shimmer overlay on popular card */}
                  {pkg.popular && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                      <div className="absolute -top-px left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500" />
                    </div>
                  )}

                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                      Most Popular for SMEs
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{pkg.targetAudience}</span>
                      <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">{pkg.name}</h3>
                      <p className="text-slate-600 text-sm mt-2 leading-relaxed">{pkg.description}</p>
                    </div>

                    {/* Pricing Display */}
                    {priceText && (
                      <div className="bg-slate-50 rounded-xl px-4 py-3 border border-slate-200 space-y-1">
                        <div className="flex items-center gap-2">
                          <Tag className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span className="text-sm font-bold text-slate-900">{priceText}</span>
                        </div>
                        {savingText && (
                          <span className="inline-block text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            🎉 {savingText}
                          </span>
                        )}
                        {!isAnnual && idx < 2 && (
                          <p className="text-[10px] text-slate-400">Switch to Annual to save 20%</p>
                        )}
                      </div>
                    )}

                    <div className="border-t border-slate-200 pt-6 space-y-3">
                      <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Includes:</div>
                      <ul className="space-y-3">
                        {pkg.features.map((feat, featureIdx) => (
                          <li key={featureIdx} className="flex items-start space-x-3 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-8 mt-8 border-t border-slate-200">
                    <button
                      onClick={() => onSelectPackage(pkg.name)}
                      className={`w-full py-3.5 rounded-full font-bold text-sm transition flex items-center justify-center space-x-2 ${
                        pkg.popular
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 animate-glow-pulse'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200'
                      }`}
                    >
                      <span>Inquire About {pkg.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* ── Feature Comparison Toggle ── */}
        <AnimatedSection animation="fade-up" delay={300} className="mt-14 text-center">
          <button
            onClick={() => setShowComparison(prev => !prev)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition underline underline-offset-4"
          >
            <Sparkles className="w-4 h-4" />
            {showComparison ? 'Hide Full Comparison Table' : 'View Full Feature Comparison'}
          </button>
        </AnimatedSection>

        {/* ── Comparison Table ── */}
        {showComparison && (
          <AnimatedSection animation="fade-up" delay={50} className="mt-8 overflow-x-auto">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-4 bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 px-4 py-3">
                <div className="col-span-1">Feature</div>
                {PACKAGES_DATA.map((pkg) => (
                  <div key={pkg.id} className={`text-center ${pkg.popular ? 'text-blue-600' : ''}`}>
                    {pkg.name}
                  </div>
                ))}
              </div>

              {/* Table Rows */}
              {COMPARISON_FEATURES.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className={`grid grid-cols-4 px-4 py-3 text-sm border-b border-slate-100 last:border-0 items-center
                    ${rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}`}
                >
                  <div className="col-span-1 text-slate-700 font-medium">{row.label}</div>
                  {row.values.map((val, vIdx) => (
                    <div key={vIdx} className="flex justify-center">
                      {val ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300" />
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </AnimatedSection>
        )}

      </div>
    </section>
  );
};
