import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Adrian Pelayo home">
        Adrian Pelayo<b>.</b>
      </Link>
      <nav className="site-nav" aria-label="Primary">
        <Link to="/#work">Work</Link>
        <Link to="/#skills">Skills</Link>
        <a className="nav-contact" href="mailto:apelayo0608@gmail.com">
          Get in touch ↗
        </a>
      </nav>
    </header>
  );
}
