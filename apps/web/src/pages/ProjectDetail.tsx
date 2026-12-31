import { Link, useParams } from 'react-router-dom';
import { useProject } from '../api/queries';
import { publicContent } from '../api/query-client';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug = '' } = useParams();
  const { data: p, isLoading, isError, error } = useProject(slug);

  if (import.meta.env.MODE === 'pages' && !publicContent.projects.some((project) => project.slug === slug)) return <NotFound />;
  if (isError && (error as { response?: { status?: number } }).response?.status === 404) return <NotFound />;

  return (
    <article className="detail">
      <Link to="/#work" className="back-link">
        ← All work
      </Link>

      {isError && <p className="status">Could not load this project. Please try again.</p>}
      {isLoading && <p className="status">Loading project…</p>}

      {p && (
        <>
          <header className="detail-head">
            <p className="eyebrow">{p.category}</p>
            <h1>{p.title}</h1>
            <p className="detail-tagline">{p.tagline}</p>
            <div className="detail-links">
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noreferrer">
                  Visit live site ↗
                </a>
              )}
              {!p.isPrivate && p.repoUrl && (
                <a href={p.repoUrl} target="_blank" rel="noreferrer">
                  View on GitHub ↗
                </a>
              )}
              {p.isPrivate && <span>Private repository · walkthrough on request</span>}
            </div>
          </header>

          <div className="detail-media">
            <video src={p.videoUrl} poster={p.posterUrl} controls playsInline preload="metadata" aria-label={`${p.title} demo video`} />
          </div>

          <div className="detail-body">
            <div>
              <section className="detail-section">
                <h2>The problem</h2>
                <p>{p.problem}</p>
              </section>
              <section className="detail-section">
                <h2>The solution</h2>
                <p>{p.description}</p>
              </section>
              <section className="detail-section">
                <h2>Highlights</h2>
                <ul className="detail-list">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </section>
            </div>
            <aside>
              <section className="detail-section">
                <h2>Architecture</h2>
                <ol className="arch-list">
                  {p.architecture.map((layer) => (
                    <li key={layer}>{layer}</li>
                  ))}
                </ol>
              </section>
              <section className="detail-section">
                <h2>Tech stack</h2>
                <p className="tech-stack">{p.techStack.join(' · ')}</p>
              </section>
            </aside>
          </div>

          {p.walkthroughUrl && (
            <section className="detail-section walkthrough">
              <h2>Full walkthrough</h2>
              <video src={p.walkthroughUrl} controls playsInline preload="metadata" aria-label={`${p.title} full walkthrough`} />
            </section>
          )}
        </>
      )}
    </article>
  );
}
