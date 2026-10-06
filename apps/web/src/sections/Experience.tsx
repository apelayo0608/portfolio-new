import { useExperience } from '../api/queries';
import { ErrorState, Reveal, Section, SectionHeading, Skeleton } from '../components/ui';

export function Experience() {
  const { data, isLoading, isError } = useExperience();

  return (
    <Section id="experience">
      <SectionHeading eyebrow="// experience" title="Where I've worked" />
      {isError && <ErrorState />}
      {isLoading && <Skeleton className="h-48" />}
      <ol className="relative space-y-8 border-l border-slate-200 pl-8 dark:border-white/10">
        {data?.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.08}>
            <li className="relative">
              <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 ring-4 ring-slate-50 dark:ring-ink-950" />
              <p className="font-mono text-xs text-slate-500">
                {e.start} to {e.end}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                {e.role} <span className="text-slate-500">· {e.company}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-400">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                    {b}
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
