import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, countUp, Cursor, fade, mono, peso, Shell, slideUp, Stat, Table, Toast } from '../kit';

const nav = ['Dashboard', 'Customers', 'Contracts', 'Approvals', 'Billing', 'Reports', 'Admin'];

function Contracts({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const st = (s: string) => <Badge color={{ Active: C.green, Pending: C.amber, Expiring: C.red, Draft: C.muted }[s] ?? C.muted}>{s}</Badge>;
  return (
    <Shell accent={accent} appName="FIT Monitor" nav={nav} active={2} title="Contracts" actions={<Button accent={accent}>+ New contract</Button>}>
      <div style={{ ...slideUp(frame, 4), display: 'flex', gap: 10, marginBottom: 16 }}>
        {['All 248', 'Active 196', 'Pending 21', 'Expiring 9'].map((t, i) => (
          <Badge key={t} color={i === 0 ? accent : C.muted}>
            {t}
          </Badge>
        ))}
      </div>
      <Table
        columns={['Contract #', 'Customer', 'Term', 'Value', 'Status']}
        widths={[160, '1fr', 200, 160, 130]}
        start={14}
        rows={[
          ['NFU-2026-014', 'Northfield University', 'AY 2026–2027', peso(1250000), st('Active')],
          ['LKC-2026-008', 'Lakeside College', 'AY 2026–2027', peso(840000), st('Pending')],
          ['RVI-2025-031', 'Riverside Institute', 'AY 2025–2026', peso(615000), st('Expiring')],
          ['HSC-2026-002', 'Hillcrest State College', 'AY 2026–2027', peso(1980000), st('Active')],
          ['BTU-2026-019', 'Bayview Tech University', 'AY 2026–2027', peso(455000), st('Draft')],
          ['SMC-2026-011', 'Summit College', 'AY 2026–2027', peso(720000), st('Active')],
        ]}
      />
    </Shell>
  );
}

function Approvals({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const steps = ['Submitted', 'Sales Head', 'Finance', 'Approved'];
  const at = [0, 40, 85, 125];
  return (
    <>
      <Shell accent={accent} appName="FIT Monitor" nav={nav} active={3} title="Approval · LKC-2026-008">
        <Card style={{ padding: 30 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {steps.map((s, i) => {
              const done = frame >= at[i];
              const lineP = i < steps.length - 1 ? interpolate(frame, [at[i], at[i + 1]], [0, 1], clamp) : 0;
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 0 }}>
                  <div style={{ textAlign: 'center', width: 130 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        margin: '0 auto',
                        borderRadius: 99,
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: 22,
                        fontWeight: 700,
                        background: done ? (i === 3 ? C.green : accent) : C.panel2,
                        color: done ? '#05070d' : C.muted,
                        border: `2px solid ${done ? 'transparent' : C.border}`,
                      }}
                    >
                      {done ? '✓' : i + 1}
                    </div>
                    <div style={{ fontSize: 16, color: done ? C.text : C.muted, marginTop: 10, fontWeight: 600 }}>{s}</div>
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{ flex: 1, height: 4, borderRadius: 4, background: `linear-gradient(90deg, ${accent} ${lineP * 100}%, rgba(255,255,255,.1) 0)`, marginBottom: 30 }} />
                  )}
                </div>
              );
            })}
          </div>
        </Card>
        <div style={{ display: 'flex', gap: 18, marginTop: 20 }}>
          <Card style={{ flex: 1 }}>
            <div style={{ fontSize: 15, color: C.muted, marginBottom: 12 }}>Field-level changes</div>
            {[
              ['contract_value', '₱800,000', '₱840,000'],
              ['seats', '300', '320'],
              ['start_date', '2026-06-01', '2026-07-01'],
            ].map(([f, a, b], i) => (
              <div key={f} style={{ ...slideUp(frame, 20 + i * 8), fontFamily: mono, fontSize: 16, padding: '7px 0', color: C.text }}>
                {f}: <span style={{ color: C.red, textDecoration: 'line-through' }}>{a}</span> → <span style={{ color: C.green }}>{b}</span>
              </div>
            ))}
          </Card>
          <Card style={{ flex: 1 }}>
            <div style={{ fontSize: 15, color: C.muted, marginBottom: 12 }}>Remarks</div>
            {[
              ['Sales Head', 'Seat count confirmed with the dean.', 40],
              ['Finance', 'Billing schedule OK. Approved.', 85],
            ].map(([who, txt, f]) => (
              <div key={String(who)} style={{ ...slideUp(frame, Number(f) + 4), fontSize: 16, color: C.text, padding: '7px 0' }}>
                <b style={{ color: accent }}>{who}:</b> {txt}
              </div>
            ))}
          </Card>
        </div>
        <Toast show={fade(frame, 130, 8)}>Contract approved · customer notified</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 700, y: 600 }, { f: 120, x: 1010, y: 160, click: true }, { f: 180, x: 980, y: 220 }]} />
    </>
  );
}

function Billing({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const billed = [62, 70, 58, 81, 76, 92];
  const collected = [55, 66, 52, 70, 71, 84];
  const g = interpolate(frame, [26, 80], [0, 1], clamp);
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
  return (
    <Shell accent={accent} appName="FIT Monitor" nav={nav} active={4} title="Billing & collections">
      <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
        <Stat label="Billed (YTD)" value={peso(countUp(frame, 6, 50, 18420000))} />
        <Stat label="Collected" value={peso(countUp(frame, 10, 54, 16205000))} color={C.green} />
        <Stat label="Collection rate" value={`${countUp(frame, 14, 58, 88)}%`} color={accent} />
      </div>
      <Card style={{ height: 360, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 18, fontSize: 15, color: C.muted, marginBottom: 14 }}>
          <span>
            <span style={{ color: accent }}>■</span> Billed
          </span>
          <span>
            <span style={{ color: C.green }}>■</span> Collected
          </span>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 34, padding: '0 10px' }}>
          {months.map((m, i) => (
            <div key={m} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: '100%' }}>
                <div style={{ flex: 1, height: `${billed[i] * g}%`, background: accent, borderRadius: '6px 6px 0 0' }} />
                <div style={{ flex: 1, height: `${collected[i] * g}%`, background: C.green, borderRadius: '6px 6px 0 0' }} />
              </div>
              <div style={{ textAlign: 'center', fontSize: 14, color: C.muted, marginTop: 8 }}>{m}</div>
            </div>
          ))}
        </div>
      </Card>
    </Shell>
  );
}

function Mfa({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const ring = interpolate(frame, [0, 180], [1, 0.1], clamp);
  const typedN = Math.floor(interpolate(frame, [60, 105], [0, 6], clamp));
  const code = '731 052';
  const ok = frame >= 115;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60 }}>
      <Card style={{ ...slideUp(frame, 4), width: 470, padding: 36 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: C.text }}>Two-step verification</div>
        <div style={{ fontSize: 17, color: C.muted, marginTop: 10 }}>Enter the code from your authenticator app.</div>
        <div
          style={{
            marginTop: 26,
            padding: '16px 20px',
            borderRadius: 12,
            background: C.panel2,
            border: `2px solid ${ok ? C.green : accent}`,
            fontFamily: mono,
            fontSize: 36,
            letterSpacing: 10,
            color: C.text,
            textAlign: 'center',
          }}
        >
          {code.replace(' ', '').slice(0, typedN).padEnd(6, '·')}
        </div>
        <Button accent={ok ? C.green : accent} style={{ marginTop: 24, width: '100%', justifyContent: 'center', boxSizing: 'border-box' }}>
          {ok ? '✓ Signed in' : 'Verify'}
        </Button>
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <Badge color={C.blue}>TOTP</Badge>
          <Badge color={C.muted}>or email OTP</Badge>
          <Badge color={C.green}>JWT + refresh</Badge>
        </div>
      </Card>
      <Card style={{ ...slideUp(frame, 16), width: 300, padding: 30, textAlign: 'center', borderRadius: 30 }}>
        <div style={{ fontSize: 16, color: C.muted }}>Authenticator</div>
        <div style={{ fontSize: 17, color: C.text, marginTop: 6, fontWeight: 600 }}>FIT Monitor</div>
        <div style={{ fontFamily: mono, fontSize: 44, fontWeight: 700, color: accent, margin: '18px 0' }}>{code}</div>
        <svg width="70" height="70" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="4" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={accent} strokeWidth="4" strokeDasharray={`${ring * 94.2} 94.2`} transform="rotate(-90 18 18)" strokeLinecap="round" />
        </svg>
      </Card>
      <Toast show={fade(frame, 125, 8)}>Legacy MD5 hash upgraded to bcrypt on login</Toast>
    </div>
  );
}

export const monitoringPortalFeatures: Feature[] = [
  { title: 'Every contract in one place', text: 'Customers, terms and statuses, rebuilt as a fast React 18 SPA.', Mock: Contracts },
  { title: 'Multi-step approvals', text: 'Sales Head → Finance sign-off, with field-level diffs and remarks.', Mock: Approvals },
  { title: 'Billing & collections', text: 'Track what was billed vs. collected across every customer.', Mock: Billing },
  { title: 'MFA and safer passwords', text: 'TOTP or email OTP, and legacy MD5 hashes upgraded to bcrypt automatically.', Mock: Mfa },
];
