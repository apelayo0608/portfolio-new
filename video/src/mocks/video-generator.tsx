import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, Cursor, fade, mono, ProgressBar, Shell, slideUp, Toast, typed } from '../kit';

const nav = ['Tutorials', 'New tutorial', 'Voices', 'Team & access', 'Settings'];

// A miniature "recorded app" shown inside the tutorial player.
function RecordedScreen({ highlight, caption }: { highlight?: number; caption?: string }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#f1f5f9', borderRadius: 10, overflow: 'hidden', fontFamily: 'inherit' }}>
      <div style={{ height: 40, background: '#1e293b', display: 'flex', alignItems: 'center', padding: '0 16px', color: '#fff', fontSize: 15, fontWeight: 600 }}>
        Acme Projects
      </div>
      <div style={{ padding: 22, color: '#0f172a' }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Your projects</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          {['Website redesign', 'Q4 campaign'].map((p) => (
            <div key={p} style={{ flex: 1, background: '#fff', borderRadius: 8, padding: 14, fontSize: 15, border: '1px solid #e2e8f0' }}>
              {p}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', right: 26, top: 64, padding: '9px 16px', borderRadius: 8, background: '#4f46e5', color: '#fff', fontSize: 15, fontWeight: 600 }}>
          + Create project
        </div>
        {highlight !== undefined && highlight > 0 && (
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: 56,
              width: 156,
              height: 52,
              border: '4px solid #facc15',
              borderRadius: 10,
              boxShadow: '0 0 0 4px rgba(250,204,21,.25)',
              opacity: highlight,
              transform: `scale(${1.25 - 0.25 * highlight})`,
            }}
          />
        )}
      </div>
      {caption && (
        <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: 'rgba(0,0,0,.78)', color: '#fff', padding: '6px 14px', borderRadius: 6, fontSize: 17 }}>{caption}</span>
        </div>
      )}
    </div>
  );
}

function Upload({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const up = interpolate(frame, [20, 70], [0, 100], clamp);
  const analyze = interpolate(frame, [75, 160], [0, 100], clamp);
  return (
    <Shell accent={accent} appName="ScreenCraft" nav={nav} active={1} title="New tutorial">
      <Card style={{ ...slideUp(frame, 4), display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 64, height: 64, borderRadius: 14, background: `${accent}22`, display: 'grid', placeItems: 'center', fontSize: 30 }}>🎬</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>new-project-walkthrough.mp4</div>
          <div style={{ fontSize: 15, color: C.muted, margin: '6px 0 10px' }}>1920×1080 · 00:42 · no transcript (AI drafts the script)</div>
          <ProgressBar value={up} color={accent} />
        </div>
        <Badge color={up >= 100 ? C.green : accent}>{up >= 100 ? 'Uploaded' : `${Math.round(up)}%`}</Badge>
      </Card>
      <div style={{ ...slideUp(frame, 75), marginTop: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: C.muted, fontSize: 17, marginBottom: 12 }}>
          <span>Sampling frames on screen changes · vision model: llava (Ollama)</span>
          <span style={{ fontFamily: mono, color: C.text }}>{Math.round(analyze)}%</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={{ ...slideUp(frame, 80 + i * 9), height: 120, borderRadius: 10, overflow: 'hidden', border: `1px solid ${C.border}`, position: 'relative' }}>
              <div style={{ transform: 'scale(.3)', transformOrigin: 'top left', width: '333%', height: '333%' }}>
                <RecordedScreen highlight={i % 3 === 1 ? 1 : 0} />
              </div>
              <span style={{ position: 'absolute', left: 6, bottom: 6, fontFamily: mono, fontSize: 12, color: '#fff', background: '#000a', padding: '2px 6px', borderRadius: 4 }}>
                00:{String(i * 5).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Script({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const steps = [
    ['00:00', 'Welcome! Let\'s create your first project in Acme.'],
    ['00:06', 'Click Create project in the top-right corner.'],
    ['00:13', 'Give the project a name and pick a template.'],
    ['00:24', 'Invite your teammates by email, then press Save.'],
    ['00:35', 'That\'s it! Your project is ready to use.'],
  ];
  return (
    <Shell accent={accent} appName="ScreenCraft" nav={nav} active={0} title="Draft script" actions={<Badge color={accent}>✨ Generated by vision AI</Badge>}>
      <div style={{ display: 'grid', gap: 12 }}>
        {steps.map(([t, s], i) => {
          const start = 10 + i * 26;
          return (
            <Card key={t} style={{ ...slideUp(frame, start), display: 'flex', gap: 18, alignItems: 'center', padding: 16 }}>
              <span style={{ fontFamily: mono, color: accent, fontSize: 18, width: 70 }}>{t}</span>
              <span style={{ fontSize: 19, color: C.text, flex: 1 }}>{typed(s, frame, start + 4, 2.4)}</span>
              <Badge color={C.muted}>✎ edit</Badge>
            </Card>
          );
        })}
      </div>
      <div style={{ ...slideUp(frame, 150), display: 'flex', gap: 12, marginTop: 18 }}>
        <Badge color={C.blue}>Voice: en-US-AvaNeural</Badge>
        <Badge color={C.blue}>Pace: 1.0×</Badge>
        <Badge color={C.green}>Timings validated</Badge>
      </div>
    </Shell>
  );
}

function Highlights({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const play = interpolate(frame, [20, 170], [0.08, 0.62], clamp);
  const hl = interpolate(frame, [60, 72], [0, 1], clamp);
  const blocks = [
    [0, 0.13, 'Welcome!'],
    [0.15, 0.3, 'Click Create project'],
    [0.32, 0.56, 'Name + template'],
    [0.58, 0.83, 'Invite teammates'],
    [0.85, 1, 'Done'],
  ] as const;
  return (
    <Shell accent={accent} appName="ScreenCraft" nav={nav} active={0} title="Timeline editor" actions={<Button accent={accent}>▶ Play</Button>}>
      <div style={{ height: 400, borderRadius: 12, overflow: 'hidden', border: `1px solid ${C.border}` }}>
        <RecordedScreen highlight={hl} caption={frame > 60 ? 'Click Create project in the top-right corner.' : undefined} />
      </div>
      <div style={{ marginTop: 18, position: 'relative' }}>
        {[
          ['Narration', accent],
          ['Highlights', '#facc15'],
        ].map(([label, color], row) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <span style={{ width: 100, fontSize: 14, color: C.muted }}>{label}</span>
            <div style={{ position: 'relative', flex: 1, height: 38, background: C.panel2, borderRadius: 8 }}>
              {(row === 0 ? blocks : [[0.16, 0.27, '▭ 0.92']]).map(([a, b, t]) => (
                <div
                  key={String(t)}
                  style={{
                    position: 'absolute',
                    left: `${Number(a) * 100}%`,
                    width: `${(Number(b) - Number(a)) * 100}%`,
                    top: 4,
                    bottom: 4,
                    borderRadius: 6,
                    background: `${color}33`,
                    border: `1px solid ${color}`,
                    fontSize: 13,
                    color: C.text,
                    padding: '0 8px',
                    display: 'flex',
                    alignItems: 'center',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div style={{ position: 'absolute', top: -6, bottom: 0, left: `calc(112px + (100% - 112px) * ${play})`, width: 2, background: '#fff' }} />
      </div>
    </Shell>
  );
}

function Export({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [30, 130], [0, 100], clamp);
  const stage = p < 30 ? 'Synthesizing narration (Edge TTS)…' : p < 65 ? 'Time-aligning speech with FFmpeg atempo…' : p < 100 ? 'Burning captions + highlights…' : 'Export complete';
  return (
    <>
      <Shell accent={accent} appName="ScreenCraft" nav={nav} active={0} title="Export tutorial" actions={<Button accent={accent}>⬇ Export MP4</Button>}>
        <div style={{ display: 'flex', gap: 22 }}>
          <div style={{ flex: 1.4, height: 360, borderRadius: 12, overflow: 'hidden', border: `1px solid ${C.border}` }}>
            <RecordedScreen highlight={p >= 100 ? 1 : 0} caption={p >= 100 ? 'Click Create project in the top-right corner.' : undefined} />
          </div>
          <Card style={{ flex: 1 }}>
            <div style={{ fontSize: 15, color: C.muted }}>Output</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.text, margin: '6px 0 18px' }}>tutorial-final.mp4</div>
            {['Narration', 'Burned-in captions', 'Yellow highlights', 'SRT download'].map((t, i) => (
              <div key={t} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, color: C.text, padding: '8px 0' }}>
                {t} <span style={{ color: p > 25 * (i + 1) - 1 ? C.green : C.dim }}>{p > 25 * (i + 1) - 1 ? '✓' : '…'}</span>
              </div>
            ))}
          </Card>
        </div>
        <Card style={{ ...slideUp(frame, 28), marginTop: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, color: C.muted, marginBottom: 12 }}>
            <span>{stage}</span>
            <span style={{ fontFamily: mono, color: C.text }}>{Math.round(p)}%</span>
          </div>
          <ProgressBar value={p} color={accent} height={12} />
        </Card>
        <Toast show={fade(frame, 135, 8)}>Tutorial exported · 00:42 · 1080p</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 700, y: 500 }, { f: 22, x: 1040, y: 36, click: true }, { f: 180, x: 980, y: 120 }]} />
    </>
  );
}

export const videoGeneratorFeatures: Feature[] = [
  { title: 'Drop in a screen recording', text: 'Upload an MP4. The worker samples frames whenever the screen changes.', Mock: Upload },
  { title: 'AI writes the script', text: 'A vision model drafts timed narration steps that you can review and edit.', Mock: Script },
  { title: 'Clicks highlighted automatically', text: 'Yellow boxes are placed where each control is clicked, after a second verification pass.', Mock: Highlights },
  { title: 'Export a narrated tutorial', text: 'Edge TTS voice-over, FFmpeg time alignment and burned-in captions in one MP4.', Mock: Export },
];
