import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 pt-16 text-center">
      <p className="font-mono text-6xl font-bold text-gradient">404</p>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">This page doesn&apos;t exist.</p>
      <Link to="/" className="mt-8 font-semibold text-indigo-600 hover:text-indigo-500 dark:text-cyan-400">
        Back home
      </Link>
    </div>
  );
}
