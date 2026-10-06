import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, C, Card, clamp, fade, mono, Shell, slideUp, typed } from '../kit';

const nav = ['plan.md', 'tasks/', 'reviews/', 'logs/'];
const team = [
  { role: 'Orchestrator', model: 'Opus 5.5 · high', job: 'plans, briefs, triages, verifies', color: '#818cf8' },
  { role: 'Developer', model: 'DeepSeek v4.1 Flash · max', job: 'writes all the code (OpenCode)', color: '#34d399' },
  { role: 'Reviewer', model: 'GPT 6.1 Sol · medium', job: 'read-only bug hunt (codex exec)', color: '#fbbf24' },
];

// Terminal-style card: each line slides in on its own frame.
function Term({ lines, start = 10, stagger = 10 }: { lines: { t: string; c?: string }[]; start?: number; stagger?: number }) {
  const frame = useCurrentFrame();
  return (
    <Card style={{ fontFamily: mono, fontSize: 19, lineHeight: 1.9, background: '#070b14' }}>
      {lines.map((l, i) => (
        <div key={i} style={{ ...slideUp(frame, start + i * stagger, 8, 8), color: l.c ?? C.text, whiteSpace: 'pre' }}>
          {l.t}
        </div>
      ))}
    </Card>
  );
}

function Team({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName="Orchestrator" nav={nav} active={0} title="Who does what" actions={<Badge color={accent}>--host claude</Badge>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {team.map((m, i) => (
          <Card key={m.role} style={{ ...slideUp(frame, 12 + i * 14), borderTop: `3px solid ${m.color}`, height: 210 }}>
            <Badge color={m.color}>{m.role}</Badge>
            <div style={{ fontSize: 23, fontWeight: 700, color: C.text, marginTop: 22 }}>{m.model}</div>
            <div style={{ fontSize: 17, color: C.muted, marginTop: 12 }}>{m.job}</div>
          </Card>
        ))}
      </div>
      <div style={{ ...slideUp(frame, 70), marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Badge color={C.red}>Orchestrator never edits source</Badge>
        <Badge color={C.blue}>Reviewer is always the other vendor</Badge>
        <Badge color={C.green}>Under Codex: GPT orchestrates, Opus reviews</Badge>
      </div>
    </Shell>
  );
}

function Plan({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const tasks = [
    ['T01', 'Schema + owner-scoped notes repo', 'done'],
    ['T02', 'Login + email OTP / TOTP MFA', 'review'],
    ['T03', 'Notes UI with TanStack Query', 'todo'],
  ];
  const color = { done: C.green, review: C.amber, todo: C.dim } as Record<string, string>;
  return (
    <Shell accent={accent} appName="Orchestrator" nav={nav} active={0} title=".orchestrator/plan.md">
      <div style={{ fontFamily: mono, fontSize: 20, color: C.muted, marginBottom: 18 }}>
        {typed('> build a notes app with MFA and encrypted notes', frame, 4, 1.6)}
      </div>
      <div style={{ display: 'grid', gap: 14 }}>
        {tasks.map(([id, name, s], i) => (
          <Card key={id} style={{ ...slideUp(frame, 60 + i * 12), display: 'flex', alignItems: 'center', gap: 18, padding: '16px 20px' }}>
            <span style={{ fontFamily: mono, color: accent, fontWeight: 600, fontSize: 20 }}>{id}</span>
            <span style={{ color: C.text, fontSize: 20, flex: 1 }}>{name}</span>
            <Badge color={color[s]}>{s}</Badge>
          </Card>
        ))}
      </div>
      <div style={{ ...slideUp(frame, 110), marginTop: 22, color: C.muted, fontSize: 17 }}>
        Each task gets a brief with acceptance criteria, security requirements and the starter templates to use.
      </div>
    </Shell>
  );
}

function Review({ accent }: { accent: string }) {
  return (
    <Shell accent={accent} appName="Orchestrator" nav={nav} active={2} title="delegate-review.sh --task T02">
      <Term
        lines={[
          { t: '$ delegate-dev.sh --task T02', c: C.muted },
          { t: 'DEV REPORT  12 files changed · tests 18/18 passing', c: C.green },
          { t: '$ delegate-review.sh --task T02 --host claude', c: C.muted },
          { t: 'reviewer: gpt-6.1-sol (read-only sandbox)', c: C.dim },
          { t: 'BLOCKER  GET /notes/:id skips the owner check (IDOR)', c: C.red },
          { t: 'MAJOR    OTP compare is not constant-time', c: C.amber },
          { t: 'MINOR    rename noteSvc → noteUseCases', c: C.dim },
          { t: 'VERDICT  CHANGES_REQUIRED', c: C.red },
        ]}
      />
    </Shell>
  );
}

function Fix({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const pass = interpolate(frame, [110, 125], [0, 1], clamp);
  return (
    <Shell accent={accent} appName="Orchestrator" nav={nav} active={1} title="Triage → fix round 1">
      <Term
        stagger={12}
        lines={[
          { t: '✓ accept   BLOCKER IDOR → tasks/T02-fix1.md', c: C.green },
          { t: '✓ accept   MAJOR timing-safe OTP compare', c: C.green },
          { t: '✗ reject   MINOR naming (out of scope, logged in plan.md)', c: C.dim },
          { t: '$ delegate-dev.sh --task T02 --brief T02-fix1.md', c: C.muted },
          { t: '  same session: ses_orch_3f9a_T02', c: C.dim },
        ]}
      />
      <div style={{ display: 'flex', gap: 14, marginTop: 24, opacity: fade(frame, 100) }}>
        <Card style={{ flex: 1, border: `2px solid ${pass > 0.5 ? C.green : C.border}` }}>
          <div style={{ color: C.muted, fontSize: 15 }}>Review round 2</div>
          <div style={{ color: pass > 0.5 ? C.green : C.text, fontWeight: 700, fontSize: 26, marginTop: 6 }}>{pass > 0.5 ? 'APPROVED' : 'reviewing…'}</div>
        </Card>
        <Card style={{ flex: 1 }}>
          <div style={{ color: C.muted, fontSize: 15 }}>Escalate to human after</div>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 26, marginTop: 6 }}>3 failed rounds</div>
        </Card>
      </div>
    </Shell>
  );
}

export const fullstackOrchestratorFeatures: Feature[] = [
  { title: 'A team of models, not one', text: 'One model plans, a cheaper one writes the code, and a rival vendor reviews it read-only.', Mock: Team },
  { title: 'Plan first, in small tasks', text: 'The orchestrator writes plan.md and a brief per task with acceptance and security criteria.', Mock: Plan },
  { title: 'Cross-vendor review', text: 'The reviewer diffs each task against its baseline and hunts bugs. If it edits a file, the run fails.', Mock: Review },
  { title: 'Triage, fix, verify', text: 'Valid findings become fix briefs in the same dev session. Three failed rounds go back to a human.', Mock: Fix },
];
