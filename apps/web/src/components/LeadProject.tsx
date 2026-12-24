import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../api/types';
import type { HomeLinkedProjectCopy } from '../content/home';

export function LeadProject({
  project,
  copy,
}: {
  project: Project;
  copy: HomeLinkedProjectCopy & { fact: string };
}) {
  return (
    <article className="lead" aria-labelledby="lead-title">
      <div className="lead-stage">
        <img
          src={copy.image.src}
          alt={copy.image.alt}
          width={copy.image.width}
          height={copy.image.height}
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="lead-body">
        <div className="lead-main">
          <h3 id="lead-title">{project.title}</h3>
          <p className="lead-line">{copy.line}</p>
        </div>
        <div className="lead-side">
          <p className="lead-fact">{copy.fact}</p>
          <p className="lead-stack">{copy.stack.join(' · ')}</p>
          <Link
            to={`/projects/${project.slug}`}
            className="text-cta"
            aria-label={`Read the case study: ${project.title}`}
          >
            {copy.cta}
            <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </article>
  );
}
