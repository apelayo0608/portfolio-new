import { Link } from 'react-router-dom';
import { useProjects } from '../api/queries';
import type { Project } from '../api/types';
import { ProjectCard } from '../components/ProjectCard';

const selectedSlugs = ['petops', 'greenwoods'];
const lineSlugs = ['sparklms', 'universe-ai'];
const lineCopy: Record<string, string> = {
  sparklms: 'Enrolment, course management and progress tracking for universities across the Philippines.',
  'universe-ai': 'A sales platform that replaced spreadsheets for teams tracking thousands of schools.',
};

export function Projects() {
  const { data, isLoading, isError } = useProjects();
  const projects = data ?? [];
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const selected = selectedSlugs.map((slug) => bySlug.get(slug)).filter((p): p is Project => Boolean(p));
  const lines = lineSlugs.map((slug) => bySlug.get(slug)).filter((p): p is Project => Boolean(p));
  const mainSlugs = new Set([...selectedSlugs, ...lineSlugs]);
  const more = projects.filter((p) => !mainSlugs.has(p.slug));

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      {isError && <p className="status">Could not load projects. Please try again.</p>}
      {isLoading && <p className="status">Loading projects…</p>}
      {selected.length > 0 && (
        <div className="grid">
          {selected.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}
      {lines.length > 0 && (
        <div className="lines">
          {lines.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="line line-link">
              <h3>
                {p.title} <span aria-hidden="true">↗</span>
              </h3>
              <p>{lineCopy[p.slug] ?? p.tagline}</p>
            </Link>
          ))}
        </div>
      )}
      {more.length > 0 && (
        <details className="more-projects">
          <summary>More projects</summary>
          {more.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="line line-link">
              <h3>
                {p.title} <span aria-hidden="true">↗</span>
              </h3>
              <p>{p.tagline}</p>
            </Link>
          ))}
        </details>
      )}
    </section>
  );
}
