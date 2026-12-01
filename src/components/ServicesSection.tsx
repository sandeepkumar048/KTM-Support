import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SERVICE_PILLARS } from '../data/equipment';

interface ServicesSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(SERVICE_PILLARS[0].id);
  const activeService =
    SERVICE_PILLARS.find((pillar) => pillar.id === activeId) ?? SERVICE_PILLARS[0];

  return (
    <section id="services" className="py-16 lg:py-24 bg-brand-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-display font-semibold text-accent-600 mb-2">
            Biomedical Engineering &amp; Logistics
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-brand-900"
            style={{ textWrap: 'balance' }}
          >
            End-to-end technical support from site readiness to annual calibration
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Acquiring diagnostic instrumentation is only the first step. K.T.M. Support
            Pvt. Ltd. pairs every analyzer with certified Kathmandu biomedical engineers,
            spare-parts inventory, and temperature-monitored reagent replenishment.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left numbered capability navigation */}
          <div
            role="tablist"
            aria-label="Biomedical services"
            className="lg:col-span-5 border border-slate-200 rounded-2xl bg-white divide-y divide-slate-200 overflow-hidden"
          >
            {SERVICE_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activeService.id;
              return (
                <button
                  key={pillar.id}
                  id={`service-tab-${pillar.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${pillar.id}`}
                  onClick={() => setActiveId(pillar.id)}
                  className={`relative w-full text-left px-6 py-5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand-800 ${
                    isSelected
                      ? 'text-brand-900'
                      : 'bg-white text-slate-700 hover:bg-brand-50/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-active-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute inset-0 bg-brand-100/60 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10 flex items-baseline justify-between gap-4">
                    <span className="font-display text-base font-semibold text-brand-900">
                      <span className="font-mono text-sm text-brand-800 mr-2.5">
                        {pillar.index}.
                      </span>
                      {pillar.shortTitle}
                    </span>
                    <span
                      className={`text-xs font-mono whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-accent-600 font-medium' : 'text-slate-500'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'View'}
                    </span>
                  </div>
                  <p className="relative z-10 mt-1.5 text-xs text-slate-500 pl-8">
                    {pillar.standard}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right active service detail panel with smooth transition */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                id={`service-panel-${activeService.id}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${activeService.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-mono text-brand-800">
                  {activeService.index}. Capability Specification · {activeService.standard}
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-brand-900">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeService.summary}
                </p>

                {/* SLA Response Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-brand-50">
                  <div className="p-4">
                    <span className="block text-xs text-slate-500">
                      Kathmandu Valley SLA
                    </span>
                    <span className="mt-1 block font-mono tabular-nums text-sm font-medium text-brand-900">
                      {activeService.kathmanduSla}
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="block text-xs text-slate-500">
                      Provincial / Out-of-Valley SLA
                    </span>
                    <span className="mt-1 block font-mono tabular-nums text-sm font-medium text-brand-900">
                      {activeService.outOfValleySla}
                    </span>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h4 className="text-xs font-display font-medium text-slate-500 mb-3">
                    Documented Scope &amp; Deliverables
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5">
                    {activeService.deliverables.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Available for both KTM Support installations and third-party clinical labs.
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequestService(activeService.shortTitle)}
                    className="group inline-flex items-center gap-2 px-6 py-2.5 text-sm font-display font-medium text-white bg-brand-900 rounded-full hover:bg-brand-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
                  >
                    <span>Request {activeService.shortTitle}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
