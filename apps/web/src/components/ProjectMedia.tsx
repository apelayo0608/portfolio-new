import { Play } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Project } from '../api/types';

// Poster with a muted hover preview. Falls back to an accent gradient if media is missing.
export function ProjectMedia({ project, onPlay }: { project: Project; onPlay: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterOk, setPosterOk] = useState(true);
  const [videoOk, setVideoOk] = useState(true);

  const start = () => {
    const v = videoRef.current;
    if (!v || !videoOk) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  const stop = () => videoRef.current?.pause();

  return (
    <button
      type="button"
      onClick={onPlay}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-ink-900"
      aria-label={`Play ${project.title} demo video`}
    >
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(circle at 30% 20%, ${project.accent}55, transparent 60%), #0a0e17` }}
      />
      {!posterOk && (
        <span className="absolute inset-0 grid place-items-center px-4 text-center text-2xl font-bold text-white">
          {project.title}
        </span>
      )}
      {posterOk && (
        <img
          src={project.posterUrl}
          alt={`${project.title} demo preview: ${project.tagline}`}
          loading="lazy"
          onError={() => setPosterOk(false)}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      )}
      {videoOk && (
        <video
          ref={videoRef}
          src={project.videoUrl}
          muted
          loop
          playsInline
          preload="none"
          onError={() => setVideoOk(false)}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}
      <span className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/20">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-ink-950 shadow-xl transition group-hover:scale-110">
          <Play size={22} className="ml-0.5" fill="currentColor" />
        </span>
      </span>
    </button>
  );
}
