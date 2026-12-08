import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { GithubIcon } from './SocialIcons';
import { Tilt3DCard } from './Tilt3DCard';
import { Mail, ArrowDown, Sparkles, Terminal, Code2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill text-cyan-200 text-xs font-medium mb-7 shadow-lg shadow-cyan-500/10"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_#34d399]"></span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-pink-300 shrink-0" />
            <span>{profileData.statusText}</span>
          </motion.div>

          {/* Big Name */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-5 leading-[1.1]"
          >
            Hola, soy{" "}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 via-pink-400 to-amber-300 bg-clip-text text-transparent animate-aurora-text drop-shadow-[0_0_28px_rgba(139,92,246,0.35)]">
              {profileData.name}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-2.5 text-lg sm:text-2xl font-semibold text-slate-300 mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent font-heading">
              {profileData.title}
            </span>
            <span className="text-pink-400/70 hidden sm:inline">•</span>
            <span className="text-slate-300/90 text-base sm:text-xl font-normal">
              {profileData.subtitle}
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl text-slate-300/90 text-base sm:text-lg leading-relaxed mb-9"
          >
            {profileData.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full sm:w-auto"
          >
            <a
              href="#proyectos"
              className="group relative w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white font-semibold shadow-xl shadow-violet-500/30 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <Code2 className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Ver Mis Proyectos</span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl glass-pill text-slate-300 hover:text-white hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/20 transition-all duration-300 hover:scale-110 flex items-center justify-center"
                title="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${profileData.email}?subject=${encodeURIComponent('Contacto desde tu Portafolio')}`}
                className="p-3.5 rounded-2xl glass-pill text-slate-300 hover:text-white hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 hover:scale-110 flex items-center justify-center"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* 3D Floating Translucent Terminal Snippet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl"
          >
            <Tilt3DCard
              maxTilt={8}
              glareColor="rgba(34, 211, 238, 0.22)"
              className="group/tilt rounded-2xl glass-panel p-4 text-left font-mono text-xs text-slate-300"
            >
              <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.7)]" />
                <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]" />
                <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                <div className="ml-auto text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-300" />
                  <span>marcos@creative-lab:~</span>
                </div>
              </div>
              <div className="space-y-1.5" style={{ transform: 'translateZ(18px)' }}>
                <p className="text-slate-400">
                  <span className="text-pink-400">$</span> stack --current --mode=creative
                </p>
                <p className="text-cyan-300">
                  &gt; [<span className="text-violet-300">"React"</span>,{' '}
                  <span className="text-emerald-300">"TypeScript"</span>,{' '}
                  <span className="text-pink-300">"Node.js"</span>,{' '}
                  <span className="text-amber-300">"PostgreSQL"</span>,{' '}
                  <span className="text-cyan-300">"AI Agents"</span>]
                </p>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Scroll indicator */}
          <motion.a
            href="#proyectos"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="mt-14 text-slate-400 hover:text-cyan-300 transition-colors flex flex-col items-center gap-1.5 text-xs"
          >
            <span>Desliza para explorar</span>
            <ArrowDown className="w-4 h-4" />
          </motion.a>

        </div>
      </div>
    </section>
  );
};
