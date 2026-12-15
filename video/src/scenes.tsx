import type { FC, ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import type { ProjectContent } from '../../content';
import { C, clamp, fade, mono, sans, slideUp, useSpring } from './kit';

import { featuresBySlug } from './features';
import { TIMING } from './timing';

export type Feature = { title: string; text: string; Mock: FC<{ accent: string }> };

// Fades a whole scene in and out so cuts feel smooth.
function SceneFade({ children }: { children: ReactNode }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = Math.min(fade(frame, 0, 12), interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], clamp));
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
}

function Background({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 60;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 700,
          left: 200 + drift,
          top: -300,
          borderRadius: '50%',
          background: accent,
          opacity: 0.16,
          filter: 'blur(160px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 600,
          right: -100 - drift,
          bottom: -320,
          borderRadius: '50%',
          background: '#6366f1',
          opacity: 0.14,
          filter: 'blur(160px)',
        }}
      />
    </AbsoluteFill>
  );
}

function Logo({ project, size = 96 }: { project: ProjectContent; size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.26,
        background: `linear-gradient(135deg, ${project.accent}, ${project.accent}55)`,
        display: 'grid',
        placeItems: 'center',
        fontSize: size * 0.42,
        fontWeight: 800,
        color: C.bg,
        boxShadow: `0 20px 60px ${project.accent}55`,
      }}
    >
      {project.title
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)}
    </div>
  );
}

function TitleCard({ project }: { project: ProjectContent }) {
  const frame = useCurrentFrame();
  const pop = useSpring(4, 12);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: sans, textAlign: 'center' }}>
      <div style={{ transform: `scale(${pop})` }}>
        <Logo project={project} size={120} />
      </div>
      <div style={{ ...slideUp(frame, 14), marginTop: 40, fontFamily: mono, fontSize: 26, letterSpacing: 6, color: project.accent }}>
        {project.category.toUpperCase()}
      </div>
      <div style={{ ...slideUp(frame, 20), fontSize: 120, fontWeight: 800, color: '#fff', letterSpacing: -3, marginTop: 6 }}>
        {project.title}
      </div>
      <div style={{ ...slideUp(frame, 30), fontSize: 38, color: C.muted, marginTop: 14, maxWidth: 1400 }}>{project.tagline}</div>
    </AbsoluteFill>
  );
}

function ProblemScene({ project }: { project: ProjectContent }) {
  const frame = useCurrentFrame();
  const words = project.problem.split(' ');
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: sans, padding: '0 220px' }}>
      <div style={{ ...slideUp(frame, 4), fontFamily: mono, fontSize: 28, color: C.red, letterSpacing: 4, marginBottom: 30 }}>
        THE PROBLEM
      </div>
      <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.25, color: '#fff', textAlign: 'center' }}>
        {words.map((w, i) => (
          <span key={i} style={{ opacity: interpolate(frame, [10 + i * 1.6, 18 + i * 1.6], [0.15, 1], clamp) }}>
            {w}{' '}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
}

function BrowserFrame({ project, children }: { project: ProjectContent; children: ReactNode }) {
  const enter = useSpring(0, 16);
  return (
    <div
      style={{
        position: 'absolute',
        left: 660,
        top: 140,
        width: 1200,
        height: 800,
        borderRadius: 18,
        overflow: 'hidden',
        background: C.bg,
        border: `1px solid ${C.border}`,
        boxShadow: `0 40px 120px rgba(0,0,0,.6), 0 0 0 1px ${project.accent}22`,
        transform: `translateX(${(1 - enter) * 120}px) scale(${0.96 + 0.04 * enter})`,
        opacity: enter,
        fontFamily: sans,
      }}
    >
      <div style={{ height: 46, display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px', background: '#0b0f1a', borderBottom: `1px solid ${C.border}` }}>
        {['#f87171', '#fbbf24', '#34d399'].map((c) => (
          <div key={c} style={{ width: 13, height: 13, borderRadius: 99, background: c, opacity: 0.85 }} />
        ))}
        <div
          style={{
            marginLeft: 20,
            flex: 1,
            maxWidth: 520,
            height: 28,
            borderRadius: 8,
            background: C.panel2,
            color: C.dim,
            fontSize: 14,
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            fontFamily: mono,
          }}
        >
          🔒 {project.slug === 'sparklms' ? 'lms' : project.slug}.app
        </div>
      </div>
      <div style={{ position: 'relative', height: 754 }}>{children}</div>
    </div>
  );
}

function FeatureScene({ project, feature, index, count }: { project: ProjectContent; feature: Feature; index: number; count: number }) {
  const frame = useCurrentFrame();
  const { Mock } = feature;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: 'absolute', left: 90, top: 300, width: 520 }}>
        <div style={{ ...slideUp(frame, 6), fontFamily: mono, fontSize: 26, color: project.accent, letterSpacing: 3 }}>
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </div>
        <div style={{ ...slideUp(frame, 12), fontSize: 58, fontWeight: 800, color: '#fff', lineHeight: 1.08, marginTop: 18, letterSpacing: -1 }}>
          {feature.title}
        </div>
        <div style={{ ...slideUp(frame, 20), fontSize: 27, color: C.muted, lineHeight: 1.45, marginTop: 24 }}>{feature.text}</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 44 }}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i} style={{ height: 6, width: i === index ? 56 : 20, borderRadius: 6, background: i === index ? project.accent : 'rgba(255,255,255,.15)' }} />
          ))}
        </div>
      </div>
      <BrowserFrame project={project}>
        <Mock accent={project.accent} />
      </BrowserFrame>
    </AbsoluteFill>
  );
}

function ArchitectureScene({ project }: { project: ProjectContent }) {
  const frame = useCurrentFrame();
  const layers = project.architecture;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: sans }}>
      <div style={{ ...slideUp(frame, 2), fontFamily: mono, fontSize: 28, color: project.accent, letterSpacing: 4, marginBottom: 50 }}>
        ARCHITECTURE
      </div>
      {layers.map((layer, i) => {
        const start = 10 + i * 18;
        const lineH = interpolate(frame, [start - 8, start], [0, 56], clamp);
        return (
          <div key={layer} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {i > 0 && <div style={{ width: 3, height: 56, background: `linear-gradient(${project.accent}, ${project.accent}22)`, clipPath: `inset(0 0 ${56 - lineH}px 0)` }} />}
            <div
              style={{
                ...slideUp(frame, start, 20),
                width: 1000,
                padding: '30px 40px',
                borderRadius: 18,
                textAlign: 'center',
                fontSize: 36,
                fontWeight: 600,
                color: '#fff',
                background: `${project.accent}14`,
                border: `2px solid ${project.accent}66`,
              }}
            >
              {layer}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function TechOutro({ project }: { project: ProjectContent }) {
  const frame = useCurrentFrame();
  const outroStart = 70;
  const techOpacity = interpolate(frame, [outroStart - 8, outroStart], [1, 0], clamp);
  const pop = useSpring(outroStart, 13);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: sans }}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: techOpacity }}>
        <div style={{ fontFamily: mono, fontSize: 28, color: project.accent, letterSpacing: 4, marginBottom: 40 }}>BUILT WITH</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18, maxWidth: 1500 }}>
          {project.techStack.map((t, i) => {
            const s = interpolate(frame, [4 + i * 3, 14 + i * 3], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
            return (
              <div
                key={t}
                style={{
                  padding: '16px 30px',
                  borderRadius: 14,
                  fontSize: 32,
                  fontFamily: mono,
                  color: C.text,
                  background: C.panel,
                  border: `1px solid ${C.border}`,
                  transform: `scale(${s})`,
                  opacity: s,
                }}
              >
                {t}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {frame >= outroStart && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `scale(${0.9 + 0.1 * pop})`, opacity: pop }}>
          <Logo project={project} size={110} />
          <div style={{ fontSize: 88, fontWeight: 800, color: '#fff', marginTop: 34, letterSpacing: -2 }}>{project.title}</div>
          <div style={{ fontSize: 30, color: C.muted, marginTop: 16 }}>Designed & built by Adrian Pelayo · 18 years · web, mobile &amp; automation</div>
          <div style={{ fontFamily: mono, fontSize: 24, color: project.accent, marginTop: 20 }}>github.com/apelayo0608</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}

export function DemoVideo({ project }: { project: ProjectContent }) {
  const features = featuresBySlug[project.slug] ?? [];
  let at = 0;
  const seq = (frames: number, node: ReactNode, key: string) => {
    const from = at;
    at += frames;
    return (
      <Sequence key={key} from={from} durationInFrames={frames}>
        <SceneFade>{node}</SceneFade>
      </Sequence>
    );
  };
  return (
    <AbsoluteFill>
      <Background accent={project.accent} />
      {seq(TIMING.title, <TitleCard project={project} />, 'title')}
      {seq(TIMING.problem, <ProblemScene project={project} />, 'problem')}
      {features.map((f, i) =>
        seq(TIMING.feature, <FeatureScene project={project} feature={f} index={i} count={features.length} />, `f${i}`),
      )}
      {seq(TIMING.arch, <ArchitectureScene project={project} />, 'arch')}
      {seq(TIMING.outro, <TechOutro project={project} />, 'outro')}
    </AbsoluteFill>
  );
}
