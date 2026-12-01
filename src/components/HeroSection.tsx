import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import {
  DIAGNOSTIC_EQUIPMENT,
  type DiagnosticEquipment,
} from '../data/equipment';
import {
  formatAnimatedMetric,
  getNextShowcaseIndex,
} from '../utils/motionHelpers';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onContactClick: () => void;
  onSelectEquipment: (equipment: DiagnosticEquipment) => void;
}

const PROOF_METRICS = [
  {
    value: '140+',
    unit: 'Installations',
    label: 'Hospitals, medical colleges, and reference labs across Nepal',
  },
  {
    value: '4 hr',
    unit: 'Dispatch SLA',
    label: 'On-site biomedical engineer response inside Kathmandu Valley',
  },
  {
    value: '99.4%',
    unit: 'Mean Uptime',
    label: 'Recorded across active AMC-contracted clinical analyzers',
  },
  {
    value: '7',
    unit: 'Provinces',
    label: 'Temperature-logged 2–8 °C cold-chain reagent distribution',
  },
];

interface RotatingMachineSlot {
  id: string;
  headlineFocus: string;
  visualScaleClass: string;
}

const ROTATING_MACHINE_SLOTS: readonly RotatingMachineSlot[] = [
  {
    id: 'goldsite-gba-1000',
    headlineFocus: 'clinical chemistry.',
    visualScaleClass: 'scale-[1.24]',
  },
  {
    id: 'kofa-ai-180',
    headlineFocus: 'immunoassay labs.',
    visualScaleClass: 'scale-[1.18]',
  },
  {
    id: 'hightop-hty-1600',
    headlineFocus: 'rapid FIA testing.',
    visualScaleClass: 'scale-[1.06]',
  },
  {
    id: 'goldsite-gpp-100',
    headlineFocus: 'specific protein.',
    visualScaleClass: 'scale-[1.32]',
  },
  {
    id: 'hightop-hty-100',
    headlineFocus: 'portable POCT.',
    visualScaleClass: 'scale-[1.16] -translate-y-3',
  },
  {
    id: 'goldsite-gh-3100',
    headlineFocus: 'hematology labs.',
    visualScaleClass: 'scale-[1.22]',
  },
];

const ROTATE_INTERVAL_MS = 3200;

function AnimatedMetricValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      setDisplayValue(value);
      return;
    }

    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplayValue(formatAnimatedMetric(value, progress));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span
      ref={ref}
      className="font-display tabular-nums text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-brand-900"
    >
      {displayValue}
    </span>
  );
}

export function HeroSection({
  onExploreCatalog,
  onContactClick,
  onSelectEquipment,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const rotatingMachines = useMemo(
    () =>
      ROTATING_MACHINE_SLOTS.map((slot) => {
        const equipment = DIAGNOSTIC_EQUIPMENT.find((item) => item.id === slot.id);
        return equipment ? { ...slot, equipment } : null;
      }).filter(
        (entry): entry is RotatingMachineSlot & { equipment: DiagnosticEquipment } =>
          entry !== null,
      ),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isHovered || rotatingMachines.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) =>
        getNextShowcaseIndex(prev, rotatingMachines.length, 1),
      );
    }, ROTATE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, prefersReducedMotion, rotatingMachines.length]);

  const activeEntry = rotatingMachines[activeIndex] ?? rotatingMachines[0];
  const activeMachine = activeEntry?.equipment;
  const activeHeadlineFocus = activeEntry?.headlineFocus ?? 'IVD diagnostics.';
  const activeVisualScaleClass = activeEntry?.visualScaleClass ?? 'scale-100';

  return (
    <section
      id="top"
      className="relative bg-white border-b border-slate-200 overflow-x-clip"
    >
      {/* Subtle architectural grid softly masked to the editorial column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(3, 49, 91, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(3, 49, 91, 0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 52% 68% at 18% 30%, #000 15%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 52% 68% at 18% 30%, #000 15%, transparent 82%)',
        }}
      />

      {/* Right-edge docked quick-connect rail */}
      <aside
        aria-label="Quick contact links"
        className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 flex-col bg-white/95 backdrop-blur-sm border border-r-0 border-slate-200/90 rounded-l-xl shadow-[0_8px_24px_rgba(3,49,91,0.08)] overflow-hidden"
      >
        <a
          href="tel:+977014546800"
          aria-label="Call KTM Support at +977 01-4546800"
          title="Call +977 01-4546800"
          className="w-11 h-11 flex items-center justify-center text-brand-900 hover:bg-brand-50 hover:text-accent-600 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand-800"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href="mailto:supportktm@gmail.com"
          aria-label="Email KTM Support at supportktm@gmail.com"
          title="Email supportktm@gmail.com"
          className="w-11 h-11 flex items-center justify-center text-brand-900 hover:bg-brand-50 hover:text-accent-600 border-t border-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand-800"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href="#contact"
          aria-label="View Sukedhara 04, Kathmandu office and inquiry desk"
          title="Sukedhara 04, Kathmandu"
          className="w-11 h-11 flex items-center justify-center text-brand-900 hover:bg-brand-50 hover:text-accent-600 border-t border-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand-800"
        >
          <MapPin className="w-4 h-4" aria-hidden="true" />
        </a>
      </aside>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 lg:gap-8 items-center lg:items-start">
          {/* Left Hero Column (below dynamic showcase on phone & tablet) — Executive Editorial Typography & High-Clarity CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 order-2 lg:order-1 lg:col-span-6"
          >
            {/* Clean unboxed editorial kicker */}
            <div className="flex items-center gap-3 text-xs sm:text-[13px] font-display font-semibold text-accent-600">
              <span className="w-7 h-[2px] bg-accent-600 rounded-full" aria-hidden="true" />
              <span>Authorized IVD Partner · Kathmandu, Nepal</span>
            </div>

            <h1
              className="mt-5 font-display font-extrabold tracking-[-0.035em] leading-[1.05] text-brand-900"
              style={{
                fontSize: 'clamp(2.2rem, 4.3vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              <span className="block">One-stop solution</span>
              <span className="block">for modern</span>
              <span className="relative block h-[1.16em] overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={activeHeadlineFocus}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -22 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-0 block text-accent-600 whitespace-nowrap"
                  >
                    {activeHeadlineFocus}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-[16.5px] text-slate-600 leading-[1.72] max-w-[520px]">
              K.T.M. Support Pvt. Ltd. delivers turnkey clinical laboratory ecosystems
              across Nepal—combining automated analyzers from KOFA Biotech, Hightop
              Biotech, and Goldsite Diagnostics with validated 2–8 °C reagent supply and
              Kathmandu-based biomedical engineering.
            </p>

            {/* Primary + Secondary Action Pair */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={onExploreCatalog}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-brand-900 text-white hover:bg-brand-800 shadow-[0_10px_24px_rgba(3,49,91,0.22)] transition-colors duration-150 font-display text-sm sm:text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                <span>Explore Equipment Catalog</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={onContactClick}
                className="px-7 py-3.5 rounded-xl bg-white text-brand-900 border border-brand-900/20 hover:border-brand-900/50 hover:bg-brand-50/70 transition-colors duration-150 font-display text-sm sm:text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                Schedule Consultation
              </motion.button>
            </div>

            {/* Clean unboxed institutional metadata footer */}
            <div className="mt-9 pt-6 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[520px]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.06em] text-slate-400">
                  Authorized OEM Channels
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-medium text-brand-900">
                  KOFA · Hightop · Goldsite
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.06em] text-slate-400">
                  Kathmandu Technical Desk
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-mono tabular-nums font-medium text-brand-900">
                  <a
                    href="tel:+977014546800"
                    className="hover:text-accent-600 transition-colors"
                  >
                    +977 01-4546800
                  </a>
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-sans text-slate-600 font-normal">Sukedhara 04</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Column (above intro on phone & tablet) — Full-Scale Dynamic Frameless Single-by-Single Rotating Machine Showcase */}
          {activeMachine && (
            <div className="relative z-0 order-1 lg:order-2 lg:col-span-6 flex items-start justify-center lg:-mt-8">
              <div
                data-testid="hero-machine-rotator"
                data-active-model={activeMachine.model}
                role="region"
                aria-label="Rotating diagnostic analyzer showcase"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="hero-single-stage relative w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[560px] h-[290px] sm:h-[370px] lg:h-[480px] flex items-center justify-center"
                style={{ perspective: '1200px' }}
              >
                {/* Delicate counter-rotating clinical orbital geometry framed behind the full-scale machine */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 500"
                  className="pointer-events-none absolute inset-0 m-auto w-[96%] h-[96%] max-w-[500px] max-h-[500px]"
                >
                  <g className="hero-orbit-cw" style={{ transformOrigin: '250px 250px' }}>
                    <circle
                      cx="250"
                      cy="250"
                      r="236"
                      fill="none"
                      stroke="#005BAC"
                      strokeOpacity="0.11"
                      strokeWidth="1.25"
                      strokeDasharray="6 10"
                    />
                    <circle cx="250" cy="14" r="5" fill="#E60012" fillOpacity="0.9" />
                    <circle cx="250" cy="486" r="3.5" fill="#005BAC" fillOpacity="0.4" />
                  </g>

                  <g className="hero-orbit-ccw" style={{ transformOrigin: '250px 250px' }}>
                    <circle
                      cx="250"
                      cy="250"
                      r="198"
                      fill="none"
                      stroke="#004687"
                      strokeOpacity="0.09"
                      strokeWidth="1"
                      strokeDasharray="110 46 28 124"
                    />
                    <circle cx="448" cy="250" r="3.5" fill="#005BAC" fillOpacity="0.45" />
                  </g>
                </svg>

                {/* Soft grounded studio floor shadow beneath active machine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 w-[66%] h-8 rounded-full bg-brand-950/[0.08] blur-xl"
                />

                {/* Single active machine with simultaneous cross-sweep orbital rotation (zero blank gap) */}
                <AnimatePresence initial={false}>
                  <motion.button
                    key={activeMachine.id}
                    type="button"
                    onClick={() => onSelectEquipment(activeMachine)}
                    aria-label={`Inspect ${activeMachine.name}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            scale: 0.84,
                            x: 84,
                            rotateY: 26,
                          }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: 0,
                      rotateY: 0,
                    }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            scale: 0.84,
                            x: -84,
                            rotateY: -26,
                          }
                    }
                    transition={{
                      duration: 0.56,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group absolute inset-0 m-auto z-10 w-[92%] h-[92%] flex items-center justify-center bg-transparent border-0 p-1 mix-blend-multiply cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800 rounded-full"
                  >
                    <span
                      className={`w-full h-full flex items-center justify-center ${activeVisualScaleClass}`}
                    >
                      <img
                        src={resolveAssetUrl(activeMachine.image)}
                        alt={activeMachine.imageAlt}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    </span>
                  </motion.button>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        {/* Full-width 4-column Architectural KPI Proof Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-10 bg-white border border-slate-200/90 rounded-2xl shadow-[0_8px_28px_rgba(3,49,91,0.05)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90 overflow-hidden"
        >
          {PROOF_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="px-6 py-5 transition-colors duration-200 hover:bg-brand-50/55"
            >
              <div className="flex items-baseline gap-2">
                <AnimatedMetricValue value={metric.value} />
                <span className="text-xs font-display font-semibold text-accent-600">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 leading-snug">{metric.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
