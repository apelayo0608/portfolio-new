import { useProfile } from '../api/queries';
import { About } from '../sections/About';
import { AiWorkflow } from '../sections/AiWorkflow';
import { Contact } from '../sections/Contact';
import { Experience } from '../sections/Experience';
import { Hero } from '../sections/Hero';
import { Projects } from '../sections/Projects';
import { Skills } from '../sections/Skills';

export function Home() {
  const { data: profile } = useProfile();
  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      <AiWorkflow />
      <Projects />
      <Skills />
      <Experience />
      <Contact profile={profile} />
    </>
  );
}
