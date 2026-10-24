import { ArrowLeft, Check, ExternalLink, Github, Lock } from 'lucide-react';
import { Fragment } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProject } from '../api/queries';
import { ErrorState, Reveal, Skeleton, TechBadge } from '../components/ui';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug = '' } = useParams();
  const { data: p, isLoading, isError, error } = useProject(slug);

  if (isError && (error as { response?: { status?: number } }).response?.status === 404) return <NotFound />;

  return (
    <article className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6">
      <Link
        to="/#projects"
        className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft size={16} /> All projects
      </Link>

      {isError && <ErrorState />}
      {isLoading && (
        <div className="space-y-6">
          <Skeleton className="h-12 w-2/3" />
          <Skeleton className="aspect-video" />
        </div>
      )}

      {p && (
        <>
          <Reveal>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} />
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">{p.category}</span>
              {p.isPrivate && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-slate-300 px-2 py-0.5 text-xs text-slate-500 dark:border-white/10">
                  <Lock size={11} /> Private repo · walkthrough on request
                </span>
              )}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">{p.title}</h1>
            <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">{p.tagline}</p>
            {(p.liveUrl || !p.isPrivate) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    Visit live site <ExternalLink size={16} />
                  </a>
                )}
                {!p.isPrivate && (
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${
                      p.liveUrl
                        ? 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400'
                    }`}
                  >
                    <Github size={16} /> View on GitHub
                  </a>
                )}
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <video
              src={p.videoUrl}
              poster={p.posterUrl}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-2xl bg-black shadow-2xl ring-1 ring-slate-200 dark:ring-white/10"
            />
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            <div className="space-y-10 lg:col-span-2">
              <Reveal>
                <h2 className="mb-3 font-mono text-sm font-semibold uppercase tracking-wider text-indigo-500 dark:text-cyan-400">
                  The problem
                </h2>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{p.problem}</p>
              </Reveal>
              <Reveal>
                <h2 className="mb-3 font-mono text-sm font-semibold uppercase tracking-wider text-indigo-500 dark:text-cyan-400">
                  The solution
                </h2>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{p.description}</p>
              </Reveal>
              <Reveal>
                <h2 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-indigo-500 dark:text-cyan-400">
                  Highlights
                </h2>
                <ul className="space-y-3">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-slate-700 dark:text-slate-300">
                      <Check size={18} className="mt-1 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="space-y-6">
              <Reveal className="glass p-6">
                <h2 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-slate-500">Architecture</h2>
                <div className="flex flex-col items-stretch">
                  {p.architecture.map((layer, i) => (
                    <Fragment key={layer}>
                      {i > 0 && <div className="mx-auto h-5 w-px bg-slate-300 dark:bg-white/20" />}
                      <div
                        className="rounded-lg border px-3 py-2.5 text-center text-sm text-slate-800 dark:text-slate-200"
                        style={{ borderColor: `${p.accent}66`, background: `${p.accent}12` }}
                      >
                        {layer}
                      </div>
                    </Fragment>
                  ))}
                </div>
              </Reveal>
              <Reveal className="glass p-6">
                <h2 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-slate-500">Tech stack</h2>
                <div className="flex flex-wrap gap-1.5">
                  {p.techStack.map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
                </div>
              </Reveal>
            </aside>
          </div>

          {p.walkthroughUrl && (
            <Reveal className="mt-14">
              <h2 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-indigo-500 dark:text-cyan-400">
                Full walkthrough
              </h2>
              <video
                src={p.walkthroughUrl}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full rounded-2xl bg-black shadow-2xl ring-1 ring-slate-200 dark:ring-white/10"
              />
            </Reveal>
          )}
        </>
      )}
    </article>
  );
}
