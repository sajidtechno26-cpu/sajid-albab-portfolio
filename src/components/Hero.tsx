import { useState } from 'react';
import { ArrowRight, Check, Pencil, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_CONTENT, PROFILE_INFO } from '../data/portfolioContent';
import type { NavSectionId } from '../types/portfolio';

interface HeroProps {
  availabilityStatus: string;
  onUpdateAvailability: (value: string) => void;
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Hero({
  availabilityStatus,
  onUpdateAvailability,
  onNavigate,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [draftStatus, setDraftStatus] = useState(availabilityStatus);

  const handleSaveStatus = () => {
    const trimmed = draftStatus.trim();
    if (trimmed) {
      onUpdateAvailability(trimmed);
    } else {
      setDraftStatus(availabilityStatus);
    }
    setIsEditingStatus(false);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-headline"
      className="bg-[#090D14] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium text-[#FF6D00]">
            Keyword Researcher · Facebook &amp; Google Ads Specialist
          </p>

          <h1
            id="hero-headline"
            className="mt-5 font-display text-[clamp(2.25rem,5vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-[#F8FAFC]"
          >
            {HERO_CONTENT.headline}
            <span className="mt-1 block text-[#94A3B8]">
              {HERO_CONTENT.supportingHeadline}
            </span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {HERO_CONTENT.supportingText}
          </p>

          {/* Primary CTA + Secondary Text Link */}
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#FF6D00] px-6 py-3 text-sm font-semibold text-[#090D14] transition-colors duration-150 hover:bg-[#ff8529] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6D00]"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:text-[#FF6D00] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6D00]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            </button>
          </div>

          {/* Quiet Availability Line */}
          <div className="mt-12 border-t border-white/10 pt-5">
            {isEditingStatus ? (
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="availability-input" className="sr-only">
                  Availability status
                </label>
                <input
                  id="availability-input"
                  type="text"
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveStatus();
                    if (e.key === 'Escape') {
                      setDraftStatus(availabilityStatus);
                      setIsEditingStatus(false);
                    }
                  }}
                  maxLength={80}
                  className="min-h-[40px] flex-1 min-w-[200px] rounded-lg border border-white/15 bg-[#101722] px-3 py-1.5 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveStatus}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-[#FF6D00] px-3 py-1.5 text-xs font-semibold text-[#090D14]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Save</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftStatus(availabilityStatus);
                    setIsEditingStatus(false);
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/10 bg-[#151E2B] px-3 py-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#94A3B8]">
                <span>
                  {availabilityStatus} · {PROFILE_INFO.location}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDraftStatus(availabilityStatus);
                    setIsEditingStatus(true);
                  }}
                  className="inline-flex min-h-[32px] items-center gap-1 text-xs text-[#94A3B8] transition-colors hover:text-[#FF6D00]"
                >
                  <Pencil className="h-3 w-3" />
                  <span>Edit</span>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
