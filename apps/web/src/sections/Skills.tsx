import { Link } from 'react-router-dom';
import { projects as contentProjects, skills as contentSkills } from '../../../../content/index';
import { useProjects, useSkills } from '../api/queries';
import { homeSkills } from '../content/home';

const skillLabels: Record<string, string> = {
  'Android · Kotlin & Jetpack Compose': 'Android (Kotlin & Jetpack Compose)',
  'iOS · SwiftUI': 'iOS (SwiftUI)',
};

function formatSkillName(name: string) {
  return skillLabels[name] ?? name;
}

export function Skills() {
  const { data: skillData } = useSkills();
  const { data: projectData } = useProjects();
  const skills = skillData ?? contentSkills;
  const projects = projectData ?? contentProjects;
  const bySlug = new Map(projects.map((project) => [project.slug, project]));

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="section-head">
        <h2 id="skills-title">{homeSkills.title}</h2>
      </div>
      <div className="skill-list">
        {homeSkills.groups.map((group) => {
          const names = skills
            .filter((skill) => skill.category === group.category)
            .map((skill) => skill.name);
          if (names.length === 0) return null;
          const proofs = group.proofSlugs.flatMap((slug) => {
            const project = bySlug.get(slug);
            return project ? [project] : [];
          });

          return (
            <div className="skill-row" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-body">
                <ul className="skill-names">
                  {names.map((name) => (
                    <li key={name}>{formatSkillName(name)}</li>
                  ))}
                </ul>
                {group.note && <p className="skill-note">{group.note}</p>}
                {proofs.length > 0 && (
                  <div className="skill-proof">
                    <span className="skill-proof-label">{homeSkills.seeItIn}</span>
                    <ul className="skill-proof-links">
                      {proofs.map((project) => (
                        <li key={project.slug}>
                          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
