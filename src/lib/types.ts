export interface Profile {
  id: string;
  name: string;
  title: string;
  roles: string[];
  hero_intro: string;
  about_p1: string;
  about_p2: string;
  education_summary: string;
  location: string;
  focus_area: string;
  open_to: string;
  email: string;
  phone: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  twitter_url: string | null;
  avatar_url: string | null;
  resume_url: string | null;
  accent_color: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  tag: string;
  summary: string;
  body: string;
  highlights: string[];
  tech_stack: string[];
  live_url: string | null;
  github_url: string | null;
  image_url: string | null;
  status: 'shipped' | 'in_progress' | 'archived';
  featured: boolean;
  sort_order: number;
  /** One-line problem statement shown on the card. */
  problem?: string | null;
  /** Diagram steps in order, each written as "Name | detail". */
  architecture?: string[] | null;
  hard_bug?: string | null;
  limits?: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  category: string;
  name: string;
  sort_order: number;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  sort_order: number;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  start_date: string | null;
  end_date: string | null;
  description: string;
  sort_order: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issue_date: string | null;
  credential_url: string | null;
  image_url: string | null;
  sort_order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}
