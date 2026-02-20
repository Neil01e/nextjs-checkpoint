export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Socials {
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
}
