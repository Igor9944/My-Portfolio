export interface Skill {
  name: string;
  level: 'pratique' | 'intermédiaire' | 'notions';
  description?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  objective: string;
  technologies: string[];
  status: 'production' | 'development' | 'design' | 'concept';
  statusLabel: string;
  category: 'cybersecurity' | 'outils' | 'développement' | 'awareness';
  githubUrl?: string;
  demoUrl?: string;
  screenshots: string[];
  featured: boolean;
  startDate: string;
  endDate?: string;
  highlights: string[];
  challenges: string[];
  learnings: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  startDate?: string;
  endDate?: string;
  current: boolean;
  type: 'leadership' | 'freelance' | 'stage' | 'internship';
  description: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
  date: string;
  image: string;
  skills: string[];
  description?: string;
}

export interface Language {
  name: string;
  level: string;
  description: string;
}

export interface EngagementItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface FormationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  status: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  phone1: string;
  phone2: string;
  location: string;
  availability: string;
  social: {
    github: string;
    linkedin: string;
    email: string;
  };
  hero: {
    name: string;
    animatedTitles: string[];
    description: string;
    avatar: string;
    availability: 'available' | 'busy' | 'away';
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    ctaTertiary: { label: string; href: string };
  };
  about: {
    title: string;
    subtitle: string;
    description: string[];
    stats: Array<{ label: string; value: string }>;
    avatar: string;
    education: {
      institution: string;
      degree: string;
      field: string;
      period: string;
      location: string;
    };
    orientation: string;
    motivations: string[];
  };
  skills: {
    categories: SkillCategory[];
    description?: string;
    honestyNote?: string;
  };
  projects: Project[];
  projectsDescription?: string;
  experiences: Experience[];
  experiencesDescription?: string;
  engagement: {
    title: string;
    subtitle: string;
    description: string;
    items: EngagementItem[];
  };
  formation: {
    title: string;
    subtitle: string;
    items: FormationItem[];
  };
  certifications: Certification[];
  linkedinCertifications: string[];
  certificationsDescription?: string;
  langues: Language[];
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phone1: string;
    phone2: string;
    location: string;
    formEnabled: boolean;
  };
  contactDescription?: string;
  availabilityTags?: string[];
  privacyPolicy?: string;
  footer: {
    copyright: string;
    madeWith: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}