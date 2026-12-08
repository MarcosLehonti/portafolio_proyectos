import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profileData } from '../data/profile';
import { GithubIcon } from './SocialIcons';
import { Code2, Menu, X, Mail } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent('Contacto desde tu Portafolio')}`;

  const navItems = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#skills', label: 'Habilidades' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const wasMobileOpen = mobileMenuOpen;
    setMobileMenuOpen(false);

    const scrollToTarget = () => {
      if (href === '#inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = href.replace('#', '');
      const target = document.getElementById(targetId);
      if (!target) return;

      const headerOffset = 84;
      const elementTop = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementTop - headerOffset),
        behavior: 'smooth',
      });
    };

    if (wasMobileOpen) {
      // Espera un frame para que el cierre del cajón móvil no interrumpa el scroll
      window.setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto pointer-events-auto transition-all duration-500 rounded-2xl ${
          scrolled
            ? 'bg-white/[0.07] backdrop-blur-2xl border border-white/15 py-2.5 px-4 sm:px-5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)]'
            : 'bg-white/[0.03] backdrop-blur-md border border-white/10 py-3.5 px-4 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-500 via-cyan-400 to-pink-500 p-[1.5px] shadow-lg shadow-violet-500/25 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
              <div className="w-full h-full bg-[#0c0e1d]/90 backdrop-blur-md rounded-[10px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-cyan-300 group-hover:text-pink-300 transition-colors duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-white text-base sm:text-lg leading-none tracking-tight">
                {profileData.name}
              </span>
              <span className="text-[10px] font-semibold bg-gradient-to-r from-violet-300 via-cyan-300 to-pink-300 bg-clip-text text-transparent tracking-widest mt-0.5">
                CREATIVE PORTFOLIO
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-300">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3.5 py-1.5 rounded-xl hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-pill text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all duration-300 hover:scale-105"
              title="Perfil de GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={mailtoHref}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white font-semibold text-xs shadow-lg shadow-violet-500/30 hover:shadow-cyan-500/35 hover:brightness-110 transition-all duration-300 hover:scale-105 flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              Contactar
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl glass-pill text-slate-200 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 mt-3 border-t border-white/10 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block px-3 py-2.5 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 font-medium transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 border-t border-white/10 flex items-center gap-3">
                  <a
                    href={profileData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl glass-pill text-slate-200 flex items-center gap-2 text-sm"
                  >
                    <GithubIcon className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={mailtoHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white font-semibold text-sm text-center shadow-lg shadow-violet-500/25 flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Enviar Correo
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
