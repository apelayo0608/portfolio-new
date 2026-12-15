import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>This page doesn’t exist.</p>
      <Link to="/" className="text-link">
        Back home ↗
      </Link>
    </section>
  );
}
