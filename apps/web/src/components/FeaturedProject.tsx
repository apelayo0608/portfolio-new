import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../api/types';
import type { HomeLinkedProjectCopy } from '../content/home';

export function FeaturedProject({
  project,
  copy,
  reverse = false,
}: {
  project: Project;
  copy: HomeLinkedProjectCopy;
  reverse?: boolean;
}) {
  return (
    <Link to={`/projects/${project.slug}`} className={reverse ? 'product product--reverse' : 'product'}>
      <figure className="product-media">
        <img
          src={copy.image.src}
          alt={copy.image.alt}
          width={copy.image.width}
          height={copy.image.height}
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="product-body">
        <h3>{project.title}</h3>
        <p className="product-line">{copy.line}</p>
        <p className="product-stack">{copy.stack.join(' · ')}</p>
        <span className="text-cta">
          {copy.cta}
          <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  );
}
