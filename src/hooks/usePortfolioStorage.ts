import { useEffect, useState } from 'react';
import {
  BRAND_ASSETS,
  INITIAL_CASE_STUDIES,
  INITIAL_CERTIFICATIONS,
  INITIAL_EDUCATION,
  PROFILE_INFO,
} from '../data/portfolioContent';
import type {
  CaseStudyItem,
  CertificationItem,
  EditablePortfolioState,
  EducationItem,
} from '../types/portfolio';

const STORAGE_KEY = 'sajid_albab_portfolio_customizations_v2';

const DEFAULT_STATE: EditablePortfolioState = {
  availabilityStatus: PROFILE_INFO.defaultAvailabilityStatus,
  profilePhotoUrl: BRAND_ASSETS.profilePhotoUrl,
  caseStudies: INITIAL_CASE_STUDIES,
  certifications: INITIAL_CERTIFICATIONS,
  education: INITIAL_EDUCATION,
};

function readInitialState(): EditablePortfolioState {
  if (typeof window === 'undefined') {
    return DEFAULT_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<EditablePortfolioState>;
    return {
      availabilityStatus:
        typeof parsed.availabilityStatus === 'string' && parsed.availabilityStatus.trim()
          ? parsed.availabilityStatus
          : DEFAULT_STATE.availabilityStatus,
      profilePhotoUrl:
        typeof parsed.profilePhotoUrl === 'string' && parsed.profilePhotoUrl.trim()
          ? parsed.profilePhotoUrl
          : DEFAULT_STATE.profilePhotoUrl,
      caseStudies:
        Array.isArray(parsed.caseStudies) && parsed.caseStudies.length > 0
          ? parsed.caseStudies
          : DEFAULT_STATE.caseStudies,
      certifications:
        Array.isArray(parsed.certifications) && parsed.certifications.length > 0
          ? parsed.certifications
          : DEFAULT_STATE.certifications,
      education:
        Array.isArray(parsed.education) && parsed.education.length > 0
          ? parsed.education
          : DEFAULT_STATE.education,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function usePortfolioStorage() {
  const [state, setState] = useState<EditablePortfolioState>(readInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const setAvailabilityStatus = (availabilityStatus: string) => {
    setState((prev) => ({ ...prev, availabilityStatus }));
  };

  const setProfilePhotoUrl = (profilePhotoUrl: string | null) => {
    setState((prev) => ({ ...prev, profilePhotoUrl }));
  };

  const upsertCaseStudy = (item: CaseStudyItem) => {
    setState((prev) => {
      const exists = prev.caseStudies.some((c) => c.id === item.id);
      return {
        ...prev,
        caseStudies: exists
          ? prev.caseStudies.map((c) => (c.id === item.id ? item : c))
          : [item, ...prev.caseStudies],
      };
    });
  };

  const deleteCaseStudy = (id: string) => {
    setState((prev) => ({
      ...prev,
      caseStudies: prev.caseStudies.filter((c) => c.id !== id),
    }));
  };

  const updateCertification = (item: CertificationItem) => {
    setState((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === item.id ? item : c)),
    }));
  };

  const updateEducation = (education: EducationItem[]) => {
    setState((prev) => ({ ...prev, education }));
  };

  const resetAllCustomizations = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return {
    state,
    setAvailabilityStatus,
    setProfilePhotoUrl,
    upsertCaseStudy,
    deleteCaseStudy,
    updateCertification,
    updateEducation,
    resetAllCustomizations,
  };
}
