import { profile as contentProfile } from '../../../../content/index';
import type { Profile } from '../api/types';
import { homeIntro } from '../content/home';
import { ExternalLink } from '../shared/ui/ExternalLink';

export function Hero({ profile }: { profile?: Profile }) {
  const yearsExperience = profile?.yearsExperience ?? contentProfile.yearsExperience;
  const location = profile?.location ?? contentProfile.location;
  const socials = profile?.socials ?? contentProfile.socials;

  return (
    <section className="intro" aria-labelledby="intro-title">
      <h1 id="intro-title">{homeIntro.heading}</h1>
      <p className="intro-summary">{homeIntro.summary({ yearsExperience, location })}</p>
      <div className="intro-links">
        {socials.map((social) => (
          <ExternalLink key={social.label} href={social.url}>
            {social.label}
          </ExternalLink>
        ))}
      </div>
    </section>
  );
}
