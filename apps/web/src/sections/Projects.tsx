import { useCallback, useMemo, useState } from 'react';
import { useProjects } from '../api/queries';
import type { Project } from '../api/types';
import { ProjectCard } from '../components/ProjectCard';
import { ErrorState, Reveal, Section, SectionHeading, Skeleton } from '../components/ui';
import { VideoModal } from '../components/VideoModal';

export function Projects() {
  const { data, isLoading, isError } = useProjects();
  const [filter, setFilter] = useState('All');
  const [playing, setPlaying] = useState<Project | null>(null);
  const close = useCallback(() => setPlaying(null), []);

  const categories = useMemo(() => ['All', ...new Set((data ?? []).map((p) => p.category))], [data]);
  const visible = (data ?? []).filter((p) => filter === 'All' || p.category === filter);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="// projects"
        title="Selected work"
        subtitle="Each project has a short demo video. Hover a card to preview it, or click to watch."
      />
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              filter === c
                ? 'bg-slate-900 text-white dark:bg-white dark:text-ink-950'
                : 'text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-white/10'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      {isError && <ErrorState />}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-[440px]" />)}
        {visible.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.08}>
            <ProjectCard project={p} onPlay={setPlaying} />
          </Reveal>
        ))}
      </div>
      <VideoModal project={playing} onClose={close} />
    </Section>
  );
}
