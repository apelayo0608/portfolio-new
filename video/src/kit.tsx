// Shared building blocks for the demo videos: timing helpers, mock-UI primitives and an animated cursor.
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import type { CSSProperties, ReactNode } from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const { fontFamily: sans } = loadInter('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] });
export const { fontFamily: mono } = loadMono('normal', { weights: ['400', '600'], subsets: ['latin'] });

export const C = {
  bg: '#05070d',
  panel: '#0d1220',
  panel2: '#121a2c',
  border: 'rgba(255,255,255,0.08)',
  text: '#e2e8f0',
  muted: '#94a3b8',
  dim: '#64748b',
  green: '#34d399',
  red: '#f87171',
  amber: '#fbbf24',
  blue: '#60a5fa',
};

// ---------- timing helpers ----------
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export const fade = (frame: number, start: number, dur = 12) => interpolate(frame, [start, start + dur], [0, 1], clamp);

export const slideUp = (frame: number, start: number, dist = 24, dur = 14): CSSProperties => ({
  opacity: fade(frame, start, dur),
  transform: `translateY(${interpolate(frame, [start, start + dur], [dist, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)`,
});

export const useSpring = (start: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - start, fps, config: { damping } });
};

export const typed = (text: string, frame: number, start: number, cps = 1.4) =>
  text.slice(0, Math.max(0, Math.floor((frame - start) * cps)));

export const countUp = (frame: number, start: number, end: number, to: number) =>
  Math.round(interpolate(frame, [start, end], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));

export const peso = (n: number) => '₱' + n.toLocaleString('en-US');

// ---------- primitives ----------
export function Badge({ children, color, style }: { children: ReactNode; color: string; style?: CSSProperties }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 12px',
        borderRadius: 999,
        fontSize: 15,
        fontWeight: 600,
        color,
        background: `${color}22`,
        border: `1px solid ${color}44`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function Button({ children, accent, ghost, style }: { children: ReactNode; accent: string; ghost?: boolean; style?: CSSProperties }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '11px 20px',
        borderRadius: 10,
        fontSize: 17,
        fontWeight: 600,
        color: ghost ? C.text : '#05070d',
        background: ghost ? 'transparent' : accent,
        border: ghost ? `1px solid ${C.border}` : 'none',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, ...style }}>{children}</div>
  );
}

export function Stat({ label, value, color, style }: { label: string; value: ReactNode; color?: string; style?: CSSProperties }) {
  return (
    <Card style={{ flex: 1, ...style }}>
      <div style={{ fontSize: 15, color: C.muted }}>{label}</div>
      <div style={{ fontSize: 34, fontWeight: 700, marginTop: 6, color: color ?? C.text }}>{value}</div>
    </Card>
  );
}

export function ProgressBar({ value, color, height = 8 }: { value: number; color: string; height?: number }) {
  return (
    <div style={{ height, borderRadius: height, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
      <div style={{ width: `${Math.min(100, Math.max(0, value))}%`, height: '100%', background: color, borderRadius: height }} />
    </div>
  );
}

export function Input({ value, placeholder, caret, style }: { value: string; placeholder?: string; caret?: boolean; style?: CSSProperties }) {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        padding: '12px 16px',
        borderRadius: 10,
        border: `1px solid ${C.border}`,
        background: C.panel2,
        fontSize: 18,
        color: value ? C.text : C.dim,
        fontFamily: mono,
        ...style,
      }}
    >
      {value || placeholder}
      {caret && <span style={{ opacity: Math.floor(frame / 15) % 2 ? 0 : 1, color: C.text }}>▍</span>}
    </div>
  );
}

// Simple data table; rows reveal one by one from `start`.
export function Table({
  columns,
  rows,
  start = 0,
  stagger = 5,
  widths,
  highlight,
}: {
  columns: string[];
  rows: ReactNode[][];
  start?: number;
  stagger?: number;
  widths?: (number | string)[];
  highlight?: (i: number) => string | undefined;
}) {
  const frame = useCurrentFrame();
  const grid = (widths ?? columns.map(() => '1fr')).map((w) => (typeof w === 'number' ? `${w}px` : w)).join(' ');
  return (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: 14, overflow: 'hidden', background: C.panel }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: grid,
          padding: '14px 20px',
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: 1,
          textTransform: 'uppercase',
          color: C.dim,
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        {columns.map((c) => (
          <div key={c}>{c}</div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          style={{
            display: 'grid',
            gridTemplateColumns: grid,
            alignItems: 'center',
            padding: '14px 20px',
            fontSize: 18,
            color: C.text,
            borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : 'none',
            background: highlight?.(i),
            ...slideUp(frame, start + i * stagger, 12, 10),
          }}
        >
          {r.map((cell, j) => (
            <div key={j} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingRight: 12 }}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// App shell inside the browser frame: sidebar + header + content.
export function Shell({
  accent,
  appName,
  nav,
  active,
  title,
  actions,
  children,
}: {
  accent: string;
  appName: string;
  nav: string[];
  active: number;
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: sans }}>
      <div style={{ width: 230, background: '#080c16', borderRight: `1px solid ${C.border}`, padding: '22px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 26px', fontWeight: 700, fontSize: 19, color: C.text }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${accent}, ${accent}66)` }} />
          {appName}
        </div>
        {nav.map((n, i) => (
          <div
            key={n}
            style={{
              padding: '11px 12px',
              borderRadius: 9,
              fontSize: 16,
              marginBottom: 4,
              color: i === active ? C.text : C.muted,
              background: i === active ? `${accent}1f` : 'transparent',
              borderLeft: `3px solid ${i === active ? accent : 'transparent'}`,
            }}
          >
            {n}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div
          style={{
            height: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 700, color: C.text }}>{title}</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {actions}
            <div style={{ width: 36, height: 36, borderRadius: 999, background: `linear-gradient(135deg, #818cf8, ${accent})` }} />
          </div>
        </div>
        <div style={{ flex: 1, padding: 26, position: 'relative', overflow: 'hidden' }}>{children}</div>
      </div>
    </div>
  );
}

// ---------- cursor ----------
export type CursorPoint = { f: number; x: number; y: number; click?: boolean };

export function Cursor({ path }: { path: CursorPoint[] }) {
  const frame = useCurrentFrame();
  const fs = path.map((p) => p.f);
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const x = path.length > 1 ? interpolate(frame, fs, path.map((p) => p.x), ease) : path[0].x;
  const y = path.length > 1 ? interpolate(frame, fs, path.map((p) => p.y), ease) : path[0].y;
  const lastClick = path.filter((p) => p.click && p.f <= frame).pop();
  const since = lastClick ? frame - lastClick.f : 99;
  const pressed = since < 5 ? 0.85 : 1;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${x}px, ${y}px)`, zIndex: 50, pointerEvents: 'none' }}>
      {since < 18 && (
        <div
          style={{
            position: 'absolute',
            left: -22,
            top: -22,
            width: 44,
            height: 44,
            borderRadius: 999,
            border: '3px solid rgba(255,255,255,0.9)',
            opacity: 1 - since / 18,
            transform: `scale(${0.4 + since / 12})`,
          }}
        />
      )}
      <svg width="30" height="30" viewBox="0 0 24 24" style={{ transform: `scale(${pressed})`, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.5))' }}>
        <path d="M4 2l16 9.5-7 1.6-3.6 6.9z" fill="#fff" stroke="#05070d" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Toast({ show, children, color = C.green }: { show: number; children: ReactNode; color?: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        right: 26,
        bottom: 26,
        padding: '14px 20px',
        borderRadius: 12,
        background: '#0b1324',
        border: `1px solid ${color}66`,
        color: C.text,
        fontSize: 17,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        boxShadow: '0 20px 40px rgba(0,0,0,.4)',
        opacity: show,
        transform: `translateY(${(1 - show) * 20}px)`,
        zIndex: 40,
      }}
    >
      <span style={{ color }}>●</span>
      {children}
    </div>
  );
}

export function Modal({ show, width = 560, children }: { show: number; width?: number; children: ReactNode }) {
  if (show <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `rgba(2,4,10,${0.65 * show})`,
        display: 'grid',
        placeItems: 'center',
        zIndex: 30,
      }}
    >
      <div
        style={{
          width,
          background: C.panel,
          border: `1px solid ${C.border}`,
          borderRadius: 18,
          padding: 30,
          boxShadow: '0 30px 60px rgba(0,0,0,.5)',
          opacity: show,
          transform: `scale(${0.94 + 0.06 * show})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
