import { useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, fade, peso, Shell, slideUp, Stat, Table, Toast, typed } from '../kit';

const nav = ['Dashboard', 'My lot', 'Dues', 'Visitors', 'Amenity booking', 'Ask the HOA'];

function Resident({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName="Greenwoods HOA" nav={nav} active={0} title="Welcome home · Demo resident">
      <div style={{ display: 'flex', gap: 16, ...slideUp(frame, 8) }}>
        <Stat label="My lot" value="Block 3 · Lot 12" />
        <Stat label="Dues balance" value={peso(1500)} color={C.amber} />
      </div>
      <Table columns={['Community updates', 'Date', 'Status']} widths={['1fr', 170, 160]} start={30} rows={[
        ['Community clean-up drive', 'Nov 14', <Badge color={accent}>Upcoming</Badge>],
        ['Clubhouse maintenance', 'Nov 18', <Badge color={C.blue}>Advisory</Badge>],
        ['Road improvement project', 'Nov 20', <Badge color={C.amber}>In progress</Badge>],
      ]} />
      <Toast show={fade(frame, 95)}>Lots, dues, documents and updates in one resident portal</Toast>
    </Shell>
  );
}

function Visitors({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName="Greenwoods HOA" nav={nav} active={3} title="Visitor access" actions={<Button accent={accent}>New visitor pass</Button>}>
      <Table columns={['Visitor · fictional demo data', 'Expected', 'Gate status']} widths={['1fr', 220, 200]} start={10} rows={[
        ['Alex Rivera · Family visit', 'Today · 14:00', <Badge color={frame >= 90 ? C.green : C.amber}>{frame >= 90 ? 'Checked in' : 'Expected'}</Badge>],
        ['Jamie Cruz · Delivery', 'Today · 16:30', <Badge color={C.amber}>Expected</Badge>],
      ]} />
      <Card style={{ ...slideUp(frame, 45), marginTop: 24, fontSize: 23, color: C.text }}>
        Share a QR visitor pass with your guests
        <div style={{ fontSize: 18, color: C.muted, marginTop: 16 }}>The gate team verifies the pass and records arrival.</div>
      </Card>
      <Toast show={fade(frame, 100)}>Visitor checked in · Block 3, Lot 12</Toast>
    </Shell>
  );
}

function Operations({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName="Greenwoods Admin" nav={['Overview', 'Residents', 'Lots', 'Dues', 'Expenses', 'Reports']} active={3} title="Dues & collections · Demo data">
      <div style={{ display: 'flex', gap: 16, ...slideUp(frame, 8) }}>
        <Stat label="Billed this month" value={peso(120000)} />
        <Stat label="Collected" value={peso(96000)} color={C.green} />
        <Stat label="Outstanding" value={peso(24000)} color={C.amber} />
      </div>
      <Table columns={['Lot', 'Invoice', 'Balance', 'Status']} widths={['1fr', 190, 170, 160]} start={35} rows={[
        ['Block 3 · Lot 12', 'NOV-0012', peso(1500), <Badge color={C.amber}>Due</Badge>],
        ['Block 3 · Lot 14', 'NOV-0014', peso(0), <Badge color={C.green}>Paid</Badge>],
        ['Block 4 · Lot 2', 'NOV-0022', peso(3000), <Badge color={C.red}>Overdue</Badge>],
      ]} />
      <Toast show={fade(frame, 95)}>Invoices, payments, expenses and reports in one workspace</Toast>
    </Shell>
  );
}

function Assistant({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName="Greenwoods HOA" nav={nav} active={5} title="Ask the HOA · Demo conversation">
      <Card style={{ color: C.text, fontSize: 24 }}>{typed('What is my current dues balance?', frame, 8, 1)}</Card>
      <Card style={{ ...slideUp(frame, 65), marginTop: 20, borderColor: `${accent}88` }}>
        <Badge color={C.green}>Your account only</Badge>
        <div style={{ fontSize: 27, color: C.text, marginTop: 20 }}>Your outstanding balance is {peso(1500)}.</div>
        <div style={{ fontSize: 20, color: C.muted, marginTop: 16 }}>Block 3 · Lot 12 · November dues</div>
      </Card>
      <div style={{ ...slideUp(frame, 105), display: 'flex', gap: 12, marginTop: 24 }}>
        <Badge color={C.blue}>Public community information</Badge>
        <Badge color={C.green}>Private resident lookups</Badge>
        <Badge color={C.amber}>Read-only admin queries</Badge>
      </div>
    </Shell>
  );
}

export const greenwoodsFeatures: Feature[] = [
  { title: 'One community portal', text: 'Residents see their lots, dues and community updates in one place. All demo data is fictional.', Mock: Resident },
  { title: 'Visitors, verified', text: 'Residents share QR passes. The gate team verifies visitors and records their arrival.', Mock: Visitors },
  { title: 'HOA operations, connected', text: 'Manage dues, collections and expenses with clear balances and reports.', Mock: Operations },
  { title: 'Ask the HOA', text: 'AI answers community questions and private account lookups under the signed-in user’s permissions.', Mock: Assistant },
];
