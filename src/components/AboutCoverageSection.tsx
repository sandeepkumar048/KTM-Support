import { motion, useReducedMotion } from 'motion/react';

export function AboutCoverageSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Corporate Profile */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-display font-semibold text-accent-600">
              About K.T.M. Support Pvt. Ltd.
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-brand-900"
              style={{ textWrap: 'balance' }}
            >
              A Kathmandu-based diagnostic supply partner built for clinical reliability
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Headquartered in Kathmandu, K.T.M. Support Pvt. Ltd. bridges international
              diagnostic manufacturers with hospitals, medical colleges, and independent
              pathology laboratories across Nepal.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Rather than acting as a one-time trading intermediary, our procurement,
              cold-chain logistics, and biomedical service teams remain accountable for
              instrument calibration, reagent availability, and regulatory documentation
              throughout the equipment lifecycle.
            </p>
          </div>

          <div className="lg:col-span-5 bg-brand-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
            <dl className="divide-y divide-slate-200/80 text-sm">
              <div className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-slate-500">Registered Entity</dt>
                <dd className="font-medium text-slate-900 text-right">
                  K.T.M. Support Pvt. Ltd.
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-slate-500">Headquarters</dt>
                <dd className="font-medium text-slate-900 text-right">
                  Sukedhara 04, Kathmandu, Nepal
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-slate-500">Partner Manufacturers</dt>
                <dd className="font-medium text-slate-900 text-right">
                  KOFA Biotech · Hightop Biotech · Goldsite Diagnostics
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-slate-500">Quality Alignment</dt>
                <dd className="font-medium text-slate-900 text-right">
                  ISO 13485 · CE-IVD · NPHL Documentation
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-slate-500">Client Sectors</dt>
                <dd className="font-medium text-slate-900 text-right">
                  Hospitals · Reference Labs · Public Health
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
