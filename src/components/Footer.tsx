import { resolveAssetUrl } from '../utils/assetUrl';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-slate-300 border-t border-brand-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label="KTM Support Pvt. Ltd. — Back to top"
              className="inline-flex items-center overflow-hidden bg-white rounded-lg px-2 py-1"
            >
              <img
                src={resolveAssetUrl('/assets/aistudio/ktm-support-logo-blue-alt_9d692fb8.svg')}
                alt="KTM Support Pvt. Ltd."
                className="h-[64px] sm:h-[72px] w-auto object-contain shrink-0 -my-1.5 -mx-2"
              />
            </a>
            <p className="mt-4 text-sm text-slate-300/85 leading-relaxed max-w-sm">
              Clinical diagnostic equipment, cold-chain reagents, and biomedical
              maintenance engineering serving hospitals and pathology laboratories across
              Kathmandu and Nepal.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-white tracking-wide mb-3">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm text-slate-300/80">
              <li>
                <a href="#partners" className="hover:text-white transition-colors">
                  Manufacturing Partners
                </a>
              </li>
              <li>
                <a href="#equipment" className="hover:text-white transition-colors">
                  Diagnostic Equipment
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Biomedical Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold text-white tracking-wide mb-3">
              Kathmandu Headquarters
            </h2>
            <p className="text-sm text-slate-300/80 leading-relaxed">
              Sukedhara 04, Kathmandu
              <br />
              Bagmati Province, Nepal
            </p>
            <p className="mt-2 text-sm font-mono text-slate-200">
              <a href="tel:+977014546800" className="hover:text-white transition-colors">
                +977 01-4546800
              </a>
              <span className="mx-1.5 text-slate-400" aria-hidden="true">
                ·
              </span>
              <a
                href="mailto:supportktm@gmail.com"
                className="hover:text-white transition-colors"
              >
                supportktm@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} K.T.M. Support Pvt. Ltd. All rights reserved.</p>
          <p>ISO 13485 Aligned Supply · Kathmandu, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
