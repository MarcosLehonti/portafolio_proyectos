export type TechCategory = 'frontend' | 'backend' | 'database' | 'tool' | 'devops';

export interface TechBadge {
  name: string;
  category: TechCategory;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  videoFileName: string; // Nombre del archivo en /public/videos/ (ej: "proyecto1.mp4")
  posterUrl?: string; // Imagen opcional de miniatura si existe
  stack: TechBadge[];
  achievements: string[];
  githubUrl: string;
  demoUrl?: string; // Si es undefined o vacío, el botón de demo se oculta o deshabilita elegantemente
  badgeText?: string;
}

export interface SkillCategory {
  title: string;
  description?: string;
  color: 'violet' | 'cyan' | 'emerald' | 'amber';
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  statusText: string;
  location: string;
}
