export type ProjectCategory =
  | 'M&A Analysis'
  | 'PE Memo'
  | 'Financial Modelling'
  | 'Valuation'
  | 'Business Analysis';

export type ExhibitVariant =
  | 'lbo-matrix'
  | 'football-field'
  | 'margin-bridge';

export interface MetricPair {
  label: string;
  value: string;
}

export interface TableRow {
  metric: string;
  base: string;
  note: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  sector: string;
  methodology: string;
  imageUrl?: string;
  imageAlt?: string;
  exhibitVariant?: ExhibitVariant;
  featured?: boolean;
  sampleLabel?: string;
  summary: string;
  thesis: string;
  methodologyDetails: string;
  keyMetrics: MetricPair[];
  assumptionsTable: TableRow[];
  takeaways: string[];
  documentUrl?: string;
  modelUrl?: string;
}

export type InsightTopic =
  | 'M&A Breakdowns'
  | 'Investment Research'
  | 'Business Analysis'
  | 'Corporate Finance';

export interface InsightArticle {
  id: string;
  title: string;
  topic: InsightTopic;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
  substackUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlight: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface InterestArea {
  index: string;
  title: string;
  description: string;
}

export interface SubstackConfig {
  publicationName: string;
  handle: string;
  url: string;
  tagline: string;
}

export interface SiteData {
  name: string;
  roleLine: string;
  headline: string;
  shortBio: string;
  profileImageUrl: string;
  profileImageAlt: string;
  insightsCoverUrl: string;
  email: string;
  linkedinUrl: string;
  location: string;
  availability: string;
  disclaimer: string;
  aboutIntro: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  interests: InterestArea[];
  projects: PortfolioProject[];
  insights: InsightArticle[];
  substack: SubstackConfig;
}
