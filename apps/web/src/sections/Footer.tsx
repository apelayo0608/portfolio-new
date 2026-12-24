import { profile as contentProfile } from '../../../../content/index';
import { useProfile } from '../api/queries';
import { homeContact } from '../content/home';
import { ExternalLink } from '../shared/ui/ExternalLink';

export function Footer() {
  const { data: profile } = useProfile();
  const email = profile?.email ?? contentProfile.email;
  const socials = profile?.socials ?? contentProfile.socials;

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <h2 className="footer-title">{homeContact.heading}</h2>
        <a className="footer-email" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="footer-links">
          {socials.map((social) => (
            <ExternalLink key={social.label} href={social.url}>
              {social.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
