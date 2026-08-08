export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  headline: string;
  summary: string;
  about: string[];
  email: string;
  phone: string;
  resumePath: string;
  socialLinks: Array<{
    label: string;
    url: string;
  }>;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  status: string;
  summary: string;
  description: string[];
  featured?: boolean;
  technologies: string[];
  responsibilities: string[];
  futureCaseStudy: string[];
  caution?: string;
};

export type Experience = {
  organization: string;
  role: string;
  clientOrSite?: string;
  location: string;
  dates: string;
  summary?: string;
  details?: string[];
  bullets: string[];
  compact?: boolean;
};

export type Skill = {
  name: string;
  category:
    | "Systems & Endpoint Management"
    | "Deployment & Automation"
    | "Networking & Infrastructure"
    | "Self-Hosting & Development";
  relatedProjectIds?: string[];
  relatedExperienceIds?: string[];
};

export type Certification = {
  name: string;
  status: "Completed" | "In Progress";
};
