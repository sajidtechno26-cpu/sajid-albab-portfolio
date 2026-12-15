import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { Services } from './components/Services';
import { SkillsSection } from './components/SkillsSection';
import { usePortfolioStorage } from './hooks/usePortfolioStorage';
import type { NavSectionId } from './types/portfolio';

const TRACKED_SECTIONS: NavSectionId[] = [
  'home',
  'about',
  'services',
  'experience',
  'portfolio',
  'contact',
];

export default function App() {
  const {
    state,
    setAvailabilityStatus,
    setProfilePhotoUrl,
    upsertCaseStudy,
    deleteCaseStudy,
    updateCertification,
    updateEducation,
    resetAllCustomizations,
  } = usePortfolioStorage();

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [preselectedSubject, setPreselectedSubject] = useState<string | undefined>(
    undefined,
  );

  const navigateToSection = useCallback((sectionId: NavSectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleSelectService = useCallback(
    (inquirySubject: string) => {
      setPreselectedSubject(inquirySubject);
      navigateToSection('contact');
    },
    [navigateToSection],
  );

  useEffect(() => {
    const sectionElements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          if (TRACKED_SECTIONS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090D14] text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#FF6D00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090D14]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={navigateToSection}
        />

        <main id="main-content">
          <Hero
            availabilityStatus={state.availabilityStatus}
            onUpdateAvailability={setAvailabilityStatus}
            onNavigate={navigateToSection}
          />

          <About
            profilePhotoUrl={state.profilePhotoUrl}
            onUploadPhoto={setProfilePhotoUrl}
            onNavigate={navigateToSection}
          />

          <Services onSelectService={handleSelectService} />

          <ExperienceTimeline />

          <PortfolioSection
            caseStudies={state.caseStudies}
            onUpsertCaseStudy={upsertCaseStudy}
            onDeleteCaseStudy={deleteCaseStudy}
          />

          <SkillsSection />

          <CredentialsSection
            certifications={state.certifications}
            onUpdateCertification={updateCertification}
            education={state.education}
            onUpdateEducation={updateEducation}
          />

          <ContactSection preselectedSubject={preselectedSubject} />
        </main>

        <Footer
          onNavigate={navigateToSection}
          onResetCustomizations={resetAllCustomizations}
        />
      </div>
    </MotionConfig>
  );
}
