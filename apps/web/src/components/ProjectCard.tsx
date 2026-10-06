import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../api/types';
import { ProjectMedia } from './ProjectMedia';
import { TechBadge } from './ui';

export function ProjectCard({ project, onPlay }: { project: Project; onPlay: (p: Project) => void }) {
  return (
    <article className="glass group flex h-full flex-col p-3 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10">
      <ProjectMedia project={project} onPlay={() => onPlay(project)} />
      <div className="flex flex-1 flex-col p-3 pt-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-500">{project.category}</span>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
          {project.techStack.length > 5 && <TechBadge>+{project.techStack.length - 5}</TechBadge>}
        </div>
        <div className="mt-auto flex items-center justify-between pt-6">
          <div className="flex items-center gap-4">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-cyan-400 dark:hover:text-cyan-300"
            >
              Case study <ArrowUpRight size={16} />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                Live site <ExternalLink size={14} />
              </a>
            )}
          </div>
          {project.isPrivate ? (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500" title="Private repository. Code walkthrough available on request">
              <Lock size={12} /> Private repo
            </span>
          ) : (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <Github size={14} /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
