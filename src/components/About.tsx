import { Download, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ABOUT_CONTENT,
  BRAND_ASSETS,
  PROFILE_INFO,
} from '../data/portfolioContent';
import type { NavSectionId } from '../types/portfolio';
import { PortraitFrame } from './PortraitFrame';

interface AboutProps {
  profilePhotoUrl: string | null;
  onUploadPhoto: (url: string | null) => void;
  onNavigate: (sectionId: NavSectionId) => void;
}

export function About({
  profilePhotoUrl,
  onUploadPhoto,
  onNavigate,
}: AboutProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-white/10 bg-[#101722] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Column: Compact Circular Portrait */}
          <div className="flex justify-center lg:col-span-4 lg:justify-start lg:pt-2">
            <PortraitFrame
              imageUrl={profilePhotoUrl}
              onUploadPhoto={onUploadPhoto}
            />
          </div>

          {/* Right Column: Concise Professional Introduction */}
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#FF6D00]">About</p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              {ABOUT_CONTENT.headline}
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#94A3B8]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-[#F8FAFC]' : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-sm">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="font-semibold text-[#FF6D00] transition-colors hover:text-[#ff8529]"
              >
                Work with me
              </a>

              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {BRAND_ASSETS.cvDownloadUrl && (
                <a
                  href={BRAND_ASSETS.cvDownloadUrl}
                  download={BRAND_ASSETS.cvFileName}
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV (PDF)</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
