export interface CaseStudyMetric {
  value: string;
  label: string;
  subtext?: string;
}

export interface CaseStudyGalleryItem {
  type: 'image' | 'interface' | 'code';
  title: string;
  caption: string;
  imageUrl: string;
  aspect?: 'wide' | 'tall' | 'square';
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  featured: boolean;
  shortDescription: string;
  description: string;
  coverImage: string;
  coverAccentColor: string;
  technologies: string[];
  websiteUrl?: string;
  githubUrl?: string;
  status?: 'in_progress' | 'completed';
  statusLabel?: string;
  
  // Case Study detailed content
  challenge: string;
  approach: string;
  solution: string;
  results: CaseStudyMetric[];
  gallery: CaseStudyGalleryItem[];
  keyFeatures: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  accentColor: string;
  stats?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'mobile' | 'backend' | 'cloud' | 'design';
  level: string;
  description: string;
  highlight?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget?: string;
  message: string;
}
