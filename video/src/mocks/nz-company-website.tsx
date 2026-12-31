import { Easing, interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, Cursor, fade, Input, Shell, slideUp, Stat, Table, Toast, typed } from '../kit';

const nav = ['Pages', 'Media', 'Menus', 'Theme', 'Fonts', 'Branding', 'Legal', 'Users', 'Audit log'];
const appName = 'Site admin';

// Drawn landscape, so no client photo or branding appears in the demo.
function Landscape({ width, height }: { width: number | string; height: number | string }) {
  return (
    <svg width={width} height={height} viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width="400" height="240" fill="#bfe3f2" />
      <circle cx="310" cy="58" r="24" fill="#fff3c4" />
      <path d="M0 150 L80 70 L130 118 L205 38 L285 124 L335 84 L400 140 V240 H0 Z" fill="#5f8fa8" />
      <path d="M205 38 L176 69 L196 64 L208 76 L220 62 L236 71 Z M80 70 L62 88 L78 84 L92 90 L97 86 Z" fill="#fff" />
      <path d="M0 172 Q90 128 190 164 T400 150 V240 H0 Z" fill="#2f7d5b" />
      <path d="M0 200 Q120 178 230 198 T400 188 V240 H0 Z" fill="#3aa7b8" />
    </svg>
  );
}

function Builder({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const dropped = frame >= 72;
  const ease = (from: number, to: number) => interpolate(frame, [32, 70], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Shell accent={accent} appName={appName} nav={nav} active={0} title="Home · Visual editor" actions={<><Badge color={C.amber}>Draft</Badge><Button accent={accent}>Publish</Button></>}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: 20 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.muted, marginBottom: 12 }}>Blocks</div>
          {['Hero', 'Image + text', 'Cards', 'Steps', 'Gallery', 'Free layout'].map((block, i) => (
            <div key={block} style={{ ...slideUp(frame, 4 + i * 3, 10, 10), padding: '10px 14px', marginBottom: 8, borderRadius: 9, border: `1px solid ${C.border}`, background: C.panel, color: C.text, fontSize: 16 }}>
              {block}
            </div>
          ))}
          <div style={{ fontSize: 15, fontWeight: 600, color: C.muted, margin: '18px 0 10px' }}>Photos</div>
          <div style={{ borderRadius: 9, overflow: 'hidden', border: `1px solid ${C.border}` }}>
            <Landscape width="100%" height={96} />
          </div>
        </div>
        <div style={{ ...slideUp(frame, 6), background: '#fff', borderRadius: 12, overflow: 'hidden', height: 510, color: '#14323a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 28px', fontSize: 15, borderBottom: '1px solid #e2ecee' }}>
            <strong style={{ fontSize: 18 }}>Example Consulting</strong>
            <span style={{ color: '#51707a' }}>About &nbsp;&nbsp; Services &nbsp;&nbsp; Contact</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, padding: 28, alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.12, letterSpacing: -0.5 }}>Clear plans for complex projects</div>
              <div style={{ fontSize: 16, lineHeight: 1.5, marginTop: 14, color: '#51707a' }}>Practical project support for teams across New Zealand.</div>
              <div style={{ display: 'inline-block', marginTop: 20, padding: '11px 20px', borderRadius: 8, background: '#0f6674', color: '#fff', fontSize: 16, fontWeight: 600 }}>Get in touch</div>
            </div>
            <div style={{ height: 230, borderRadius: 12, overflow: 'hidden', border: `2px ${dropped ? 'solid' : 'dashed'} ${accent}`, background: '#edf6f8', display: 'grid', placeItems: 'center', color: '#51707a', fontSize: 16 }}>
              {dropped ? <Landscape width="100%" height={230} /> : 'Drop a photo here'}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, padding: '0 28px' }}>
            {['Planning', 'Delivery', 'Governance'].map((service) => (
              <div key={service} style={{ padding: 16, borderRadius: 10, background: '#edf6f8', fontSize: 17, fontWeight: 700 }}>
                {service}
                <div style={{ height: 7, borderRadius: 4, background: '#c9dfe4', marginTop: 14 }} />
                <div style={{ height: 7, borderRadius: 4, background: '#c9dfe4', marginTop: 8, width: '65%' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      {frame >= 30 && !dropped && (
        <div style={{ position: 'absolute', left: ease(40, 660), top: ease(392, 162), borderRadius: 9, overflow: 'hidden', opacity: 0.9, boxShadow: '0 16px 32px rgba(0,0,0,.4)', zIndex: 20 }}>
          <Landscape width={160} height={96} />
        </div>
      )}
      <Cursor path={[{ f: 10, x: 420, y: 560 }, { f: 30, x: 120, y: 440, click: true }, { f: 32, x: 120, y: 440 }, { f: 70, x: 740, y: 210, click: true }, { f: 95, x: 860, y: 330 }]} />
      <Toast show={fade(frame, 118)}>Draft saved · The live site has not changed</Toast>
    </Shell>
  );
}

function Revisions({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const published = frame >= 75;
  return (
    <Shell accent={accent} appName={appName} nav={nav} active={0} title="Home · Revisions" actions={<Badge color={published ? C.green : C.amber}>{published ? 'Live' : 'Draft'}</Badge>}>
      <Card style={{ ...slideUp(frame, 6), marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: C.text, fontSize: 21 }}>
        {published ? 'The live page matches your draft' : 'Your draft has changes that are not live yet'}
        <Button accent={accent} ghost={published}>{published ? 'Published' : 'Publish draft'}</Button>
      </Card>
      <Table columns={['Revision', 'Published by', 'Date', '']} widths={['1fr', 210, 170, 140]} start={24} rows={[
        ...(published ? [['Revision 4', 'Demo editor', 'Today', <Badge color={C.green}>Current</Badge>]] : []),
        ['Revision 3', 'Demo editor', 'Dec 18', published ? <Badge color={C.blue}>Restore</Badge> : <Badge color={C.green}>Current</Badge>],
        ['Revision 2', 'Demo admin', 'Dec 12', <Badge color={C.blue}>Restore</Badge>],
        ['Revision 1', 'Demo admin', 'Dec 5', <Badge color={C.blue}>Restore</Badge>],
      ]} />
      <Cursor path={[{ f: 25, x: 620, y: 480 }, { f: 72, x: 850, y: 70, click: true }, { f: 110, x: 760, y: 420 }]} />
      <Toast show={fade(frame, 95)}>Page published · Earlier versions can be restored</Toast>
    </Shell>
  );
}

function Seo({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const title = typed('Project consulting in New Zealand', frame, 12, 1);
  const description = typed('Practical planning and delivery support for NZ teams.', frame, 48, 1.4);
  const label = { fontSize: 16, color: C.muted, margin: '0 0 8px' };
  return (
    <Shell accent={accent} appName={appName} nav={nav} active={0} title="Home · Search settings" actions={<Button accent={accent}>Save</Button>}>
      <div style={label}>Search title</div>
      <Input value={title} caret={frame < 48} />
      <div style={{ ...label, marginTop: 20 }}>Search description</div>
      <Input value={description} caret={frame >= 48 && frame < 90} />
      <Card style={{ ...slideUp(frame, 60), marginTop: 26, background: '#fff' }}>
        <div style={{ fontSize: 16, color: '#4d5156' }}>example.co.nz</div>
        <div style={{ fontSize: 26, color: '#1a0dab', marginTop: 6, minHeight: 32 }}>{title}</div>
        <div style={{ fontSize: 18, color: '#4d5156', marginTop: 6, minHeight: 24 }}>{description}</div>
      </Card>
      <div style={{ ...slideUp(frame, 100), display: 'flex', gap: 12, marginTop: 24 }}>
        <Badge color={C.green}>Sitemap</Badge>
        <Badge color={C.green}>Structured data</Badge>
        <Badge color={C.green}>Social previews</Badge>
      </div>
    </Shell>
  );
}

function Security({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName={appName} nav={nav} active={8} title="Audit log · Demo data">
      <div style={{ display: 'flex', gap: 16, marginBottom: 20, ...slideUp(frame, 6) }}>
        <Stat label="Sign-in protection" value="MFA on" color={C.green} />
        <Stat label="Personal data" value="Encrypted" color={C.green} />
        <Stat label="Audit chain" value={frame >= 85 ? 'Verified' : 'Checking…'} color={frame >= 85 ? C.green : C.amber} />
      </div>
      <Table columns={['Event', 'User', 'Time']} widths={['1fr', 230, 150]} start={28} rows={[
        ['Page published', 'Demo editor', '14:20'],
        ['Photo uploaded', 'Demo editor', '14:12'],
        ['MFA turned on for a user', 'Demo admin', '13:45'],
        ['Signed in', 'Demo admin', '13:40'],
      ]} />
      <Toast show={fade(frame, 95)}>Audit entries cannot be edited or deleted by the app</Toast>
    </Shell>
  );
}

export const nzCompanyWebsiteFeatures: Feature[] = [
  { title: 'Edit the page itself', text: 'The team adds blocks and drags photos straight onto the page. No developer needed. All demo data is fictional.', Mock: Builder },
  { title: 'Draft, publish, restore', text: 'Changes stay in draft until they are published, and earlier versions can be brought back.', Mock: Revisions },
  { title: 'Ready for search', text: 'Each page has its own search title and description, with a sitemap and structured data built in.', Mock: Seo },
  { title: 'A protected admin', text: 'MFA, encrypted personal data and a tamper-evident audit log protect the CMS.', Mock: Security },
];
