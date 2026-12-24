import { useProjects } from '../api/queries';
import { FeaturedProject } from '../components/FeaturedProject';
import { LeadProject } from '../components/LeadProject';
import { ProjectRow } from '../components/ProjectRow';
import { ProjectsEmpty, ProjectsError, ProjectsLoading } from '../components/ProjectStates';
import { featuredProjectsCopy, homeWork, leadProjectCopy, listProjectsCopy } from '../content/home';

export function Projects() {
  const { data, isPending, isError, isFetching, refetch } = useProjects();
  const projects = data ?? [];
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const leadProject = bySlug.get(leadProjectCopy.slug);
  const featured = featuredProjectsCopy.flatMap((copy) => {
    const project = bySlug.get(copy.slug);
    return project ? [{ copy, project }] : [];
  });
  const list = listProjectsCopy.flatMap((copy) => {
    const project = bySlug.get(copy.slug);
    return project ? [{ copy, project }] : [];
  });
  const retry = () => {
    void refetch();
  };

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">{homeWork.title}</h2>
        <p className="work-note">{homeWork.note}</p>
      </div>

      {isError && projects.length === 0 && <ProjectsError onRetry={retry} isRetrying={isFetching} />}
      {isPending && !data && <ProjectsLoading />}
      {data && projects.length === 0 && !isError && <ProjectsEmpty onRetry={retry} isRetrying={isFetching} />}

      {leadProject && <LeadProject project={leadProject} copy={leadProjectCopy} />}

      {featured.length > 0 && (
        <div className="products">
          {featured.map((item, index) => (
            <FeaturedProject
              key={item.project.slug}
              project={item.project}
              copy={item.copy}
              reverse={index === 1}
            />
          ))}
        </div>
      )}

      {list.length > 0 && (
        <ul className="project-list">
          {list.map((item) => (
            <ProjectRow key={item.project.slug} project={item.project} copy={item.copy} />
          ))}
        </ul>
      )}
    </section>
  );
}
