import { ExternalLink, Mail, RotateCcw } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioContent';
import type { NavSectionId } from '../types/portfolio';

interface FooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
  onResetCustomizations: () => void;
}

const FOOTER_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate, onResetCustomizations }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#090D14] py-14">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC]">
              {PROFILE_INFO.brandName}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Keyword Researcher &amp; Facebook/Google Ads Specialist in Dhaka, Bangladesh helping businesses turn searches into customers.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#FF6D00]"
            >
              <Mail className="h-4 w-4 text-[#FF6D00]" />
              <span>{PROFILE_INFO.email}</span>
            </a>
            <a
              href={PROFILE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-[#FF6D00]"
            >
              <ExternalLink className="h-4 w-4 text-[#FF6D00]" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} {PROFILE_INFO.fullName}. All rights reserved.</p>
          <button
            type="button"
            onClick={onResetCustomizations}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Local Edits</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
