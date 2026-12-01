import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { DiagnosticEquipment } from '../data/equipment';
import { ResilientImage } from './ResilientImage';

interface EquipmentModalProps {
  equipment: DiagnosticEquipment | null;
  onClose: () => void;
  onInquireEquipment: (equipment: DiagnosticEquipment) => void;
}

export function EquipmentModal({
  equipment,
  onClose,
  onInquireEquipment,
}: EquipmentModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!equipment) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [equipment, onClose]);

  return (
    <AnimatePresence>
      {equipment && (
        <motion.div
          key="equipment-modal-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-950/60 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            key={equipment.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="equipment-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-brand-800">
                    {equipment.manufacturerName}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{equipment.category}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-slate-700">{equipment.model}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{equipment.availability}</span>
                </p>
                <h2
                  id="equipment-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-brand-900"
                >
                  {equipment.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close specifications dialog"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:text-brand-900 hover:bg-brand-50 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div
                  className={`md:col-span-5 aspect-4/3 border border-slate-200 rounded-xl overflow-hidden ${
                    equipment.imageFit === 'contain'
                      ? 'bg-white p-4 flex items-center justify-center'
                      : 'bg-slate-100'
                  }`}
                >
                  <ResilientImage
                    src={equipment.image}
                    alt={equipment.imageAlt}
                    fallbackTitle={equipment.name}
                    className={`w-full h-full ${
                      equipment.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>

                <div className="md:col-span-7 space-y-4">
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {equipment.clinicalOverview}
                  </p>

                  <div className="pt-4 border-t border-slate-200 space-y-2.5 text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                      <span className="text-slate-500 whitespace-nowrap shrink-0">
                        Partner Manufacturer
                      </span>
                      <a
                        href={equipment.manufacturerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-brand-800 hover:text-brand-900 hover:underline underline-offset-4 sm:justify-end"
                      >
                        <span>{equipment.manufacturerName}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                      <span className="text-slate-500 whitespace-nowrap shrink-0">
                        Compliance &amp; Standards
                      </span>
                      <span className="font-medium text-slate-900 sm:text-right">
                        {equipment.certifications.join(' · ')}
                      </span>
                    </div>
                    {equipment.vialColor && (
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                        <span className="text-slate-500 whitespace-nowrap shrink-0">
                          Cap Color &amp; Additive
                        </span>
                        <span className="inline-flex items-center gap-2 font-medium text-slate-900 sm:justify-end">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/10"
                            style={{ backgroundColor: equipment.vialColor.hex }}
                            aria-hidden="true"
                          />
                          <span>
                            {equipment.vialColor.label} · {equipment.vialColor.additive}
                          </span>
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                      <span className="text-slate-500 whitespace-nowrap shrink-0">
                        {equipment.category === 'Reagents' || equipment.category === 'Vials'
                          ? 'Shelf Life & Supply'
                          : 'Warranty & Support'}
                      </span>
                      <span className="font-medium text-slate-900 sm:text-right">
                        {equipment.warranty}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <h3 className="text-xs font-display font-medium text-slate-500 mb-2">
                      Primary Clinical Applications
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                      {equipment.applications.map((application) => (
                        <li key={application}>{application}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Technical Specifications Matrix */}
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 mb-3">
                  Technical Specifications
                </h3>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-slate-200">
                    {equipment.specs.map((spec, index) => (
                      <div
                        key={spec.label}
                        className={`px-4 py-3.5 flex items-baseline justify-between gap-4 ${
                          index % 2 === 1 ? 'sm:border-l sm:border-slate-200' : ''
                        } ${index >= 2 ? 'sm:border-t sm:border-slate-200' : ''} bg-white`}
                      >
                        <dt className="text-xs text-slate-500">{spec.label}</dt>
                        <dd className="font-mono tabular-nums text-sm font-medium text-slate-900 text-right">
                          {spec.value}
                          {spec.unit && (
                            <span className="text-xs font-normal text-slate-500 ml-1.5">
                              {spec.unit}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 px-6 py-4 bg-brand-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-display font-medium text-brand-900 bg-white border border-brand-900/25 rounded-full hover:bg-brand-100/60 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => onInquireEquipment(equipment)}
                className="px-6 py-2.5 text-sm font-display font-medium text-white bg-brand-900 rounded-full hover:bg-brand-800 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                {equipment.category === 'Vials'
                  ? 'Inquire About Vial Supply'
                  : equipment.category === 'Reagents'
                    ? 'Inquire About Reagent Supply'
                    : 'Inquire About This System'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
