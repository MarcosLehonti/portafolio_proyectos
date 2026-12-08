import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { Footer } from './components/Footer';
import { CreativeBackground } from './components/CreativeBackground';
import { ScreenDistortionPulse } from './components/ScreenDistortionPulse';

export const App: React.FC = () => {
  const warpTargetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#070812] text-slate-100 font-sans selection:bg-violet-500/40 selection:text-white">
      {/* Top Aurora Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-500 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
      />

      {/* Artistic Aurora & 3D Glass Prism Backdrop */}
      <CreativeBackground />

      {/* Translucent Navigation Header */}
      <Navbar />

      {/* Full-screen holographic distortion pulse every 20 seconds */}
      <ScreenDistortionPulse targetRef={warpTargetRef} intervalMs={20000} />

      {/* Content wrapper targeted by the 20s holographic warp */}
      <div ref={warpTargetRef} className="relative z-10">
        {/* Main Content Sections */}
        <main>
          <Hero />
          <ProjectsSection />
          <SkillsSection />
        </main>

        {/* Footer & Contact */}
        <Footer />
      </div>
    </div>
  );
};

export default App;
