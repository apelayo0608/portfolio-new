export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Adrian Pelayo</p>
        <p className="font-mono text-xs">React · Tailwind · Express · PostgreSQL · Docker</p>
      </div>
    </footer>
  );
}
