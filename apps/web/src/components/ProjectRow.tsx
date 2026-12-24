import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../api/types';
import type { HomeProjectCopy } from '../content/home';

export function ProjectRow({ project, copy }: { project: Project; copy: HomeProjectCopy }) {
  return (
    <li>
      <Link to={`/projects/${project.slug}`} className="project-row">
        <img
          className="project-thumb"
          src={copy.image.src}
          alt={copy.image.alt}
          width={copy.image.width}
          height={copy.image.height}
          loading="lazy"
          decoding="async"
        />
        <div className="project-row-body">
          <h3 className="project-row-title">{project.title}</h3>
          <p className="project-row-line">{copy.line}</p>
          <p className="project-row-stack">{copy.stack.join(' · ')}</p>
        </div>
        <ArrowRight className="project-row-arrow" aria-hidden="true" size={20} strokeWidth={1.75} />
      </Link>
    </li>
  );
}
