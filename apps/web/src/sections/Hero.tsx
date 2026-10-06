import { motion } from 'framer-motion';
import { ArrowDown, Github, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Profile } from '../api/types';

const roles = ['AI-augmented engineer', 'Full-stack developer', 'Mobile developer', 'React & React Native', 'PHP / Laravel', 'Docker · Linux · Cloudflare'];
const marquee = ['Claude Code', 'Codex', 'Cursor', 'React', 'React Native', 'Kotlin', 'Jetpack Compose', 'SwiftUI', 'Flutter', 'PHP', 'Laravel', 'Node.js', 'TypeScript', 'PostgreSQL', 'MySQL', 'Tailwind', 'Docker', 'Linux', 'Cloudflare', 'n8n'];

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="mt-3 block min-h-[2.5em] text-3xl sm:min-h-[1.3em] sm:text-5xl lg:text-6xl">
      <motion.span
        key={roles[i]}
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-gradient inline-block pb-1"
      >
        {roles[i]}
      </motion.span>
    </span>
  );
}

export function Hero({ profile }: { profile?: Profile }) {
  const github = profile?.socials.find((s) => s.label === 'GitHub');
  return (
    <section className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-4 pt-24 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {profile?.yearsExperience ?? 15}+ years in software · now building with AI agents
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
          Hi, I&apos;m {profile?.name ?? 'Adrian Pelayo'}.
          <RotatingRole />
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400">
          {profile?.headline ?? '15+ years of building web and mobile apps by hand. Now I lead AI coding agents to ship secure, production-ready software faster.'}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
          >
            View projects <ArrowDown size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:bg-white/5"
          >
            <Mail size={18} /> Contact me
          </a>
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-semibold text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <Github size={18} /> GitHub
            </a>
          )}
        </div>
      </motion.div>

      <motion.dl
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-14 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4"
      >
        {[
          [`${profile?.yearsExperience ?? 15}+`, 'Years building software'],
          ['Web + Mobile', 'Android, iOS, cross-platform'],
          ['6', 'Production projects showcased'],
          ['AI agents', 'Claude Code · Codex · Cursor'],
        ].map(([value, label]) => (
          <div key={label} className="border-l-2 border-indigo-500/60 pl-4">
            <dt className="sr-only">{label}</dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-white">{value}</dd>
            <dd className="mt-1 text-sm text-slate-500">{label}</dd>
          </div>
        ))}
      </motion.dl>

      <div className="mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-3">
          {[...marquee, ...marquee].map((t, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-lg border border-slate-200 px-4 py-2 font-mono text-sm text-slate-500 dark:border-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
