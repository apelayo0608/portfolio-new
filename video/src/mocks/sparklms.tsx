import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, countUp, Cursor, fade, mono, ProgressBar, Shell, slideUp, Table, Toast } from '../kit';

const nav = ['My courses', 'Catalog', 'Sections', 'Reports', 'Clients', 'Settings'];
const courses = [
  { name: 'Web Development Fundamentals', mods: 12, pct: 82, color: '#f97316' },
  { name: 'Data Analytics with Python', mods: 10, pct: 64, color: '#60a5fa' },
  { name: 'Cloud Computing Essentials', mods: 8, pct: 45, color: '#34d399' },
  { name: 'Cybersecurity Basics', mods: 9, pct: 30, color: '#f472b6' },
  { name: 'UI/UX Design Thinking', mods: 7, pct: 91, color: '#a78bfa' },
  { name: 'Project Management 101', mods: 6, pct: 12, color: '#fbbf24' },
];

function Catalog({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <>
      <Shell accent={accent} appName="SparkLMS" nav={nav} active={0} title="My courses">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {courses.map((c, i) => (
            <Card key={c.name} style={{ ...slideUp(frame, 10 + i * 6), padding: 0, overflow: 'hidden' }}>
              <div style={{ height: 96, background: `linear-gradient(135deg, ${c.color}, ${c.color}33)` }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontSize: 19, fontWeight: 700, color: C.text, height: 48, lineHeight: 1.25 }}>{c.name}</div>
                <div style={{ fontSize: 14, color: C.muted, margin: '8px 0 10px' }}>
                  {c.mods} modules · {Math.round(c.pct * interpolate(frame, [30, 80], [0, 1], clamp))}% complete
                </div>
                <ProgressBar value={c.pct * interpolate(frame, [30, 80], [0, 1], clamp)} color={c.color} />
              </div>
            </Card>
          ))}
        </div>
      </Shell>
      <Cursor path={[{ f: 0, x: 900, y: 650 }, { f: 90, x: 420, y: 230 }, { f: 120, x: 420, y: 230, click: true }, { f: 180, x: 430, y: 240 }]} />
    </>
  );
}

function Lesson({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const modules = ['Intro to the web', 'HTML structure', 'CSS layout', 'JavaScript basics', 'DOM & events', 'Fetching data'];
  const done = frame >= 120 ? 4 : 3;
  const play = interpolate(frame, [10, 115], [35, 100], clamp);
  return (
    <>
      <Shell accent={accent} appName="SparkLMS" nav={nav} active={0} title="Web Development Fundamentals">
        <div style={{ display: 'flex', gap: 20 }}>
          <div style={{ flex: 1.6 }}>
            <div style={{ height: 380, borderRadius: 14, background: `linear-gradient(135deg, #1e1b4b, ${accent}55)`, position: 'relative', display: 'grid', placeItems: 'center' }}>
              <div style={{ fontFamily: mono, fontSize: 26, color: '#fff', textAlign: 'left', lineHeight: 1.6 }}>
                <span style={{ color: '#f472b6' }}>document</span>.<span style={{ color: '#60a5fa' }}>querySelector</span>(<span style={{ color: '#34d399' }}>'#app'</span>)
                <br />
                &nbsp;&nbsp;.<span style={{ color: '#60a5fa' }}>addEventListener</span>(<span style={{ color: '#34d399' }}>'click'</span>, onClick)
              </div>
              <div style={{ position: 'absolute', left: 18, right: 18, bottom: 16 }}>
                <ProgressBar value={play} color={accent} height={6} />
              </div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.text, marginTop: 18 }}>Module 4 · JavaScript basics</div>
            <div style={{ fontSize: 16, color: C.muted, marginTop: 6 }}>Lesson video · 12 min · quiz unlocks when you finish</div>
          </div>
          <Card style={{ flex: 1, padding: 14 }}>
            {modules.map((m, i) => (
              <div
                key={m}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 10px',
                  borderRadius: 10,
                  fontSize: 17,
                  color: i === 3 ? C.text : C.muted,
                  background: i === 3 ? `${accent}1c` : 'transparent',
                }}
              >
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 99,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 14,
                    background: i < done ? C.green : 'rgba(255,255,255,.08)',
                    color: i < done ? '#05070d' : C.muted,
                    transform: i === 3 && frame >= 120 ? `scale(${1 + 0.3 * Math.max(0, 1 - (frame - 120) / 10)})` : undefined,
                  }}
                >
                  {i < done ? '✓' : i + 1}
                </span>
                {m}
              </div>
            ))}
            <div style={{ marginTop: 12 }}>
              <Button accent={accent} style={{ width: '100%', justifyContent: 'center' }}>
                Mark complete
              </Button>
            </div>
          </Card>
        </div>
        <Toast show={fade(frame, 125, 8)}>Module complete · progress saved</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 600, y: 400 }, { f: 100, x: 985, y: 555 }, { f: 115, x: 985, y: 555, click: true }, { f: 180, x: 960, y: 580 }]} />
    </>
  );
}

function Progress({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const weeks = [32, 45, 51, 60, 58, 72, 80, 86];
  const g = interpolate(frame, [20, 70], [0, 1], clamp);
  return (
    <Shell accent={accent} appName="SparkLMS" nav={nav} active={3} title="Learner progress">
      <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
        <Card style={{ flex: 1 }}>
          <div style={{ fontSize: 15, color: C.muted }}>Active learners</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.text }}>{countUp(frame, 6, 50, 2486).toLocaleString()}</div>
        </Card>
        <Card style={{ flex: 1 }}>
          <div style={{ fontSize: 15, color: C.muted }}>Avg. completion</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: accent }}>{countUp(frame, 6, 50, 74)}%</div>
        </Card>
        <Card style={{ flex: 2.2, display: 'flex', alignItems: 'flex-end', gap: 10, height: 104, padding: '14px 20px' }}>
          {weeks.map((w, i) => (
            <div key={i} style={{ flex: 1, height: `${w * g}%`, borderRadius: 5, background: i === weeks.length - 1 ? accent : `${accent}55` }} />
          ))}
        </Card>
      </div>
      <Table
        columns={['Section', 'School', 'Learners', 'Completion']}
        widths={[200, '1fr', 120, 260]}
        start={40}
        rows={[
          ['BSIT 2-A', 'Northfield University', 42, <ProgressBar value={88 * g} color={C.green} />],
          ['BSCS 3-B', 'Lakeside College', 38, <ProgressBar value={71 * g} color={accent} />],
          ['BSIS 1-C', 'Riverside Institute', 45, <ProgressBar value={64 * g} color={accent} />],
          ['BSIT 4-A', 'Hillcrest State College', 31, <ProgressBar value={49 * g} color={C.amber} />],
          ['BSCS 1-A', 'Northfield University', 50, <ProgressBar value={22 * g} color={C.red} />],
        ]}
      />
    </Shell>
  );
}

function Otp({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const code = '482917';
  const filled = Math.floor(interpolate(frame, [50, 100], [0, 6], clamp));
  const ok = frame >= 112;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: `radial-gradient(circle at 50% 0%, ${accent}22, transparent 60%)` }}>
      <Card style={{ width: 520, padding: 40, textAlign: 'center', ...slideUp(frame, 4) }}>
        <div style={{ width: 60, height: 60, margin: '0 auto', borderRadius: 16, background: `linear-gradient(135deg, ${accent}, ${accent}66)` }} />
        <div style={{ fontSize: 28, fontWeight: 800, color: C.text, marginTop: 20 }}>Check your email</div>
        <div style={{ fontSize: 17, color: C.muted, marginTop: 10 }}>
          We sent a 6-digit code to <b style={{ color: C.text }}>j.delacruz@student.edu</b>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 30 }}>
          {code.split('').map((d, i) => (
            <div
              key={i}
              style={{
                width: 58,
                height: 70,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                fontFamily: mono,
                fontSize: 32,
                fontWeight: 700,
                color: C.text,
                background: C.panel2,
                border: `2px solid ${ok ? C.green : i === filled ? accent : C.border}`,
              }}
            >
              {i < filled ? d : ''}
            </div>
          ))}
        </div>
        <Button accent={ok ? C.green : accent} style={{ marginTop: 30, width: '100%', justifyContent: 'center', boxSizing: 'border-box' }}>
          {ok ? '✓ Verified, signing in…' : 'Verify'}
        </Button>
        <div style={{ ...slideUp(frame, 20), display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20 }}>
          <Badge color={C.blue}>One-time code</Badge>
          <Badge color={C.green}>Expires in 5 min</Badge>
        </div>
      </Card>
      <Toast show={fade(frame, 125, 8)}>Daily backup to Google Drive completed</Toast>
    </div>
  );
}

export const sparkLmsFeatures: Feature[] = [
  { title: 'Courses for every client', text: 'Partner schools get their own catalog, sections and enrollments.', Mock: Catalog },
  { title: 'Learn module by module', text: 'Lesson videos, ordered modules and progress that is saved automatically.', Mock: Lesson },
  { title: 'Track every section', text: 'Completion analytics across schools and sections, plus low-population alerts.', Mock: Progress },
  { title: 'Secure OTP sign-in', text: 'Email one-time codes and activation flows, with automated off-site backups.', Mock: Otp },
];
