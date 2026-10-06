import { Bot, FileText, GitPullRequest, Rocket, ScanSearch } from 'lucide-react';
import { Reveal, Section, SectionHeading } from '../components/ui';

const steps = [
  {
    icon: FileText,
    title: 'Spec & guardrails',
    text: 'I write the spec, architecture and project rules (CLAUDE.md, AGENTS.md) so agents work inside clear limits.',
  },
  {
    icon: Bot,
    title: 'Agents build',
    text: 'Claude Code, Codex and Cursor turn the plan into code, tests and migrations quickly.',
  },
  {
    icon: ScanSearch,
    title: 'Senior review',
    text: '15 years of instinct catch what models miss: auth gaps, data leaks, race conditions and bad schema decisions.',
  },
  {
    icon: GitPullRequest,
    title: 'Harden & test',
    text: 'Encryption, RBAC, validation, Playwright and API tests, all before anything merges.',
  },
  {
    icon: Rocket,
    title: 'Ship & run',
    text: 'Docker on Linux, Cloudflare in front, CI/CD deploys and health checks. Then I iterate.',
  },
];

const eras = [
  { year: '2010', label: 'PHP & MySQL by hand' },
  { year: '2014', label: 'Laravel & modern JS' },
  { year: '2017', label: 'Native & cross-platform mobile' },
  { year: '2020', label: 'Docker, Linux, Cloudflare' },
  { year: '2024', label: 'AI coding agents' },
];

export function AiWorkflow() {
  return (
    <Section id="workflow">
      <SectionHeading
        eyebrow="// how I build"
        title="15 years of craft, multiplied by AI agents"
        subtitle="I didn't start with AI. I learned to build software by hand first. Now I use that experience to direct coding agents and ship faster without lowering the bar."
      />

      <Reveal className="mb-14">
        <ol className="relative flex flex-col gap-5 sm:flex-row sm:justify-between sm:gap-0">
          <div className="absolute bottom-2 left-[9px] top-2 w-0.5 bg-gradient-to-b from-slate-300 via-indigo-500 to-cyan-400 sm:bottom-auto sm:left-0 sm:right-0 sm:top-[9px] sm:h-0.5 sm:w-auto sm:bg-gradient-to-r dark:from-white/10" />
          {eras.map((e, i) => (
            <li key={e.year} className="relative flex items-center gap-4 sm:w-32 sm:flex-col sm:gap-0 sm:text-center">
              <span
                className={`h-5 w-5 shrink-0 rounded-full ring-4 ring-slate-50 dark:ring-ink-950 ${
                  i === eras.length - 1 ? 'bg-cyan-400 shadow-[0_0_20px_4px] shadow-cyan-400/50' : 'bg-indigo-500'
                }`}
              />
              <span className="flex flex-col sm:items-center">
                <span className="font-mono text-sm font-semibold text-slate-900 sm:mt-3 dark:text-white">{e.year}</span>
                <span className="mt-0.5 text-xs text-slate-500 sm:mt-1 dark:text-slate-400">{e.label}</span>
              </span>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <div className="glass relative h-full p-5">
              <span className="absolute right-4 top-4 font-mono text-xs text-slate-400">0{i + 1}</span>
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-500 dark:text-cyan-400">
                <s.icon size={22} />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
