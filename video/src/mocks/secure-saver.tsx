import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, Cursor, fade, Input, Modal, mono, Shell, slideUp, Table, Toast, typed } from '../kit';

const nav = ['All items', 'Env files', 'API keys', 'Passwords', 'Certificates', 'Audit log'];
const items = [
  { name: 'Production .env', kind: 'Env file', color: '#22d3ee' },
  { name: 'Stripe API key', kind: 'API key', color: '#a78bfa' },
  { name: 'SSH deploy key', kind: 'Certificate', color: '#f472b6' },
  { name: 'Staging .env', kind: 'Env file', color: '#22d3ee' },
  { name: 'Mail SMTP login', kind: 'Password', color: '#fbbf24' },
  { name: 'TLS wildcard cert', kind: 'Certificate', color: '#f472b6' },
];

const Dots = ({ n = 18 }: { n?: number }) => <span style={{ letterSpacing: 3, color: C.dim }}>{'•'.repeat(n)}</span>;

function Vault({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <>
      <Shell accent={accent} appName="Secure Saver" nav={nav} active={0} title="All items" actions={<Button accent={accent}>+ New item</Button>}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {items.map((it, i) => (
            <Card key={it.name} style={{ ...slideUp(frame, 14 + i * 6), height: 170 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge color={it.color}>{it.kind}</Badge>
                <span style={{ color: C.dim, fontSize: 20 }}>🔒</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.text, marginTop: 20 }}>{it.name}</div>
              <div style={{ fontFamily: mono, marginTop: 14, fontSize: 18 }}>
                <Dots />
              </div>
            </Card>
          ))}
        </div>
        <div style={{ ...slideUp(frame, 60), marginTop: 22, display: 'flex', gap: 14, alignItems: 'center', color: C.muted, fontSize: 17 }}>
          <Badge color={C.green}>AES-256-GCM</Badge> 6 items encrypted · master key never leaves the server
        </div>
      </Shell>
      <Cursor path={[{ f: 0, x: 700, y: 500 }, { f: 70, x: 640, y: 300 }, { f: 110, x: 1040, y: 36, click: true }, { f: 180, x: 1040, y: 36 }]} />
    </>
  );
}

function Encrypt({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const plain = 'DATABASE_URL=postgres://app:s3cr3t@db/prod';
  const cipher = '9f2c7a0be41d…c83e5a7f1b06d24e';
  const flow = interpolate(frame, [95, 130], [0, 1], clamp);
  return (
    <Shell accent={accent} appName="Secure Saver" nav={nav} active={1} title="New env file">
      <div style={{ display: 'grid', gap: 16, maxWidth: 860 }}>
        <Input value={typed('Production .env', frame, 8, 1)} placeholder="Title" />
        <Input value={typed(plain, frame, 26, 1.3)} caret={frame < 95} style={{ height: 120, alignItems: 'flex-start' }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 36, opacity: fade(frame, 88) }}>
        <Card style={{ width: 250, textAlign: 'center' }}>
          <div style={{ color: C.muted, fontSize: 15 }}>Browser</div>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 20, marginTop: 6 }}>plaintext over TLS</div>
        </Card>
        <div style={{ flex: 1, height: 4, borderRadius: 4, background: `linear-gradient(90deg, ${accent} ${flow * 100}%, rgba(255,255,255,.1) 0)` }} />
        <Card style={{ width: 230, textAlign: 'center', border: `2px solid ${accent}` }}>
          <div style={{ fontSize: 30 }}>🔐</div>
          <div style={{ color: accent, fontWeight: 700, fontSize: 19 }}>AES-256-GCM</div>
        </Card>
        <div style={{ flex: 1, height: 4, borderRadius: 4, background: `linear-gradient(90deg, ${accent} ${Math.max(0, flow * 2 - 1) * 100}%, rgba(255,255,255,.1) 0)` }} />
        <Card style={{ width: 250, textAlign: 'center' }}>
          <div style={{ color: C.muted, fontSize: 15 }}>PostgreSQL</div>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 20, marginTop: 6 }}>ciphertext only</div>
        </Card>
      </div>
      <div style={{ ...slideUp(frame, 132), marginTop: 30, fontFamily: mono, fontSize: 19, color: C.green, background: C.panel2, padding: 18, borderRadius: 12 }}>
        INSERT INTO secure_items (ciphertext, iv, tag) VALUES ('{cipher}', …)
      </div>
    </Shell>
  );
}

function Reveal({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const lines = ['DATABASE_URL=postgres://app:s3cr3t@db/prod', 'JWT_SECRET=4c1f9e0a7d2b6385', 'STRIPE_KEY=sk_test_51Hx8F2…', 'SMTP_PASSWORD=mailpass-2026'];
  const revealAt = 60;
  return (
    <>
      <Shell accent={accent} appName="Secure Saver" nav={nav} active={1} title="Production .env" actions={<Button accent={accent} ghost>👁 Reveal</Button>}>
        <Card style={{ fontFamily: mono, fontSize: 21, lineHeight: 2.1 }}>
          {lines.map((l, i) => {
            const [k, v] = [l.split('=')[0], l.slice(l.indexOf('=') + 1)];
            const shown = Math.floor(interpolate(frame, [revealAt + i * 6, revealAt + 20 + i * 6], [0, v.length], clamp));
            return (
              <div key={k}>
                <span style={{ color: accent }}>{k}</span>
                <span style={{ color: C.dim }}>=</span>
                <span style={{ color: C.text }}>{v.slice(0, shown)}</span>
                <Dots n={Math.max(0, 16 - Math.floor(shown / 2))} />
              </div>
            );
          })}
        </Card>
        <div style={{ ...slideUp(frame, 20), marginTop: 22, display: 'flex', gap: 12 }}>
          <Badge color={C.amber}>Decrypted in memory only</Badge>
          <Badge color={C.blue}>Never written to browser storage</Badge>
        </div>
        <div style={{ position: 'absolute', right: 26, top: 330 }}>
          <Button accent={accent}>⧉ Copy all</Button>
        </div>
        <Toast show={fade(frame, 125, 8)}>Copied to clipboard · auto-clears in 30s</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 600, y: 600 }, { f: 45, x: 1010, y: 36, click: true }, { f: 95, x: 1010, y: 36 }, { f: 118, x: 1085, y: 445, click: true }, { f: 180, x: 1060, y: 470 }]} />
    </>
  );
}

function Audit({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const action = (a: string, c: string) => <Badge color={c}>{a}</Badge>;
  return (
    <Shell accent={accent} appName="Secure Saver" nav={nav} active={5} title="Audit log" actions={<Badge color={accent}>Admin</Badge>}>
      <Table
        columns={['Time', 'User', 'Action', 'Target', 'IP']}
        widths={[110, 220, 210, '1fr', 150]}
        start={10}
        stagger={9}
        rows={[
          ['10:42:07', 'maria@team.dev', action('ITEM_VIEW', C.blue), 'Production .env', '10.0.4.21'],
          ['10:41:55', 'maria@team.dev', action('LOGIN', C.green), 'session', '10.0.4.21'],
          ['10:39:12', 'jon@team.dev', action('ITEM_UPDATE', C.amber), 'Stripe API key', '10.0.7.3'],
          ['10:30:00', 'system', action('TOKEN_ROTATED', '#a78bfa'), 'refresh token', 'n/a'],
          ['10:12:48', 'admin@team.dev', action('ROLE_CHANGE', C.red), 'jon@team.dev → editor', '10.0.1.9'],
          ['09:58:31', 'jon@team.dev', action('LOGIN_FAILED', C.red), 'session', '172.16.2.40'],
        ]}
      />
      <div style={{ ...slideUp(frame, 80), display: 'flex', gap: 16, marginTop: 22 }}>
        {['Argon2id passwords', 'Rotating refresh tokens', 'Scoped by user ID', 'RBAC'].map((t) => (
          <Badge key={t} color={C.green}>
            ✓ {t}
          </Badge>
        ))}
      </div>
    </Shell>
  );
}

export const secureSaverFeatures: Feature[] = [
  { title: 'Every secret in one vault', text: 'Env files, API keys, passwords and certificates, all stored as encrypted secure items.', Mock: Vault },
  { title: 'Encrypted before it touches the DB', text: 'The API seals each value with AES-256-GCM. PostgreSQL only ever sees ciphertext.', Mock: Encrypt },
  { title: 'Reveal only when needed', text: 'Values are decrypted in memory on demand and never saved in the browser.', Mock: Reveal },
  { title: 'Every action audited', text: 'Logins, views, edits and token rotations are logged, with role-based access control.', Mock: Audit },
];
