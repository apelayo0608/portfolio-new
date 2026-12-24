import { Link } from 'react-router-dom';
import { profile as contentProfile } from '../../../../content/index';
import { useProfile } from '../api/queries';
import { homeNav } from '../content/home';
import { ThemeToggle } from '../shared/ui/ThemeToggle';

export function Navbar() {
  const { data: profile } = useProfile();
  const name = profile?.name ?? contentProfile.name;
  const [firstName, ...rest] = name.split(' ');

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label={`${name} home`}>
        <span>{firstName}</span>
        {rest.length > 0 ? (
          <>
            {' '}
            <span className="brand-last">{rest.join(' ')}</span>
          </>
        ) : null}
      </Link>
      <nav className="site-nav" aria-label="Primary">
        <Link to="/#work">{homeNav.work}</Link>
        <Link to="/#skills">{homeNav.skills}</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
