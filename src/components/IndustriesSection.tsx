import React, { useState } from 'react';
import { INDUSTRIES_DATA } from '../data/consultancyData';
import { AnimatedSection } from './AnimatedSection';
import {
  Rocket, ShoppingCart, Factory, Smile, Truck, Scale, Building2,
  CheckCircle2, ArrowRight, ChevronDown, ChevronUp
} from 'lucide-react';

interface IndustrySectionProps {
  onSelectIndustry?: (industryTitle: string) => void;
}

const INDUSTRY_ACCENT: Record<string, { icon: string; from: string; to: string; light: string; border: string; text: string }> = {
  Rocket:       { icon: 'Rocket',       from: 'from-blue-500',   to: 'to-indigo-600',  light: 'bg-blue-50',   border: 'border-blue-200', text: 'text-blue-700' },
  ShoppingCart: { icon: 'ShoppingCart', from: 'from-purple-500', to: 'to-violet-600',  light: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700' },
  Factory:      { icon: 'Factory',      from: 'from-orange-500', to: 'to-amber-600',   light: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700' },
  Smile:        { icon: 'Smile',        from: 'from-emerald-500',to: 'to-teal-600',    light: 'bg-emerald-50',border: 'border-emerald-200', text: 'text-emerald-700' },
  Truck:        { icon: 'Truck',        from: 'from-sky-500',    to: 'to-cyan-600',    light: 'bg-sky-50',    border: 'border-sky-200', text: 'text-sky-700' },
  Scale:        { icon: 'Scale',        from: 'from-rose-500',   to: 'to-pink-600',    light: 'bg-rose-50',   border: 'border-rose-200', text: 'text-rose-700' },
  default:      { icon: 'Building2',    from: 'from-slate-500',  to: 'to-slate-700',   light: 'bg-slate-50',  border: 'border-slate-200', text: 'text-slate-700' },
};

const INDUSTRY_SERVICES: Record<string, string[]> = {
  Rocket:       ['Business Model Design', 'Startup Financial Planning', 'Investor Pitch Preparation'],
  ShoppingCart: ['Retail Analytics & KPIs', 'E-Commerce Process Automation', 'Inventory & Supply Management'],
  Factory:      ['Operational Cost Analysis', 'Manufacturing Process Optimization', 'ERP & Systems Integration'],
  Smile:        ['Client Satisfaction Metrics', 'Service Delivery SOPs', 'HR & Team Development'],
  Truck:        ['Route & Cost Optimization', 'Fleet Management Strategy', 'Supply Chain Financial Control'],
  Scale:        ['Compliance Management', 'Legal Entity Structuring', 'Regulatory Reporting Systems'],
};

export const IndustriesSection: React.FC<IndustrySectionProps> = ({ onSelectIndustry }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getAccent = (iconName: string) =>
    INDUSTRY_ACCENT[iconName] || INDUSTRY_ACCENT.default;

  const getIndustryIcon = (iconName: string, className = 'w-6 h-6 text-white') => {
    switch (iconName) {
      case 'Rocket':       return <Rocket className={className} />;
      case 'ShoppingCart': return <ShoppingCart className={className} />;
      case 'Factory':      return <Factory className={className} />;
      case 'Smile':        return <Smile className={className} />;
      case 'Truck':        return <Truck className={className} />;
      case 'Scale':        return <Scale className={className} />;
      default:             return <Building2 className={className} />;
    }
  };

  const getServices = (iconName: string): string[] =>
    INDUSTRY_SERVICES[iconName] || ['Strategic Advisory', 'Financial Management', 'Process Optimization'];

  return (
    <section id="industries" className="py-24 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      {/* Subtle dot-grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #e2e8f0 1.5px, transparent 1.5px)',
          backgroundSize: '30px 30px',
          opacity: 0.6,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 bg-blue-50/90 border border-blue-200/90 px-4 py-1.5 rounded-full text-blue-700 text-xs font-bold tracking-widest uppercase shadow-2xs">
            <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Industry Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-slate-900 tracking-tight leading-tight">
            Supporting Businesses Across Industries
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            Every sector has unique operational and financial nuances. Our consultants bring cross-industry domain expertise tailored to your specific ecosystem.
          </p>
        </AnimatedSection>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind, index) => {
            const accent = getAccent(ind.icon);
            const isExpanded = expandedId === ind.id;
            const services = getServices(ind.icon);

            return (
              <AnimatedSection
                key={ind.id}
                animation="fade-up"
                delay={(index % 3) * 100}
                duration={600}
              >
                <div
                  className={`bg-white border rounded-2xl transition-all duration-300 shadow-sm group h-full overflow-hidden
                    ${isExpanded ? `${accent.border} shadow-xl ring-1 ring-offset-1` : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'}`}
                >
                  {/* Card Header */}
                  <div className="p-6 space-y-4">
                    {/* Icon + Title Row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accent.from} ${accent.to} flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        {getIndustryIcon(ind.icon)}
                      </div>

                      {/* Expand / Collapse Button */}
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : ind.id)}
                        className={`p-2 rounded-xl border transition text-xs font-semibold flex items-center gap-1
                          ${isExpanded
                            ? `${accent.light} ${accent.border} ${accent.text}`
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                          }`}
                        aria-label={isExpanded ? 'Collapse' : 'See services'}
                      >
                        {isExpanded ? (
                          <><ChevronUp className="w-4 h-4" /><span className="hidden sm:inline">Less</span></>
                        ) : (
                          <><ChevronDown className="w-4 h-4" /><span className="hidden sm:inline">Services</span></>
                        )}
                      </button>
                    </div>

                    <div>
                      <h3 className={`text-xl font-serif font-bold text-slate-900 transition mb-2 ${isExpanded ? accent.text : 'group-hover:text-blue-600'}`}>
                        {ind.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {ind.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center space-x-2 text-xs text-blue-600 font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{ind.keyMetrics}</span>
                    </div>
                  </div>

                  {/* Expandable Panel */}
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-in-out
                      ${isExpanded ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className={`px-6 pb-6 pt-0 ${accent.light} border-t ${accent.border}`}>
                      <p className={`text-[11px] font-bold uppercase tracking-widest ${accent.text} mb-3 pt-4`}>
                        Key Services for this Industry
                      </p>
                      <ul className="space-y-2 mb-4">
                        {services.map((svc, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-sm text-slate-700">
                            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${accent.from} ${accent.to} shrink-0`} />
                            {svc}
                          </li>
                        ))}
                      </ul>
                      {onSelectIndustry && (
                        <button
                          onClick={() => onSelectIndustry(ind.title)}
                          className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full
                            bg-gradient-to-r ${accent.from} ${accent.to} text-white shadow-md hover:opacity-90 transition`}
                        >
                          <span>Get Industry-Specific Advisory</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

      </div>
    </section>
  );
};
