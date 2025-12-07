export enum Page {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  SERVICES = 'SERVICES',
  PROJECTS = 'PROJECTS',
  TEAM = 'TEAM',
  PROCESS = 'PROCESS', // Includes Workflow, SWOT, Internship
  COMMUNITY = 'COMMUNITY',
  CONTACT = 'CONTACT'
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  category: 'Leadership' | 'Development' | 'Design' | 'Content' | 'SEO';
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  title: string;
  category: string;
  tech: string[];
  description: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}