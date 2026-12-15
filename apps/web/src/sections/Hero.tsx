import type { Profile } from '../api/types';

export function Hero({ profile }: { profile?: Profile }) {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <h1 id="intro-title">
        Senior Software Developer
        <br />
        <span>Web, mobile &amp; automation.</span>
      </h1>
      <p>
        I’ve spent {profile?.yearsExperience ?? 18} years building and running software. I built and run LMS, a learning platform for 12,000+
        university users.
      </p>
    </section>
  );
}
