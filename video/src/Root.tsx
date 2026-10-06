import { Composition } from 'remotion';
import { projects } from '../../content/index';
import { featuresBySlug } from './features';
import { DemoVideo } from './scenes';
import { totalFrames } from './timing';

export function Root() {
  return (
    <>
      {projects.map((project) => (
        <Composition
          key={project.slug}
          id={project.slug}
          component={DemoVideo}
          durationInFrames={totalFrames(featuresBySlug[project.slug]?.length ?? 0)}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ project }}
        />
      ))}
    </>
  );
}
