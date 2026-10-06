import { Boxes, Cpu, ShieldCheck, Smartphone } from 'lucide-react';
import type { Profile } from '../api/types';
import { Reveal, Section, SectionHeading } from '../components/ui';

const pillars = [
  { icon: Smartphone, title: 'Web and mobile', text: 'React, Laravel, Kotlin/Compose, SwiftUI, React Native and Flutter.' },
  { icon: ShieldCheck, title: 'Security by default', text: 'Encryption at rest, Argon2id, token rotation, RBAC and audit trails.' },
  { icon: Boxes, title: 'Ship and run it', text: 'Docker on Linux, Cloudflare at the edge, CI/CD deploys.' },
  { icon: Cpu, title: 'Automation & AI', text: 'n8n workflows, vision models and TTS added to real processes.' },
];

export function About({ profile }: { profile?: Profile }) {
  return (
    <Section id="about">
      <SectionHeading eyebrow="// about" title="Engineer who owns the whole stack" />
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="space-y-5 text-lg leading-relaxed text-slate-600 lg:col-span-3 dark:text-slate-400">
          {(profile?.bio ?? []).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
        <div className="grid gap-4 lg:col-span-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="glass flex gap-4 p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-500 dark:text-cyan-400">
                  <p.icon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
