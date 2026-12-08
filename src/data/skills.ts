import { SkillCategory } from '../types/portfolio';

/**
 * DATOS DE TECNOLOGÍAS Y HABILIDADES
 * Organizado por categorías. Fácilmente extensible agregando o quitando items.
 */

export const skillsData: SkillCategory[] = [
  {
    title: "Lenguajes de Programación",
    color: "violet",
    skills: [
      { name: "TypeScript", level: "Avanzado", highlight: true },
      { name: "JavaScript (ES6+)", level: "Avanzado", highlight: true },
      { name: "Python", level: "Intermedio" },
      { name: "C / C++", level: "Intermedio (Académico)" },
      { name: "SQL", level: "Intermedio", highlight: true },
      { name: "HTML5 / CSS3", level: "Avanzado" }
    ]
  },
  {
    title: "Frameworks & Librerías",
    color: "cyan",
    skills: [
      { name: "React.js", level: "Avanzado", highlight: true },
      { name: "Node.js & Express", level: "Intermedio/Avanzado", highlight: true },
      { name: "Next.js", level: "Intermedio" },
      { name: "Tailwind CSS", level: "Avanzado", highlight: true },
      { name: "Vite", level: "Avanzado" },
      { name: "Framer Motion", level: "Intermedio" }
    ]
  },
  {
    title: "Bases de Datos",
    color: "emerald",
    skills: [
      { name: "PostgreSQL", level: "Intermedio", highlight: true },
      { name: "MongoDB", level: "Intermedio" },
      { name: "MySQL / MariaDB", level: "Intermedio" },
      { name: "Redis", level: "Básico/Intermedio" },
      { name: "Prisma ORM", level: "Intermedio", highlight: true }
    ]
  },
  {
    title: "Herramientas & Entornos",
    color: "amber",
    skills: [
      { name: "Git & GitHub", level: "Avanzado", highlight: true },
      { name: "Docker", level: "Intermedio", highlight: true },
      { name: "Linux / Bash", level: "Intermedio" },
      { name: "Postman / Insomnia", level: "Avanzado" },
      { name: "Vercel / Render", level: "Intermedio" },
      { name: "VS Code", level: "Avanzado" }
    ]
  }
];
