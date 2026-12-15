import { Link } from 'react-router-dom';
import type { Project } from '../api/types';

const workImages: Record<string, { src: string; alt: string; width: number; height: number }> = {
  petops: {
    src: '/work/petops.jpg',
    alt: 'PetOps booking page for Paws & Suds Grooming with services and an AI assistant',
    width: 1280,
    height: 684,
  },
  greenwoods: {
    src: '/work/greenwoods.jpg',
    alt: 'Greenwoods HOA community website with the AI assistant answering a resident question',
    width: 1600,
    height: 820,
  },
};

const cardCopy: Record<string, { text: string; stack: string }> = {
  petops: {
    text: 'Pet owners find grooming slots with an AI assistant and confirm each booking themselves.',
    stack: 'React · Express · PostgreSQL',
  },
  greenwoods: {
    text: 'Residents can pay dues, book amenities and issue QR visitor passes from one community portal.',
    stack: 'Next.js · Express · PostgreSQL',
  },
};

export function ProjectCard({ project }: { project: Project }) {
  const image = workImages[project.slug];
  const copy = cardCopy[project.slug];
  return (
    <figure className="work-card">
      <Link to={`/projects/${project.slug}`} className="work-card-link">
        <div className="screen">
          <img
            src={image?.src ?? project.posterUrl}
            alt={image?.alt ?? `${project.title} project preview`}
            width={image?.width ?? 1600}
            height={image?.height ?? 900}
            loading="lazy"
          />
        </div>
        <h3>
          {project.title} <span aria-hidden="true">↗</span>
        </h3>
        <p>{copy?.text ?? project.tagline}</p>
        <small>{copy?.stack ?? project.techStack.slice(0, 3).join(' · ')}</small>
      </Link>
    </figure>
  );
}
