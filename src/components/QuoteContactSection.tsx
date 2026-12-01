import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NEPAL_PROVINCES } from '../data/equipment';
import {
  generateReferenceCode,
  hasValidationErrors,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
  type InquiryType,
  type SubmittedInquiry,
} from '../utils/catalogLogic';

interface ContactSectionProps {
  inquiryType: InquiryType;
  prefilledNote: string;
  submittedHistory: SubmittedInquiry[];
  onInquiryTypeChange: (type: InquiryType) => void;
  onSubmitSuccess: (record: SubmittedInquiry) => void;
}

const INQUIRY_TYPES: InquiryType[] = [
  'Product Information',
  'Reagent Supply',
  'Biomedical Service / AMC',
];

function AnimatedCheckmark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const prefersReducedMotion = useReducedMotion();
  const dimensions = size === 'sm' ? 'w-8 h-8' : 'w-11 h-11';
  const svgDimensions = size === 'sm' ? 'w-4 h-4' : 'w-6 h-6';

  return (
    <motion.span
      initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`${dimensions} rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`${svgDimensions} text-emerald-700`}
        aria-hidden="true"
      >
        <motion.circle
          cx="12"
          cy="12"
          r="9.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
        <motion.path
          d="M8.25 12.25L10.75 14.75L15.75 9.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.32, delay: 0.22, ease: 'easeOut' }}
        />
      </svg>
    </motion.span>
  );
}

export function QuoteContactSection({
  inquiryType,
  prefilledNote,
  submittedHistory,
  onInquiryTypeChange,
  onSubmitSuccess,
}: ContactSectionProps) {
  const [institution, setInstitution] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState(NEPAL_PROVINCES[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [latestSubmission, setLatestSubmission] = useState<SubmittedInquiry | null>(null);
  const [toastSubmission, setToastSubmission] = useState<SubmittedInquiry | null>(null);
  const [lastAppliedNote, setLastAppliedNote] = useState('');
  const prefersReducedMotion = useReducedMotion();

  if (prefilledNote && prefilledNote !== lastAppliedNote) {
    setNotes(prefilledNote);
    setLastAppliedNote(prefilledNote);
    setLatestSubmission(null);
  }

  useEffect(() => {
    if (!toastSubmission) return;
    const timer = window.setTimeout(() => {
      setToastSubmission(null);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [toastSubmission]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formValues: ContactFormValues = {
      inquiryType,
      institution,
      contactName,
      email,
      phone,
      province,
      notes,
    };

    const validationErrors = validateContactForm(formValues);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    const record: SubmittedInquiry = {
      referenceCode: generateReferenceCode(new Date()),
      submittedAt: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      form: formValues,
    };

    onSubmitSuccess(record);
    setLatestSubmission(record);
    setToastSubmission(record);
    setInstitution('');
    setContactName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10"
        >
          <p className="text-sm font-display font-semibold text-accent-600 mb-2">
            Contact &amp; Technical Desk
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-brand-900"
            style={{ textWrap: 'balance' }}
          >
            Connect with our Kathmandu diagnostic engineering team
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Reach out for product datasheets, clinical demonstrations, reagent logistics
            schedules, or biomedical maintenance support across Nepal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Kathmandu Office Directory + Support Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-base font-semibold text-brand-900">
                K.T.M. Support Pvt. Ltd. — Kathmandu Office
              </h3>
              <dl className="space-y-3.5 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Address</dt>
                  <dd className="text-slate-800 mt-0.5">
                    Sukedhara 04, Kathmandu, Nepal
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Phone</dt>
                  <dd className="font-mono text-slate-800 mt-0.5">
                    <a
                      href="tel:+977014546800"
                      className="hover:text-brand-800 hover:underline underline-offset-4 transition-colors"
                    >
                      +977 01-4546800
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Email</dt>
                  <dd className="font-mono text-slate-800 mt-0.5">
                    <a
                      href="mailto:supportktm@gmail.com"
                      className="hover:text-brand-800 hover:underline underline-offset-4 transition-colors"
                    >
                      supportktm@gmail.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Operating Hours</dt>
                  <dd className="text-slate-800 mt-0.5">
                    Sunday – Friday, 09:30 – 17:30 NPT (24/7 Emergency AMC Hotline)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-display text-sm font-semibold text-brand-900 pb-3 border-b border-slate-200">
                Documentation Available on Request
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc pl-5">
                <li>CE-IVD and ISO 13485 manufacturer compliance certificates</li>
                <li>Site preparation, power grounding, and LIS interface guides</li>
                <li>Annual maintenance (AMC/CMC) and calibration schedules</li>
                <li>2–8 °C provincial reagent dispatch schedules</li>
              </ul>
            </div>

            {/* Recent Submitted Inquiries */}
            {submittedHistory.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="font-display text-sm font-semibold text-brand-900 pb-3 border-b border-slate-200">
                  Recent Inquiries from This Browser
                </h3>
                <ul className="divide-y divide-slate-200 mt-1">
                  {submittedHistory.slice(0, 3).map((entry) => (
                    <li key={entry.referenceCode} className="py-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-medium text-brand-800">
                          {entry.referenceCode}
                        </span>
                        <span className="text-slate-500">{entry.submittedAt}</span>
                      </div>
                      <p className="mt-1 text-slate-800 font-medium">
                        {entry.form.institution} · {entry.form.inquiryType}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: Technical Inquiry Form or Confirmation Receipt */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {latestSubmission ? (
              <motion.div
                key={latestSubmission.referenceCode}
                role="status"
                aria-live="polite"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex items-start gap-3.5">
                  <AnimatedCheckmark size="md" />
                  <div>
                    <p className="text-xs font-mono text-emerald-800">
                      Inquiry Logged · Reference {latestSubmission.referenceCode}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-brand-900">
                      Message received by our Kathmandu team
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Thank you, {latestSubmission.form.contactName}. Our technical and
                      biomedical specialists will review your inquiry for{' '}
                      {latestSubmission.form.institution} and respond to{' '}
                      <span className="font-medium text-slate-900">
                        {latestSubmission.form.email}
                      </span>{' '}
                      within one business day.
                    </p>
                  </div>
                </div>

                <dl className="border border-slate-200 rounded-md divide-y divide-slate-200 text-sm bg-slate-50">
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Reference Number</dt>
                    <dd className="font-mono font-medium text-slate-900">
                      {latestSubmission.referenceCode}
                    </dd>
                  </div>
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Inquiry Category</dt>
                    <dd className="font-medium text-slate-900">
                      {latestSubmission.form.inquiryType}
                    </dd>
                  </div>
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Region</dt>
                    <dd className="font-medium text-slate-900 text-right">
                      {latestSubmission.form.province}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setLatestSubmission(null)}
                  className="px-6 py-2.5 text-sm font-display font-medium text-white bg-brand-900 rounded-full hover:bg-brand-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Inquiry Type Segmented Selector */}
                <div>
                  <span className="block text-sm font-display font-medium text-slate-900 mb-2">
                    Inquiry Topic
                  </span>
                  <div
                    role="group"
                    aria-label="Inquiry topic"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl"
                  >
                    {INQUIRY_TYPES.map((type) => {
                      const isSelected = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => onInquiryTypeChange(type)}
                          aria-pressed={isSelected}
                          className={`relative px-3 py-2 text-xs sm:text-sm font-display font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 ${
                            isSelected
                              ? 'text-brand-900 font-semibold'
                              : 'text-slate-600 hover:text-brand-900'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="inquiry-topic-active"
                              transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                              className="absolute inset-0 rounded-lg bg-white shadow-xs"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{type}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-institution"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Hospital / Laboratory Name <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="contact-institution"
                      name="institution"
                      type="text"
                      required
                      value={institution}
                      onChange={(event) => {
                        setInstitution(event.target.value);
                        if (errors.institution) {
                          setErrors((prev) => ({ ...prev, institution: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.institution)}
                      aria-describedby={
                        errors.institution ? 'contact-institution-error' : undefined
                      }
                      placeholder="e.g., Patan Diagnostic Center"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20 ${
                        errors.institution
                          ? 'border-rose-600 focus:border-rose-700'
                          : 'border-slate-300 focus:border-brand-800'
                      }`}
                    />
                    {errors.institution && (
                      <p
                        id="contact-institution-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-700"
                      >
                        {errors.institution}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-person"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Contact Person <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="contact-person"
                      name="contactName"
                      type="text"
                      required
                      value={contactName}
                      onChange={(event) => {
                        setContactName(event.target.value);
                        if (errors.contactName) {
                          setErrors((prev) => ({ ...prev, contactName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.contactName)}
                      aria-describedby={
                        errors.contactName ? 'contact-person-error' : undefined
                      }
                      placeholder="e.g., Dr. Ramesh Shrestha"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20 ${
                        errors.contactName
                          ? 'border-rose-600 focus:border-rose-700'
                          : 'border-slate-300 focus:border-brand-800'
                      }`}
                    />
                    {errors.contactName && (
                      <p
                        id="contact-person-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-700"
                      >
                        {errors.contactName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Work Email <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="lab@hospital.com.np"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20 ${
                        errors.email
                          ? 'border-rose-600 focus:border-rose-700'
                          : 'border-slate-300 focus:border-brand-800'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Phone / Mobile Number <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      placeholder="+977-9841002233"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-md placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20 ${
                        errors.phone
                          ? 'border-rose-600 focus:border-rose-700'
                          : 'border-slate-300 focus:border-brand-800'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-700"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-province"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Province / Region <span className="text-rose-700">*</span>
                  </label>
                  <select
                    id="contact-province"
                    name="province"
                    value={province}
                    onChange={(event) => setProvince(event.target.value)}
                    aria-invalid={Boolean(errors.province)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:border-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20"
                  >
                    {NEPAL_PROVINCES.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Message or Technical Questions
                  </label>
                  <textarea
                    id="contact-notes"
                    name="notes"
                    rows={4}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Share equipment models of interest, lab capacity, LIS requirements, or service needs..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:border-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/20"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Direct response from our Kathmandu technical desk within one business
                    day.
                  </p>
                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-display font-semibold text-white bg-brand-900 rounded-full hover:bg-brand-800 shadow-[0_6px_16px_rgba(3,49,91,0.18)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Floating Success Confirmation Toast */}
      <AnimatePresence>
        {toastSubmission && (
          <motion.div
            key={toastSubmission.referenceCode}
            role="status"
            aria-live="polite"
            data-testid="inquiry-success-toast"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm bg-white border border-emerald-200 rounded-lg shadow-lg overflow-hidden"
          >
            <div className="p-4 flex items-start gap-3">
              <AnimatedCheckmark size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-brand-900 leading-snug">
                  Inquiry submitted successfully
                </p>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  Ref{' '}
                  <span className="font-mono font-medium text-emerald-800">
                    {toastSubmission.referenceCode}
                  </span>{' '}
                  logged for {toastSubmission.form.institution}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setToastSubmission(null)}
                aria-label="Dismiss notification"
                className="p-1 -mr-1 -mt-1 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {!prefersReducedMotion && (
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 6, ease: 'linear' }}
                className="h-0.5 bg-emerald-600/70 origin-left"
                aria-hidden="true"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
