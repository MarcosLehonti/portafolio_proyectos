import React from 'react';
import { motion } from 'framer-motion';
import { Project, TechCategory } from '../types/portfolio';
import { VideoPlayer } from './VideoPlayer';
import { Tilt3DCard } from './Tilt3DCard';
import { CheckCircle2, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  total?: number;
}

// Paleta vibrante translúcida por categoría tecnológica
const categoryStyles: Record<TechCategory, string> = {
  frontend: "bg-violet-500/15 text-violet-200 border-violet-400/35 hover:bg-violet-500/25 hover:border-violet-300/60",
  backend:  "bg-emerald-500/15 text-emerald-200 border-emerald-400/35 hover:bg-emerald-500/25 hover:border-emerald-300/60",
  database: "bg-amber-500/15 text-amber-200 border-amber-400/35 hover:bg-amber-500/25 hover:border-amber-300/60",
  devops:   "bg-pink-500/15 text-pink-200 border-pink-400/35 hover:bg-pink-500/25 hover:border-pink-300/60",
  tool:     "bg-cyan-500/15 text-cyan-200 border-cyan-400/35 hover:bg-cyan-500/25 hover:border-cyan-300/60",
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, total }) => {
  const isFeatured = project.id === 'harness-ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tilt3DCard
        maxTilt={3.5}
        glareColor={isFeatured ? 'rgba(251, 191, 36, 0.16)' : 'rgba(34, 211, 238, 0.14)'}
        className={`group/tilt glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-stretch relative overflow-hidden ${
          isFeatured
            ? 'border-amber-300/40 ring-1 ring-amber-400/25 shadow-[0_24px_60px_-15px_rgba(245,158,11,0.22)]'
            : ''
        }`}
      >
        {/* Decorative iridescent corner glows */}
        <div
          className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 ${
            isFeatured ? 'bg-amber-400/20' : 'bg-cyan-400/15'
          }`}
        />
        <div
          className={`absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-3xl pointer-events-none ${
            isFeatured ? 'bg-pink-500/15' : 'bg-violet-500/15'
          }`}
        />

        {/* Video Column with subtle 3D depth */}
        <div
          className="w-full lg:w-1/2 flex flex-col justify-center relative z-20"
          style={{ transform: 'translateZ(20px)' }}
        >
          <VideoPlayer
            videoFileName={project.videoFileName}
            projectTitle={project.title}
            posterUrl={project.posterUrl}
          />
        </div>

        {/* Info Column */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between space-y-5 relative z-20">
          <div>
            {/* Badge & Index */}
            <div className="flex items-center justify-between gap-3 mb-3">
              {project.badgeText && (
                isFeatured ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500/25 via-pink-500/20 to-violet-500/25 text-amber-200 text-xs font-semibold border border-amber-300/45 shadow-[0_0_18px_rgba(251,191,36,0.25)] backdrop-blur-md">
                    {project.badgeText}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 text-cyan-200 text-xs font-medium border border-cyan-300/35 backdrop-blur-md">
                    <Layers className="w-3.5 h-3.5 text-cyan-300" />
                    {project.badgeText}
                  </span>
                )
              )}
              <span className="text-xs font-mono text-slate-400 ml-auto shrink-0 whitespace-nowrap glass-pill px-2.5 py-0.5 rounded-full">
                {String(index + 1).padStart(2, '0')} / {String(total ?? 3).padStart(2, '0')}
              </span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3 group-hover/tilt:bg-gradient-to-r group-hover/tilt:from-white group-hover/tilt:via-cyan-200 group-hover/tilt:to-violet-200 group-hover/tilt:bg-clip-text group-hover/tilt:text-transparent transition-all duration-300">
              {project.title}
            </h3>

            <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed mb-5">
              {project.shortDescription}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.stack.map((item, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border backdrop-blur-sm transition-all duration-200 hover:scale-105 ${
                    categoryStyles[item.category] || "bg-white/10 text-slate-200 border-white/20"
                  }`}
                >
                  {item.name}
                </span>
              ))}
            </div>

            {/* Achievements */}
            <div className="space-y-2.5 bg-white/[0.04] backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10 shadow-inner">
              <h4 className="text-[11px] font-semibold text-cyan-300/80 uppercase tracking-widest mb-2">
                Logros Técnicos:
              </h4>
              <ul className="space-y-2.5">
                {project.achievements.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 drop-shadow-[0_0_6px_rgba(52,211,153,0.5)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
};
