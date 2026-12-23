export type ProjectCategory = 'Engineering' | 'Product' | 'Experiments';

export type ProjectPlateVariant = 'grid' | 'optics' | 'notes' | 'schedule';

export interface ProjectOutcome {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  stack: string;
  imageUrl?: string;
  imageAlt?: string;
  plateVariant?: ProjectPlateVariant;
  featured?: boolean;
  summary: string;
  challenge: string;
  approach: string;
  outcomes: ProjectOutcome[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface WritingNote {
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  kicker: string;
  heroHeadline: string;
  heroLead: string;
  heroImageUrl: string;
  heroImageAlt: string;
  aboutImageUrl: string;
  aboutImageAlt: string;
  aboutQuote: string;
  aboutParagraphs: string[];
  email: string;
  location: string;
  availabilityNote: string;
  metrics: MetricItem[];
  capabilities: CapabilityItem[];
  projects: Project[];
  experience: ExperienceItem[];
  writing: WritingNote[];
  socials: SocialLink[];
}
