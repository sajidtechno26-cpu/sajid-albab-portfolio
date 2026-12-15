import type {
  BrandAssetsConfig,
  CaseStudyItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ServiceItem,
  SkillItem,
} from '../types/portfolio';

/**
 * PERSONAL BRAND ASSET MANAGEMENT & CONFIGURATION
 * ---------------------------------------------------------------------------
 * Replace values below when deploying with updated assets, a custom domain,
 * or a live contact form endpoint (e.g., Formspree or Web3Forms).
 */
export const BRAND_ASSETS: BrandAssetsConfig = {
  // Primary portrait photograph (uploaded real photograph)
  profilePhotoUrl: '/assets/aistudio/Gemini_Generated_Image_fe98nrfe98nrfe98_3_b16199f4.jpg',
  // Optional subtle hero background texture/photo path in /public/assets/
  heroBackgroundUrl: null,
  // Real CV PDF currently attached in /public/assets/aistudio/Profile__1__d56cb365.pdf
  // Set to null if you ever wish to hide the Download CV button.
  cvDownloadUrl: '/assets/aistudio/Profile__1__d56cb365.pdf',
  cvFileName: 'Md-Sajid-Albab-CV.pdf',
  // Update when a custom domain is purchased
  customDomainPlaceholder: 'https://itsme-sajidalbab.runs-at.dev',
  // Optional: Paste a Formspree or Web3Forms endpoint URL (e.g. "https://formspree.io/f/your-id")
  // When null, the contact form validates input and opens a pre-filled email draft via mailto:.
  contactFormEndpoint: null,
};

export const PROFILE_INFO = {
  brandName: 'SAJID ALBAB',
  fullName: 'Md Sajid Albab',
  professionalIdentification:
    'Keyword Researcher | Facebook Ads Specialist | Google Ads Specialist',
  location: 'Dhaka, Bangladesh',
  email: 'sajidpramanik14@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sajid-pramanik',
  linkedinHandle: 'linkedin.com/in/sajid-pramanik',
  defaultAvailabilityStatus: 'Available for Keyword Research & Ad Campaigns',
};

export const HERO_CONTENT = {
  headline: 'Turn Searches Into Customers.',
  supportingHeadline: 'Not Just Clicks.',
  supportingText:
    'I help businesses attract high-intent buyers through strategic keyword research and performance-driven Facebook & Google Ads.',
  primaryCta: 'Work With Me',
  secondaryCta: 'Explore My Work',
};

export const ABOUT_CONTENT = {
  headline: 'Strategic Thinking. Data-Driven Marketing.',
  paragraphs: [
    'Most businesses run Facebook and Google Ads and waste money on the wrong keywords. They get clicks, but not buyers.',
    "I'm Sajid. I do keyword research and run Facebook and Google Ads for businesses that want more customers from online marketing.",
    'I find the exact words your buyers search for, build ads around them, and cut spend on keywords that bring clicks but no sales.',
    'I have worked with travel businesses in Bangladesh, and I have been doing keyword research since 2016.',
  ],
  philosophyTitle: 'Core Marketing Philosophy',
  philosophyPoints: [
    {
      title: 'Buyer Intent Over Vanity Clicks',
      detail:
        'Traffic without purchase intent drains ad budgets. Every keyword list is organized around commercial and transactional search behavior.',
    },
    {
      title: 'Eliminate Wasted Ad Spend Early',
      detail:
        'Negative keyword identification and search-term filtering stop irrelevant clicks before they consume daily campaign budgets.',
    },
    {
      title: 'Structured Grouping & Clear Offers',
      detail:
        'Aligning search intent with relevant ad copy and Facebook audience positioning improves lead quality and inquiry conversion.',
    },
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'keyword-research',
    index: '01',
    title: 'Keyword Research',
    summary:
      'Discover the exact search terms buyers use before purchasing, eliminate wasteful queries, and organize campaigns around commercial intent.',
    deliverables: [
      'Buyer-intent keyword research',
      'Search term analysis',
      'Keyword grouping',
      'Negative keyword identification',
      'SEO keyword planning',
      'Facebook and Google Ads keyword planning',
    ],
    inquirySubject: 'Keyword Research Inquiry',
  },
  {
    id: 'google-ads',
    index: '02',
    title: 'Google Ads',
    summary:
      'Intent-driven search campaign planning and ongoing optimization structured to capture ready-to-buy prospects while protecting budget.',
    deliverables: [
      'Campaign strategy',
      'Search intent analysis',
      'Keyword targeting',
      'Campaign optimization',
      'Budget efficiency',
      'Performance analysis',
    ],
    inquirySubject: 'Google Ads Campaign Inquiry',
  },
  {
    id: 'facebook-ads',
    index: '03',
    title: 'Facebook Ads',
    summary:
      'Audience research, offer positioning, and engagement-led campaign management built to turn social attention into real customer inquiries.',
    deliverables: [
      'Audience research',
      'Campaign planning',
      'Ad targeting',
      'Offer positioning',
      'Engagement strategy',
      'Campaign performance optimization',
    ],
    inquirySubject: 'Facebook Ads Campaign Inquiry',
  },
];

/**
 * Verified CV Experience Entries
 * Overlapping dates are intentionally preserved exactly as stated in the CV.
 */
export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'freelance-keyword-researcher',
    organization: 'Freelance | Self-Employed',
    role: 'Keyword Researcher',
    period: 'April 2016 – Present',
    location: 'Bangladesh',
    category: 'marketing',
    overview: 'I find the search terms buyers use before they purchase.',
    highlights: [
      'Build keyword lists for Facebook/Google Ads and SEO',
      'Remove keywords that bring clicks but no sales',
      'Group keywords by buyer intent so ad budgets go where they convert',
    ],
  },
  {
    id: 'travel-industries-marketing-manager',
    organization: 'Travel Industries',
    role: 'Marketing Manager',
    period: 'August 2024 – April 2025',
    location: 'Dhaka, Bangladesh',
    category: 'marketing',
    overview:
      'Led digital marketing campaigns and customer acquisition initiatives for a travel agency in Dhaka.',
    highlights: [
      'Digital marketing',
      'Facebook and Google Ads',
      'Audience targeting',
      'Social media management',
      'Content creation',
      'Brand promotion',
      'Customer inquiries and sales conversion',
      'Campaign analysis and optimization',
    ],
  },
  {
    id: 'skytech-solutions-junior-executive',
    organization: 'SkyTech Solutions',
    role: 'Junior Executive',
    period: 'December 2023 – August 2024',
    location: 'Dhaka, Bangladesh',
    category: 'operations',
    highlights: [],
    verifiedNote:
      'Employment role, dates, and location verified from CV. Additional responsibilities are not specified in the source CV.',
  },
  {
    id: '10-minute-school-student-advisor',
    organization: '10 Minute School',
    role: 'Student Advisor',
    period: 'December 2023 – August 2024',
    location: 'Bangladesh',
    category: 'operations',
    overview:
      'Guided students through their learning journey with consultative communication and consistent follow-up.',
    highlights: [
      'Student communication',
      'Course recommendations',
      'Student engagement',
      'Follow-ups',
      'Problem-solving',
      'Relationship management',
      'Student satisfaction and retention',
    ],
  },
  {
    id: 'golden-harvest-junior-executive',
    organization: 'Golden Harvest',
    role: 'Junior Executive',
    period: 'May 2022 – July 2022',
    location: 'Mohakhali, Dhaka, Bangladesh',
    category: 'operations',
    overview:
      'Worked as a Data Entry & Document Translation Specialist handling archival records.',
    highlights: [
      'Data entry',
      'Historical Spanish document translation into English',
      'Structured database entry',
      'Processing historical official documents',
    ],
  },
  {
    id: 'royality-tours-travel-csr',
    organization: 'Royality Tours & Travel',
    role: 'Customer Service Representative',
    period: 'February 2021 – April 2022',
    location: 'Banani, Dhaka, Bangladesh',
    category: 'operations',
    highlights: [],
    verifiedNote:
      'Employment role, dates, and location verified from CV. Additional responsibilities are not specified in the source CV.',
  },
];

/**
 * Portfolio / Case Studies
 * Marked explicitly as editable sample templates so no fictional metrics
 * or client claims are misrepresented as real past achievements.
 */
export const INITIAL_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'template-travel-search-intent',
    projectName: 'Sample Template: Travel Package Search & Inquiry Campaign',
    clientOrIndustry: 'Travel & Tourism Industry (Sample Structure)',
    channelFocus: 'Google Ads · Buyer-Intent Keyword Research',
    businessChallenge:
      '[Sample Placeholder] Replace with the verified client problem—for example, high click volume on broad informational travel queries with low booking inquiries.',
    researchAndStrategy:
      '[Sample Placeholder] Document the keyword segmentation by destination, booking urgency, and negative keyword exclusions used to isolate high-intent searchers.',
    execution:
      '[Sample Placeholder] Outline the ad group structure, search copy alignment, landing experience, and inquiry handling workflow.',
    measurableResults:
      '[Pending verified campaign metrics — replace with real, documented client outcomes before publishing externally]',
    imageUrl: null,
    imageAlt:
      'Sample case study blueprint diagram for travel search intent and Google Ads structure',
    isSampleTemplate: true,
  },
  {
    id: 'template-negative-keyword-audit',
    projectName: 'Sample Template: Paid Search Waste Reduction & Keyword Audit',
    clientOrIndustry: 'Service Business / Lead Generation (Sample Structure)',
    channelFocus: 'Keyword Research · Search Term Filtering',
    businessChallenge:
      '[Sample Placeholder] Replace with the verified audit challenge—for example, overlapping match types or non-buyer search terms consuming ad budget.',
    researchAndStrategy:
      '[Sample Placeholder] Describe the search term report review, commercial-intent scoring criteria, and structured negative keyword taxonomy.',
    execution:
      '[Sample Placeholder] Detail the rebuilt keyword clusters, tightly themed ad groups, and weekly search-term pruning cadence.',
    measurableResults:
      '[Pending verified campaign metrics — replace with real, documented client outcomes before publishing externally]',
    imageUrl: null,
    imageAlt:
      'Sample case study blueprint diagram for negative keyword filtering and search budget protection',
    isSampleTemplate: true,
  },
  {
    id: 'template-facebook-offer-funnel',
    projectName: 'Sample Template: Facebook Ads Audience & Offer Positioning',
    clientOrIndustry: 'Consumer Services / Regional Brand (Sample Structure)',
    channelFocus: 'Facebook Ads · Audience Targeting & Offer Testing',
    businessChallenge:
      '[Sample Placeholder] Replace with the verified business objective—for example, reaching qualified local buyers instead of low-intent engagement clicks.',
    researchAndStrategy:
      '[Sample Placeholder] Summarize audience research, buyer pain-point angles, and offer positioning mapped to customer inquiries.',
    execution:
      '[Sample Placeholder] Describe creative testing structure, audience segmentation, and inquiry follow-up optimization.',
    measurableResults:
      '[Pending verified campaign metrics — replace with real, documented client outcomes before publishing externally]',
    imageUrl: null,
    imageAlt:
      'Sample case study blueprint diagram for Facebook Ads audience targeting and conversion flow',
    isSampleTemplate: true,
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'google-ads',
    name: 'Google Ads',
    focusArea: 'Paid Search',
    description:
      'Intent-led search campaign structuring, keyword targeting, and ongoing budget efficiency.',
  },
  {
    id: 'facebook-ads',
    name: 'Facebook Ads',
    focusArea: 'Paid Social',
    description:
      'Audience research, offer positioning, ad targeting, and inquiry-focused optimization.',
  },
  {
    id: 'keyword-research',
    name: 'Keyword Research',
    focusArea: 'Search Foundation',
    description:
      'Identifying commercial search terms buyers enter right before making a purchase decision.',
  },
  {
    id: 'market-research',
    name: 'Market Research',
    focusArea: 'Buyer Discovery',
    description:
      'Evaluating customer demand, competitor positioning, and regional search behavior.',
  },
  {
    id: 'content-marketing',
    name: 'Content Marketing',
    focusArea: 'Messaging',
    description:
      'Aligning brand promotion and ad copy with real customer questions and buying triggers.',
  },
  {
    id: 'search-intent-analysis',
    name: 'Search Intent Analysis',
    focusArea: 'Query Filtering',
    description:
      'Separating research-only clicks from high-intent queries and building negative keyword lists.',
  },
  {
    id: 'audience-targeting',
    name: 'Audience Targeting',
    focusArea: 'Segmentation',
    description:
      'Defining buyer segments so ad spend reaches prospects most likely to inquire and convert.',
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    focusArea: 'Brand Presence',
    description:
      'Managing social channels, engagement campaigns, and promotional content consistency.',
  },
  {
    id: 'campaign-optimization',
    name: 'Campaign Optimization',
    focusArea: 'Performance',
    description:
      'Reviewing campaign data to cut underperforming spend and refine targeting.',
  },
  {
    id: 'customer-communication',
    name: 'Customer Communication',
    focusArea: 'Conversion',
    description:
      'Handling customer inquiries, follow-ups, and consultative guidance to close sales.',
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-social-media-marketing',
    title: 'Social Media Marketing Certification',
    notes: 'Listed on verified CV. Attach credential link or certificate image below when ready.',
    imageUrl: null,
    credentialUrl: '',
  },
  {
    id: 'cert-social-media-certified',
    title: 'Social Media Certified',
    notes: 'Listed on verified CV. Attach credential link or certificate image below when ready.',
    imageUrl: null,
    credentialUrl: '',
  },
];

export const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: 'edu-govt-bangla-college',
    institution: 'Govt. Bangla College',
    degree: 'Bachelor of Business Administration (BBA)',
    fieldOfStudy: 'Business Administration and Management, General',
    period: 'May 2021 – April 2026',
  },
  {
    id: 'edu-rangpur-govt-college',
    institution: 'Rangpur Government College',
    degree: 'HSC – Business Studies',
    period: 'April 2018 – December 2020',
  },
  {
    id: 'edu-cpsc-rangpur',
    institution: 'Cantonment Public School & College, Rangpur',
    degree: 'SSC – Business Studies',
    period: 'January 2016 – March 2018',
  },
];
