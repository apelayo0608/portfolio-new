import { useSkills } from '../api/queries';
import type { Skill } from '../api/types';
import { ErrorState, Reveal, Section, SectionHeading, Skeleton } from '../components/ui';

const order = ['Frontend', 'Mobile', 'Backend', 'DevOps', 'Automation & AI', 'Security'];

export function Skills() {
  const { data, isLoading, isError } = useSkills();

  const groups = order
    .map((category) => ({ category, items: (data ?? []).filter((s) => s.category === category) }))
    .filter((g) => g.items.length);

  return (
    <Section id="skills">
      <SectionHeading eyebrow="// skills" title="Tools I use every day" />
      {isError && <ErrorState />}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading && Array.from({ length: 6 },(_, i) => <Skeleton key={i} className="h-56" />)}
        {groups.map((g, i) => (
          <Reveal key={g.category} delay={i * 0.06}>
            <div className="glass h-full p-6">
              <h3 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-indigo-500 dark:text-cyan-400">
                {g.category}
              </h3>
              <ul className="space-y-3">
                {g.items.map((s) => (
                  <SkillRow key={s.id} skill={s} />
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function SkillRow({ skill }: { skill: Skill }) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="text-sm text-slate-700 dark:text-slate-300">{skill.name}</span>
      <span className="flex gap-1" aria-label={`${skill.proficiency} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 w-4 rounded-full ${
              i < skill.proficiency ? 'bg-gradient-to-r from-indigo-500 to-cyan-400' : 'bg-slate-200 dark:bg-white/10'
            }`}
          />
        ))}
      </span>
    </li>
  );
}
