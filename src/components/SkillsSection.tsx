import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/skills';
import { Tilt3DCard } from './Tilt3DCard';
import { Code, Cpu, Database, Wrench, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  "Lenguajes de Programación": <Code className="w-5 h-5 text-violet-300" />,
  "Frameworks & Librerías": <Cpu className="w-5 h-5 text-cyan-300" />,
  "Bases de Datos": <Database className="w-5 h-5 text-emerald-300" />,
  "Herramientas & Entornos": <Wrench className="w-5 h-5 text-pink-300" />,
};

const categoryAccent: Record<string, { border: string; glare: string; iconBg: string; dot: string }> = {
  violet: {
    border: 'hover:border-violet-400/50 hover:shadow-[0_20px_50px_-15px_rgba(139,92,246,0.3)]',
    glare: 'rgba(139, 92, 246, 0.2)',
    iconBg: 'from-violet-500/25 to-fuchsia-500/15 border-violet-400/40',
    dot: 'bg-violet-400 shadow-[0_0_8px_#a78bfa]',
  },
  cyan: {
    border: 'hover:border-cyan-400/50 hover:shadow-[0_20px_50px_-15px_rgba(6,182,212,0.3)]',
    glare: 'rgba(34, 211, 238, 0.2)',
    iconBg: 'from-cyan-500/25 to-blue-500/15 border-cyan-400/40',
    dot: 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]',
  },
  emerald: {
    border: 'hover:border-emerald-400/50 hover:shadow-[0_20px_50px_-15px_rgba(16,185,129,0.3)]',
    glare: 'rgba(52, 211, 153, 0.2)',
    iconBg: 'from-emerald-500/25 to-teal-500/15 border-emerald-400/40',
    dot: 'bg-emerald-400 shadow-[0_0_8px_#34d399]',
  },
  amber: {
    border: 'hover:border-pink-400/50 hover:shadow-[0_20px_50px_-15px_rgba(236,72,153,0.3)]',
    glare: 'rgba(244, 114, 182, 0.2)',
    iconBg: 'from-pink-500/25 to-amber-500/15 border-pink-400/40',
    dot: 'bg-pink-400 shadow-[0_0_8px_#f472b6]',
  },
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative border-y border-white/10 bg-white/[0.015] backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-emerald-200 text-xs font-semibold mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>STACK TECNOLÓGICO</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Habilidades &{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-400 bg-clip-text text-transparent animate-aurora-text">
              Tecnologías
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300/90 text-base leading-relaxed"
          >
            Herramientas y tecnologías que utilizo diariamente para crear productos de software completos y optimizados.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((cat, catIdx) => {
            const accent = categoryAccent[cat.color] || categoryAccent.violet;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: catIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Tilt3DCard
                  maxTilt={6}
                  glareColor={accent.glare}
                  className={`group/tilt glass-panel rounded-3xl p-6 sm:p-7 transition-all duration-300 h-full ${accent.border}`}
                >
                  <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-white/10">
                    <div
                      className={`p-3 rounded-2xl bg-gradient-to-br border shadow-lg transition-transform duration-300 group-hover/tilt:scale-110 ${accent.iconBg}`}
                      style={{ transform: 'translateZ(18px)' }}
                    >
                      {categoryIcons[cat.title] || <Code className="w-5 h-5 text-violet-300" />}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-white">
                        {cat.title}
                      </h3>
                      <span className="text-xs text-slate-400 font-mono">
                        {cat.skills.length} herramientas destacadas
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5" style={{ transform: 'translateZ(12px)' }}>
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border backdrop-blur-sm transition-all duration-200 hover:scale-105 flex items-center gap-1.5 ${
                          skill.highlight
                            ? "bg-white/[0.1] text-white border-white/25 shadow-sm"
                            : "bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]"
                        }`}
                      >
                        {skill.highlight && (
                          <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                        )}
                        <span>{skill.name}</span>
                        {skill.level && (
                          <span className="text-[10px] text-slate-400 font-mono">
                            • {skill.level}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
