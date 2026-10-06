import { FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import type { Profile } from '../api/types';
import { Reveal, Section } from '../components/ui';

const icons: Record<string, typeof Github> = { GitHub: Github, LinkedIn: Linkedin };

export function Contact({ profile }: { profile?: Profile }) {
  return (
    <Section id="contact">
      <Reveal>
        <div className="glass relative overflow-hidden p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10" />
          <p className="relative mb-3 font-mono text-sm text-indigo-500 dark:text-cyan-400">// contact</p>
          <h2 className="relative text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Let&apos;s build something.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-400">
            I&apos;m open to full-time roles and freelance projects. My inbox is always open.
          </p>
          {profile && (
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
              >
                <Mail size={18} /> {profile.email}
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/15 dark:text-white dark:hover:bg-white/5"
                >
                  <FileText size={18} /> Resume
                </a>
              )}
            </div>
          )}
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            {profile?.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} /> {profile.location}
              </span>
            )}
            {profile?.socials.map((s) => {
              const Icon = icons[s.label];
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white"
                >
                  {Icon && <Icon size={16} />} {s.label}
                </a>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
