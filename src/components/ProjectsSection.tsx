import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Rocket, FolderGit2 } from 'lucide-react';
import { profileData } from '../data/profile';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="proyectos" className="py-24 relative">
      {/* Decorative section auroras */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-violet-200 text-xs font-semibold mb-4"
          >
            <Rocket className="w-3.5 h-3.5 text-pink-400" />
            <span>PORTFOLIO DESTACADO</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Proyectos de{" "}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-pink-400 bg-clip-text text-transparent animate-aurora-text">
              Software
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-slate-300/90 text-base sm:text-lg leading-relaxed"
          >
            Una selección de proyectos que demuestran mi capacidad para resolver problemas reales, diseñar arquitecturas robustas y construir experiencias excepcionales.
          </motion.p>
        </div>

        {/* Project Cards */}
        <div className="space-y-10">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} total={projectsData.length} />
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl glass-pill text-slate-200 hover:text-white hover:border-cyan-400/45 hover:shadow-lg hover:shadow-cyan-500/15 font-medium text-sm transition-all duration-300 hover:scale-105"
          >
            <FolderGit2 className="w-4 h-4 text-cyan-300" />
            <span>Ver más experimentos y repositorios en GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
