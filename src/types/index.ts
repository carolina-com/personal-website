export interface SiteConfig extends HeaderProps {
  title: string;
  description: string;
  lang: string;
  author: string;
  socialLinks: { text: string; href: string }[];
  socialImage?: string;
  canonicalURL?: string;
}

export interface SiteContent {
  hero: HeroProps;
  experience: ExperienceProps[];
  education: EducationProps[];
  research: ResearchTheme[];
  publications: Publication[];
  about: AboutProps;
}

export interface HeroProps {
  name: string;
  specialty: string;
  summary: string;
  affiliation: string;
  /** Optional — when omitted the CTA links to the primary profile instead. */
  email?: string;
  ctaHref: string;
  ctaText: string;
  stats: { label: string; value: string }[];
}

export interface ResearchTheme {
  name: string;
  summary: string;
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  citations?: number;
  href: string;
  note?: string;
}

export interface Collaborator {
  name: string;
  role: string;
  href: string;
}

export interface AboutProps {
  description: string[];
  image: string;
  name: string;
  collaborators: Collaborator[];
}

export interface HeaderProps {
  initials: string;
  photo: string;
  navLinks: { text: string; href: string }[];
}

export interface Role {
  position: string;
  startDate: string;
  endDate: string;
  summary: string[];
}

export interface ExperienceProps {
  company: string;
  location: string;
  href?: string;
  roles: Role[];
}

export interface EducationProps {
  school: string;
  credential: string;
  dates?: string;
}
