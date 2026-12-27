export type Locale = "es" | "en";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  images: ProjectImage[];
  demoUrl?: string;
  repoUrl?: string;
  isPrivate?: boolean;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  languageToggle: {
    es: string;
    en: string;
  };
  hero: {
    name: string;
    subtitle: string;
    ctaProjects: string;
  };
  projectsSection: {
    heading: string;
    demoLabel: string;
    repoLabel: string;
    requestDemoLabel: string;
    privateLabel: string;
  };
  projects: Project[];
  servicesSection: {
    heading: string;
    items: string[];
  };
  contactSection: {
    heading: string;
    emailLabel: string;
    whatsappLabel: string;
    linkedinLabel: string;
  };
}
