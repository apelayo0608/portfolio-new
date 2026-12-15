import { useProfile } from '../api/queries';
import { Hero } from '../sections/Hero';
import { Projects } from '../sections/Projects';
import { Skills } from '../sections/Skills';

export function Home() {
  const { data: profile } = useProfile();
  return (
    <>
      <Hero profile={profile} />
      <Projects />
      <Skills />
    </>
  );
}
