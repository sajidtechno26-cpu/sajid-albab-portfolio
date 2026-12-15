import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_ASSETS, PROFILE_INFO } from '../data/portfolioContent';

interface ContactSectionProps {
  preselectedSubject?: string;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject for your inquiry.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please describe your project or question (at least 10 characters).';
  }
  return errors;
}

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: preselectedSubject || '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submissionState, setSubmissionState] = useState<
    'idle' | 'submitting' | 'sent_api' | 'opened_mailto' | 'error'
  >('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  useEffect(() => {
    if (preselectedSubject) {
      setValues((prev) => ({ ...prev, subject: preselectedSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [preselectedSubject]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Hi Sajid,\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nMessage:\n${values.message.trim()}`,
    );
    return `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setServerError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Mode 1: Direct endpoint configured (e.g. Formspree / Web3Forms)
    if (BRAND_ASSETS.contactFormEndpoint) {
      setSubmissionState('submitting');
      try {
        const response = await fetch(BRAND_ASSETS.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Form endpoint returned a non-success status.');
        }

        setSubmissionState('sent_api');
        setValues({ name: '', email: '', subject: '', message: '' });
        setTouched({ name: false, email: false, subject: false, message: false });
      } catch {
        setSubmissionState('error');
        setServerError(
          `Direct submission failed. You can still send your message directly to ${PROFILE_INFO.email}.`,
        );
      }
      return;
    }

    // Mode 2: Honest email-compose fallback via mailto:
    const mailtoUrl = buildMailtoHref();
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
    setSubmissionState('opened_mailto');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/10 bg-[#101722] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Direct Contact Information (unboxed) */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#FF6D00]">Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Let&apos;s Build Something That Converts.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Have a project in mind? Let&apos;s discuss how strategic research and performance-driven advertising can help your business grow.
            </p>

            <dl className="mt-10 divide-y divide-white/10 border-y border-white/10 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <dt className="text-xs text-[#94A3B8]">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="inline-flex items-center gap-2 font-medium text-[#F8FAFC] transition-colors hover:text-[#FF6D00]"
                    >
                      <Mail className="h-4 w-4 text-[#FF6D00]" />
                      <span>{PROFILE_INFO.email}</span>
                    </a>
                  </dd>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#FF6D00]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="py-4">
                <dt className="text-xs text-[#94A3B8]">LinkedIn</dt>
                <dd className="mt-0.5">
                  <a
                    href={PROFILE_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#F8FAFC] transition-colors hover:text-[#FF6D00]"
                  >
                    <span>{PROFILE_INFO.linkedinHandle}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FF6D00]" />
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs text-[#94A3B8]">Location</dt>
                <dd className="mt-0.5 inline-flex items-center gap-2 font-medium text-[#F8FAFC]">
                  <MapPin className="h-4 w-4 text-[#FF6D00]" />
                  <span>{PROFILE_INFO.location}</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#151E2B] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F8FAFC]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none ${
                      errors.name
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/10 focus:border-[#FF6D00]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F8FAFC]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none ${
                      errors.email
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/10 focus:border-[#FF6D00]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#F8FAFC]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Keyword research, Google Ads, or Facebook Ads inquiry"
                  className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none ${
                    errors.subject
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/10 focus:border-[#FF6D00]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F8FAFC]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share your business, target customers, and what you want to achieve with search or paid ads."
                  className={`mt-2 w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none ${
                    errors.message
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-white/10 focus:border-[#FF6D00]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest Submission Status Feedback */}
              {submissionState === 'sent_api' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-950/30 p-4 text-sm text-emerald-200"
                >
                  Your message has been delivered via the configured form endpoint. Sajid will reply to your email address.
                </div>
              )}

              {submissionState === 'opened_mailto' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#FF6D00]/40 bg-[#090D14] p-4 text-sm text-[#F8FAFC]"
                >
                  <p className="font-medium text-[#FF6D00]">
                    Email draft prepared in your mail app
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    No automated backend server is active on this static site yet, so submitting opens a pre-filled email draft to{' '}
                    <span className="text-[#F8FAFC]">{PROFILE_INFO.email}</span>. Please hit Send in your email client, or{' '}
                    <a
                      href={buildMailtoHref()}
                      className="underline text-[#FF6D00]"
                    >
                      re-open the draft link here
                    </a>
                    .
                  </p>
                </div>
              )}

              {submissionState === 'error' && serverError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-400/40 bg-red-950/30 p-4 text-sm text-red-200"
                >
                  {serverError}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submissionState === 'submitting'}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#FF6D00] px-6 py-3 text-sm font-semibold text-[#090D14] transition-colors hover:bg-[#ff8529] disabled:opacity-60 whitespace-nowrap"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submissionState === 'submitting'
                      ? 'Sending...'
                      : BRAND_ASSETS.contactFormEndpoint
                        ? 'Send Message'
                        : 'Compose Email Inquiry'}
                  </span>
                </button>

                {!BRAND_ASSETS.contactFormEndpoint && (
                  <button
                    type="button"
                    onClick={() => setShowSetupGuide((prev) => !prev)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
                  >
                    <span>Activate direct form submissions</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showSetupGuide ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              {showSetupGuide && !BRAND_ASSETS.contactFormEndpoint && (
                <div className="mt-4 rounded-xl border border-white/10 bg-[#090D14] p-4 text-xs leading-relaxed text-[#94A3B8]">
                  <p className="font-semibold text-[#F8FAFC]">
                    How to enable direct submissions (free tier):
                  </p>
                  <ol className="mt-2 list-decimal space-y-1 pl-4">
                    <li>
                      Create a free form endpoint on Formspree (formspree.io) or Web3Forms (web3forms.com) linked to{' '}
                      <span className="text-[#F8FAFC]">{PROFILE_INFO.email}</span>.
                    </li>
                    <li>
                      Open <code className="font-mono text-[#FF6D00]">src/data/portfolioContent.ts</code> and set{' '}
                      <code className="font-mono text-[#FF6D00]">contactFormEndpoint</code> to your endpoint URL.
                    </li>
                    <li>
                      Redeploy; the form will automatically submit directly via HTTPS POST without opening an external email client.
                    </li>
                  </ol>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
