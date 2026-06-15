export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  about: string;
  aboutLong: string;
  profileImage: string;
  linkedInProfileImage?:string;
  resume: string;
  availability: string;
}

export interface Socials {
  github: string;
  linkedin: string;
  // twitter: string;
  leetcode: string;
  portfolio: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface Skills {
  frontend: Skill[];
  uiLibraries: Skill[];
  backend: Skill[];
  database: Skill[];
  tools: Skill[];
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  companyImage?: string;
  role: string;
  type: string;
  duration: string;
  location: string;
  description: string;
  technologies: string[];
  responsibilities: string[];
  achievements: string[];
}

export interface ProjectStats {
  stars?: number;
  forks?: number;
  users?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  github: string;
  demo: string;
  technologies: string[];
  features: string[];
  stats: ProjectStats;
  category: string;
  featured: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  grade: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  url: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  date: string;
  tags: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  socials: Socials;
  stats: Stat[];
  skills: Skills;
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  testimonials: Testimonial[];
  blogs: Blog[];
  expertise: string[];
}
