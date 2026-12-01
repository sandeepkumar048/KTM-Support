import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  DIAGNOSTIC_EQUIPMENT,
  PARTNER_BRANDS,
  type PartnerBrand,
  type PartnerId,
} from '../data/equipment';
import { resolveAssetUrl } from '../utils/assetUrl';

interface PartnersSectionProps {
  activePartner: PartnerId | 'All';
  onSelectPartner: (partnerId: PartnerId) => void;
}

// Repeat partner set twice per half-track (6 slots per half, 12 total) so the
// continuous horizontal showcase remains smoothly filled across wide viewports.
const MARQUEE_SEQUENCE: PartnerBrand[] = [
  ...PARTNER_BRANDS,
  ...PARTNER_BRANDS,
];

export function PartnersSection({
  activePartner,
  onSelectPartner,
}: PartnersSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="partners" className="border-b border-slate-200">
      {/* Continuous Associate Partners Logo Showcase Ribbon (matching reference video) */}
      <div className="bg-[#f4f6fb] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-center font-display uppercase font-bold tracking-[0.06em] text-brand-900"
            style={{
              fontSize: 'clamp(1.45rem, 2.2vw, 1.95rem)',
            }}
          >
            Our Associate Partners
          </h2>

          <div
            className="partner-marquee-viewport relative mt-9 overflow-hidden"
            aria-label="Associate diagnostic equipment manufacturing partners"
          >
            {/* Soft left & right edge fade masks */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#f4f6fb] via-[#f4f6fb]/85 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#f4f6fb] via-[#f4f6fb]/85 to-transparent"
              aria-hidden="true"
            />

            <div className="partner-marquee-track items-center">
              {[0, 1].map((trackIndex) => (
                <div
                  key={trackIndex}
                  aria-hidden={trackIndex === 1}
                  className="flex items-center shrink-0 gap-14 sm:gap-20 lg:gap-24 pr-14 sm:pr-20 lg:pr-24"
                >
                  {MARQUEE_SEQUENCE.map((partner, itemIndex) => {
                    const isActive = activePartner === partner.id;
                    return (
                      <button
                        key={`${trackIndex}-${partner.id}-${itemIndex}`}
                        type="button"
                        tabIndex={trackIndex === 1 ? -1 : 0}
                        onClick={() => onSelectPartner(partner.id)}
                        aria-label={`Explore ${partner.shortName} diagnostic systems`}
                        title={`Explore ${partner.shortName} products`}
                        className={`group shrink-0 inline-flex items-center justify-center px-3 py-2 rounded-lg transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800 ${
                          isActive ? 'ring-2 ring-brand-900/20 bg-white/80' : ''
                        }`}
                      >
                        <img
                          src={resolveAssetUrl(partner.logo)}
                          alt={trackIndex === 0 ? `${partner.shortName} official logo` : ''}
                          className={
                            partner.id === 'hightop'
                              ? 'h-9 sm:h-11 lg:h-[46px] aspect-[5.8/1] object-cover object-left'
                              : 'h-9 sm:h-11 lg:h-12 w-auto max-w-[230px] object-contain'
                          }
                        />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Partner Collaboration Overview */}
      <div className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-display font-semibold text-accent-600 mb-2">
                Global Manufacturing Collaborations
              </p>
              <h3
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-brand-900"
                style={{ textWrap: 'balance' }}
              >
                Partnered with three established international IVD manufacturers
              </h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                K.T.M. Support Pvt. Ltd. collaborates directly with KOFA Biotech, Hightop
                Biotech, and Goldsite Diagnostics to supply authentic clinical analyzers,
                matched reagents, and Kathmandu-based biomedical engineering support.
              </p>
            </div>
            <p className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
              3 Collaborated OEMs · Direct Reagent &amp; Parts Channel
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PARTNER_BRANDS.map((partner, index) => {
              const productCount = DIAGNOSTIC_EQUIPMENT.filter(
                (item) => item.manufacturerId === partner.id,
              ).length;
              const isSelected = activePartner === partner.id;

              return (
                <motion.article
                  key={partner.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.38,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(3,49,91,0.08)] ${
                    isSelected
                      ? 'bg-brand-50 border-brand-800 shadow-[0_8px_22px_rgba(3,49,91,0.08)]'
                      : 'bg-brand-50/55 border-slate-200 hover:border-brand-800/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
                    <img
                      src={resolveAssetUrl(partner.logo)}
                      alt={`${partner.shortName} logo`}
                      className={
                        partner.id === 'hightop'
                          ? 'h-7 sm:h-8 aspect-[5.8/1] object-cover object-left'
                          : 'h-7 sm:h-8 w-auto max-w-[180px] object-contain object-left'
                      }
                    />
                    <span className="text-xs font-mono tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                      {partner.established}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono text-brand-800">{partner.displayDomain}</span>
                    <span className="whitespace-nowrap">{partner.origin}</span>
                  </div>

                  <h4 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-brand-900">
                    {partner.shortName}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{partner.legalName}</p>

                  <p className="mt-3 text-xs font-medium text-brand-800 leading-snug">
                    {partner.specialty}
                  </p>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {partner.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex-1">
                    <h5 className="text-xs font-medium text-slate-500 mb-2">
                      Collaborated Product Lines
                    </h5>
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4 leading-relaxed">
                      {partner.collaboratedLines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectPartner(partner.id)}
                      aria-label={`View ${partner.shortName} products in catalog`}
                      className={`group/btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-display font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
                        isSelected
                          ? 'bg-brand-900 text-white hover:bg-brand-800'
                          : 'bg-white text-brand-900 border border-brand-900/25 hover:bg-brand-900 hover:text-white hover:border-brand-900'
                      }`}
                    >
                      <span>View Products ({productCount})</span>
                      <ArrowDownRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${partner.shortName} official website`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-brand-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
                    >
                      <span>Official Site</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
