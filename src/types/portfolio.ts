export type NavSectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'experience'
  | 'portfolio'
  | 'contact';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  inquirySubject: string;
}

export type ExperienceCategory = 'all' | 'marketing' | 'operations';

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  category: Exclude<ExperienceCategory, 'all'>;
  overview?: string;
  highlights: string[];
  verifiedNote?: string;
}

export interface CaseStudyItem {
  id: string;
  projectName: string;
  clientOrIndustry: string;
  channelFocus: string;
  businessChallenge: string;
  researchAndStrategy: string;
  execution: string;
  measurableResults: string;
  imageUrl?: string | null;
  imageAlt: string;
  isSampleTemplate: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  focusArea: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  notes: string;
  imageUrl?: string | null;
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  period: string;
}

export interface BrandAssetsConfig {
  profilePhotoUrl: string | null;
  heroBackgroundUrl: string | null;
  cvDownloadUrl: string | null;
  cvFileName: string;
  customDomainPlaceholder: string;
  contactFormEndpoint: string | null;
}

export interface EditablePortfolioState {
  availabilityStatus: string;
  profilePhotoUrl: string | null;
  caseStudies: CaseStudyItem[];
  certifications: CertificationItem[];
  education: EducationItem[];
}
