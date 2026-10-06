import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, Cursor, fade, Input, Modal, Shell, slideUp, Toast, typed } from '../kit';

const nav = ['Territories', 'School universe', 'Opportunities', 'Calendar', 'Users', 'Reports'];

function Territory({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const expanded = frame >= 40;
  const provinces = ['Metro North', 'Metro South', 'Coastal Province', 'Highland Province'];
  const checkedAt = [70, 90, 110];
  const checked = checkedAt.filter((f) => frame >= f).length;
  const schools = [86, 64, 41];
  const total = schools.slice(0, checked).reduce((s, n) => s + n, 0);
  return (
    <>
      <Shell accent={accent} appName="Universe AI" nav={nav} active={0} title="Territory assignment" actions={<Button accent={accent}>Save version</Button>}>
        <div style={{ display: 'flex', gap: 20 }}>
          <Card style={{ flex: 1.3, padding: 14 }}>
            {['Region I · North', 'Region II · Capital', 'Region III · South'].map((r, i) => (
              <div key={r}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 10px', fontSize: 18, color: C.text, fontWeight: 600 }}>
                  <span style={{ color: C.muted }}>{i === 1 && expanded ? '▾' : '▸'}</span>
                  <Check on={i === 1 && checked === 3} partial={i === 1 && checked > 0 && checked < 3} accent={accent} />
                  {r}
                </div>
                {i === 1 && expanded &&
                  provinces.slice(0, 3).map((p, j) => (
                    <div key={p} style={{ ...slideUp(frame, 40 + j * 4, 10, 8), display: 'flex', alignItems: 'center', gap: 12, padding: '10px 10px 10px 50px', fontSize: 17, color: C.muted }}>
                      <Check on={j < checked} accent={accent} />
                      {p}
                      <span style={{ marginLeft: 'auto' }}>{schools[j]} schools</span>
                    </div>
                  ))}
              </div>
            ))}
          </Card>
          <Card style={{ flex: 1 }}>
            <div style={{ fontSize: 15, color: C.muted }}>Assigning to</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: '6px 0 24px' }}>Account Manager · M. Reyes</div>
            <div style={{ fontSize: 15, color: C.muted }}>Selected schools</div>
            <div style={{ fontSize: 56, fontWeight: 800, color: accent }}>{total}</div>
            <div style={{ fontSize: 15, color: C.muted, marginTop: 12 }}>Provinces</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: C.text }}>{checked} / 3</div>
          </Card>
        </div>
      </Shell>
      <Cursor
        path={[
          { f: 0, x: 600, y: 500 },
          { f: 35, x: 300, y: 197, click: true },
          { f: 70, x: 334, y: 250, click: true },
          { f: 90, x: 334, y: 296, click: true },
          { f: 110, x: 334, y: 342, click: true },
          { f: 140, x: 1060, y: 36, click: true },
          { f: 180, x: 1040, y: 60 },
        ]}
      />
    </>
  );
}

function Check({ on, partial, accent }: { on: boolean; partial?: boolean; accent: string }) {
  return (
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: 6,
        display: 'grid',
        placeItems: 'center',
        fontSize: 15,
        fontWeight: 800,
        color: '#05070d',
        background: on || partial ? accent : 'transparent',
        border: `2px solid ${on || partial ? accent : C.dim}`,
      }}
    >
      {on ? '✓' : partial ? '–' : ''}
    </span>
  );
}

function Universe({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const all = [
    { n: 'Northfield University', p: 'P1', pop: 4200, key: true },
    { n: 'Northgate College', p: 'P1', pop: 2650, key: false },
    { n: 'Lakeside College', p: 'P2', pop: 1980, key: false },
    { n: 'North Coast Institute', p: 'P2', pop: 1430, key: false },
    { n: 'Riverside Institute', p: 'P3', pop: 860, key: false },
    { n: 'Hillcrest State College', p: 'P1', pop: 3720, key: true },
  ];
  const q = typed('north', frame, 70, 0.5);
  const list = q.length >= 3 ? all.filter((s) => s.n.toLowerCase().includes(q)) : all;
  const pc = { P1: C.green, P2: C.amber, P3: C.muted } as Record<string, string>;
  return (
    <Shell accent={accent} appName="Universe AI" nav={nav} active={1} title="School universe">
      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <Input value={q} placeholder="Search schools…" caret={frame > 60 && frame < 100} style={{ flex: 1 }} />
        {['Region', 'Priority', 'Type', 'SY 2026–27'].map((f) => (
          <Badge key={f} color={C.muted} style={{ padding: '12px 16px' }}>
            {f} ▾
          </Badge>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {list.map((s, i) => (
          <Card key={s.n} style={{ ...slideUp(frame, 8 + i * 5), height: 150 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <Badge color={pc[s.p]}>{s.p}</Badge>
              {s.key && <Badge color={accent}>★ Key account</Badge>}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.text, marginTop: 16 }}>{s.n}</div>
            <div style={{ fontSize: 15, color: C.muted, marginTop: 8 }}>Population {s.pop.toLocaleString()} · 3 colleges</div>
          </Card>
        ))}
      </div>
    </Shell>
  );
}

function Pipeline({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const cols = ['New lead', 'Contacted', 'Meeting', 'Proposal', 'Won'];
  const cards = [
    { t: 'Lakeside · LMS', c: 0 },
    { t: 'Summit · Certs', c: 1 },
    { t: 'Northfield · Labs', c: 2 },
    { t: 'Hillcrest · LMS', c: 3 },
    { t: 'Bayview · Bootcamp', c: 4 },
  ];
  const moveP = interpolate(frame, [60, 95], [0, 1], { ...clamp });
  const colW = 172;
  return (
    <>
      <Shell accent={accent} appName="Universe AI" nav={nav} active={2} title="Opportunities">
        <div style={{ display: 'flex', gap: 12 }}>
          {cols.map((c, i) => (
            <div key={c} style={{ width: colW, ...slideUp(frame, 4 + i * 4) }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.muted, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>{c}</div>
              <div style={{ background: C.panel, borderRadius: 12, height: 520, border: `1px solid ${C.border}` }} />
            </div>
          ))}
        </div>
        {cards.map((card, i) => {
          const moving = i === 1;
          const col = moving ? card.c + moveP : card.c;
          return (
            <div
              key={card.t}
              style={{
                position: 'absolute',
                left: 26 + 8 + col * (colW + 12),
                top: 26 + 40 + 12 + (moving ? interpolate(moveP, [0, 0.5, 1], [0, -20, 70]) : 0),
                width: colW - 16,
                padding: 12,
                borderRadius: 10,
                background: C.panel2,
                border: `1px solid ${moving && moveP > 0 && moveP < 1 ? accent : C.border}`,
                boxShadow: moving && moveP > 0 && moveP < 1 ? '0 20px 40px rgba(0,0,0,.5)' : 'none',
                fontSize: 15,
                color: C.text,
                fontWeight: 600,
                opacity: fade(frame, 20 + i * 5),
                zIndex: moving ? 5 : 1,
              }}
            >
              {card.t}
              <div style={{ marginTop: 8 }}>
                <Badge color={i === 4 ? C.green : accent} style={{ fontSize: 12, padding: '2px 8px' }}>
                  {['₱320k', '₱180k', '₱540k', '₱410k', '₱260k'][i]}
                </Badge>
              </div>
            </div>
          );
        })}
        <Toast show={fade(frame, 100, 8)}>Summit · Certs moved to Meeting</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 700, y: 600 }, { f: 55, x: 560, y: 210, click: true }, { f: 95, x: 744, y: 280 }, { f: 180, x: 760, y: 320 }]} />
    </>
  );
}

function TaskEngine({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const modal = fade(frame, 10, 10);
  const status = frame >= 60 ? 'Meeting confirmed' : 'Contacted';
  return (
    <>
      <Shell accent={accent} appName="Universe AI" nav={nav} active={2} title="Opportunities">
        <Modal show={modal} width={640}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.text }}>Manage · Summit College</div>
            <Badge color={accent}>College of Computing</Badge>
          </div>
          {[
            ['Primary contact', 'Dr. A. Santos · Dean'],
            ['Lead status', status],
            ['Next action', frame >= 75 ? 'Prepare product demo' : 'Schedule meeting'],
            ['Meeting', frame >= 90 ? 'Oct 14, 2026 · 10:00 AM' : 'n/a'],
          ].map(([k, v], i) => (
            <div key={k} style={{ ...slideUp(frame, 16 + i * 5), display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: `1px solid ${C.border}`, fontSize: 18 }}>
              <span style={{ color: C.muted }}>{k}</span>
              <span style={{ color: (i === 1 && frame >= 60) || (i > 1 && frame >= 75 + (i - 2) * 15) ? accent : C.text, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ ...slideUp(frame, 40), marginTop: 18, fontSize: 15, color: C.muted }}>
            🔒 Product additions lock after a confirmed meeting · contacts encrypted at rest
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 20 }}>
            <Button accent={accent} ghost>
              Undo
            </Button>
            <Button accent={accent}>Save</Button>
          </div>
        </Modal>
        <Toast show={fade(frame, 130, 8)}>Saved · task engine scheduled the next action</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 600, y: 600 }, { f: 55, x: 880, y: 320, click: true }, { f: 105, x: 880, y: 330 }, { f: 120, x: 920, y: 600, click: true }, { f: 180, x: 900, y: 620 }]} />
    </>
  );
}

export const universeAiFeatures: Feature[] = [
  { title: 'Assign territories', text: 'Expand regions, pick provinces and save versioned assignments per account manager.', Mock: Territory },
  { title: 'Search the school universe', text: 'Priority cards, key accounts and seven filters across thousands of schools.', Mock: Universe },
  { title: 'Move deals forward', text: 'Opportunities come from offered vs. active products, tracked across pipeline stages.', Mock: Pipeline },
  { title: 'A task engine for every lead', text: 'Lead status drives the next action and meeting schedule, with encrypted contacts.', Mock: TaskEngine },
];
