import React, { useState, useRef } from 'react';
import { Play, VideoOff, Film } from 'lucide-react';

interface VideoPlayerProps {
  videoFileName: string;
  projectTitle: string;
  posterUrl?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoFileName,
  projectTitle,
  posterUrl
}) => {
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = `/videos/${videoFileName}`;

  const handlePlayToggle = () => {
    if (!videoRef.current || hasError) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setHasError(true);
      });
    }
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-white/[0.04] backdrop-blur-xl border border-white/15 shadow-[0_22px_50px_-15px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.2)] group/video">
      {/* Studio Glass Top Bezel */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-white/[0.05] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="text-[10px] font-mono text-slate-400 truncate max-w-[140px] sm:max-w-[200px]">
          {videoFileName || 'preview.mp4'}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300/80">
          HD Demo
        </span>
      </div>

      <div className="relative w-full aspect-video bg-[#090b17]">
        {!hasError ? (
          <div className="relative w-full h-full cursor-pointer" onClick={handlePlayToggle}>
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterUrl}
              className="w-full h-full object-cover"
              onError={() => setHasError(true)}
              onEnded={() => setIsPlaying(false)}
              onPause={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
              controls={isPlaying}
              playsInline
              muted
            />

            {/* Frosted Glass Play Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#070812]/80 via-[#070812]/35 to-transparent backdrop-blur-[2px] flex flex-col items-center justify-center transition-all duration-300 group-hover/video:bg-[#070812]/25">
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-cyan-400 text-white flex items-center justify-center shadow-[0_0_32px_rgba(139,92,246,0.65)] group-hover/video:scale-110 transition-transform duration-300 border border-white/40">
                  <Play className="w-7 h-7 ml-1 fill-white" />
                </div>
                <span className="mt-3.5 text-xs font-medium text-white glass-pill px-4 py-1.5 rounded-full shadow-lg">
                  Haz clic para ver demo en video
                </span>
              </div>
            )}
          </div>
        ) : (
          /* ELEGANT PLACEHOLDER IF VIDEO DOES NOT EXIST YET */
          <div className="relative w-full h-full bg-gradient-to-br from-[#0e1024] via-[#131633] to-[#0a0c1c] p-6 flex flex-col items-center justify-center text-center overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-violet-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl" />

            <div className="relative mb-3 w-14 h-14 rounded-2xl glass-pill flex items-center justify-center shadow-sm text-cyan-300">
              <Film className="w-7 h-7" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center text-white text-[10px]">
                <Play className="w-3 h-3 ml-0.5 fill-white" />
              </div>
            </div>

            <p className="text-sm font-semibold text-white font-heading">
              Preview de {projectTitle}
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-300 glass-pill px-3 py-1.5 rounded-lg">
              <VideoOff className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Coloca <code className="text-cyan-300 font-mono text-[11px]">{videoFileName}</code> en{' '}
                <code className="text-emerald-300 font-mono text-[11px]">/public/videos/</code>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
