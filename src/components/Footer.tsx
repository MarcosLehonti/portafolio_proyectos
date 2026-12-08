import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { GithubIcon } from './SocialIcons';
import { Tilt3DCard } from './Tilt3DCard';
import { Mail, ArrowUp, Code2, Copy, Check, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent('Contacto desde tu Portafolio')}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profileData.email)}&su=${encodeURIComponent('Contacto desde tu Portafolio')}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contacto" className="relative pt-24 pb-12 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-40 bg-gradient-to-r from-violet-600/20 via-cyan-500/20 to-pink-500/20 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

        {/* 3D Translucent Contact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <Tilt3DCard
            maxTilt={3}
            glareColor="rgba(236, 72, 153, 0.16)"
            className="group/tilt glass-panel rounded-3xl p-6 sm:p-12 text-center relative overflow-hidden"
          >
            {/* Subtle corner aurora glows inside banner */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-2xl mx-auto space-y-5 relative z-20" style={{ transform: 'translateZ(18px)' }}>
              <span className="inline-block text-xs font-mono font-semibold tracking-wider text-pink-200 uppercase glass-pill px-4 py-1.5 rounded-full border-pink-400/35">
                ¿Hablamos?
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
                ¿Tienes un proyecto en mente o una{" "}
                <span className="bg-gradient-to-r from-violet-300 via-cyan-300 to-pink-300 bg-clip-text text-transparent">
                  vacante para Junior
                </span>
                ?
              </h2>
              <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                Estoy abierto a oportunidades de práctica profesional, proyectos freelance y roles Full Stack Junior. ¡Escríbeme y conversemos!
              </p>

              <div className="pt-4 flex flex-wrap justify-center items-center gap-3">
                <a
                  href={mailtoHref}
                  className="max-w-full px-4 sm:px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-violet-500/30 hover:shadow-cyan-500/35 hover:brightness-110 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="break-all sm:break-normal">{profileData.email}</span>
                </a>

                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded-2xl glass-pill text-slate-200 hover:text-white hover:border-cyan-400/45 text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2"
                  title="Redactar correo en Gmail"
                >
                  <ExternalLink className="w-4 h-4 text-cyan-300" />
                  <span>Abrir en Gmail</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-4 py-3.5 rounded-2xl glass-pill text-slate-200 hover:text-white hover:border-violet-400/45 text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 cursor-pointer"
                  title="Copiar correo electrónico"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-violet-300" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>

                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-2xl glass-pill text-slate-200 hover:text-white hover:border-pink-400/45 text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  <GithubIcon className="w-4 h-4 text-pink-300" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-cyan-300" />
            <span className="font-heading font-semibold text-slate-200">
              {profileData.name}
            </span>
            <span>•</span>
            <span>Desarrollado con React, TypeScript & Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-6">
            <span>© {currentYear} Todos los derechos reservados.</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl glass-pill text-slate-300 hover:text-white hover:border-cyan-400/45 transition-all duration-300 hover:scale-110 cursor-pointer"
              title="Volver arriba"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
