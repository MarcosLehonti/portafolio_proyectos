import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ScreenDistortionPulseProps {
  targetRef: React.RefObject<HTMLElement | null>;
  intervalMs?: number;
}

/**
 * Pulso artístico de distorsión holográfica y aberración cromática
 * que recorre la pantalla completa cada 20 segundos (~850 ms de duración)
 * sin afectar el rendimiento en reposo ni la legibilidad continua.
 */
export const ScreenDistortionPulse: React.FC<ScreenDistortionPulseProps> = ({
  targetRef,
  intervalMs = 20000,
}) => {
  const [isActive, setIsActive] = useState(false);
  const displacementRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const triggerPulse = () => {
      const target = targetRef.current;
      if (!target) return;

      setIsActive(true);
      const duration = 850;
      const startTime = performance.now();

      target.style.filter = 'url(#aurora-warp-filter)';
      target.style.willChange = 'filter, transform';

      const animateFrame = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Curva de onda holográfica con doble pico suave + glitch breve
        const wave = Math.sin(progress * Math.PI);
        const microRipple = Math.sin(progress * Math.PI * 5);
        const scale = Math.max(0, wave * 18 + Math.abs(microRipple) * wave * 6);

        if (displacementRef.current) {
          displacementRef.current.setAttribute('scale', scale.toFixed(2));
        }
        if (turbulenceRef.current) {
          const baseFreqY = 0.014 + wave * 0.028;
          turbulenceRef.current.setAttribute('baseFrequency', `0.004 ${baseFreqY.toFixed(4)}`);
        }

        // Micro desplazamiento lateral cromático muy sutil
        const skew = (microRipple * wave * 0.55).toFixed(3);
        target.style.transform = `skewX(${skew}deg)`;

        if (progress < 1) {
          rafId = requestAnimationFrame(animateFrame);
        } else {
          target.style.filter = '';
          target.style.transform = '';
          target.style.willChange = '';
          if (displacementRef.current) {
            displacementRef.current.setAttribute('scale', '0');
          }
          setIsActive(false);
        }
      };

      rafId = requestAnimationFrame(animateFrame);
    };

    const intervalId = window.setInterval(triggerPulse, intervalMs);

    return () => {
      window.clearInterval(intervalId);
      cancelAnimationFrame(rafId);
      if (targetRef.current) {
        targetRef.current.style.filter = '';
        targetRef.current.style.transform = '';
        targetRef.current.style.willChange = '';
      }
    };
  }, [targetRef, intervalMs]);

  return (
    <>
      {/* SVG Filter para distorsión líquida/holográfica */}
      <svg className="fixed w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="aurora-warp-filter" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.004 0.014"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Barrido prismático y aberración cromática a pantalla completa */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.85, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
            className="fixed inset-0 pointer-events-none z-[70] overflow-hidden"
            aria-hidden="true"
          >
            {/* Onda prismática recorriendo la pantalla de arriba hacia abajo */}
            <motion.div
              initial={{ y: '-25vh' }}
              animate={{ y: '120vh' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-44 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent backdrop-blur-[3px] relative"
            >
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-violet-500/0 via-cyan-300/90 to-pink-500/0 shadow-[0_0_24px_rgba(34,211,238,0.85)]" />
              <div className="absolute inset-x-0 top-[44%] h-[1px] bg-gradient-to-r from-transparent via-pink-400/80 to-transparent" />
              <div className="absolute inset-x-0 top-[56%] h-[1px] bg-gradient-to-r from-transparent via-violet-400/80 to-transparent" />
            </motion.div>

            {/* Destello cromático sutil en los bordes de la pantalla */}
            <div className="absolute inset-0 shadow-[inset_4px_0_24px_rgba(34,211,238,0.22),inset_-4px_0_24px_rgba(236,72,153,0.22)]" />

            {/* Líneas de escaneo sutiles */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.08) 3px, rgba(255,255,255,0.08) 4px)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
