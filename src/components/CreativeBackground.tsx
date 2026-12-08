import React from 'react';

/**
 * Fondo artístico fijo con auroras de color vibrantes, grilla espacial sutil
 * y prismas geométricos 3D flotantes que realzan el efecto de cristal translúcido.
 */
export const CreativeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Base radial depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(139, 92, 246, 0.22), transparent 70%), radial-gradient(ellipse 65% 45% at 90% 30%, rgba(6, 182, 212, 0.14), transparent 65%), radial-gradient(ellipse 60% 50% at 10% 80%, rgba(236, 72, 153, 0.14), transparent 65%)',
        }}
      />

      {/* Vibrant animated aurora orbs */}
      <div className="absolute -top-32 left-1/4 w-[540px] h-[540px] bg-violet-600/22 rounded-full blur-[135px] animate-blob" />
      <div className="absolute top-1/3 -right-24 w-[480px] h-[480px] bg-cyan-500/18 rounded-full blur-[130px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-pink-500/16 rounded-full blur-[140px] animate-blob animation-delay-4000" />
      <div className="absolute top-2/3 -left-20 w-[380px] h-[380px] bg-emerald-500/14 rounded-full blur-[120px] animate-blob" />

      {/* Subtle architectural perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 75% 75% at 50% 40%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 40%, black 40%, transparent 100%)',
        }}
      />

      {/* Floating 3D translucent glass prism shapes */}
      <div className="hidden lg:block perspective-1200">
        <div
          className="absolute top-36 right-[10%] w-28 h-28 rounded-3xl border border-cyan-300/25 bg-gradient-to-br from-cyan-400/15 via-white/5 to-violet-500/15 backdrop-blur-md shadow-2xl shadow-cyan-500/15 animate-float-3d"
        />
        <div
          className="absolute top-[52%] left-[6%] w-24 h-24 rounded-full border border-pink-300/25 bg-gradient-to-tr from-pink-500/15 via-white/5 to-amber-400/15 backdrop-blur-md shadow-2xl shadow-pink-500/15 animate-float-3d-reverse"
        />
        <div
          className="absolute bottom-28 right-[8%] w-20 h-20 rounded-2xl border border-violet-300/25 bg-gradient-to-br from-violet-500/15 via-white/5 to-emerald-400/15 backdrop-blur-md shadow-2xl shadow-violet-500/15 animate-float-3d"
        />
      </div>
    </div>
  );
};
