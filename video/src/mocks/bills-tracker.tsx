import { interpolate, useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, clamp, countUp, Cursor, fade, Modal, peso, ProgressBar, Shell, slideUp, Stat, Table, Toast } from '../kit';

const nav = ['Dashboard', 'October 2026', 'September 2026', 'Accounts', 'Import', 'Settings'];
const bills = [
  { name: 'Electricity', amount: 4820, due: 'Oct 08' },
  { name: 'Water', amount: 960, due: 'Oct 10' },
  { name: 'Fiber internet', amount: 1699, due: 'Oct 12' },
  { name: 'Condo rent', amount: 18500, due: 'Oct 15' },
  { name: 'Credit card', amount: 7340, due: 'Oct 20' },
  { name: 'Mobile postpaid', amount: 999, due: 'Oct 22' },
];
const total = bills.reduce((s, b) => s + b.amount, 0);

const status = (paid: boolean) => (paid ? <Badge color={C.green}>Paid</Badge> : <Badge color={C.amber}>Unpaid</Badge>);

function Dashboard({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  return (
    <Shell accent={accent} appName="Bills Tracker" nav={nav} active={0} title="October 2026" actions={<Button accent={accent} ghost>Import workbook</Button>}>
      <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
        <Stat label="Total due" value={peso(countUp(frame, 10, 50, total))} />
        <Stat label="Paid" value={peso(countUp(frame, 14, 54, 6779))} color={C.green} />
        <Stat label="Unpaid" value={peso(countUp(frame, 18, 58, total - 6779))} color={C.amber} />
        <Stat label="Overdue" value={countUp(frame, 22, 50, 1)} color={C.red} />
      </div>
      <Table
        columns={['Bill', 'Amount', 'Due', 'Status']}
        widths={['1fr', 180, 140, 140]}
        start={40}
        rows={bills.map((b, i) => [b.name, peso(b.amount), b.due, status(i < 3)])}
      />
    </Shell>
  );
}

function MarkPaid({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const clicks = [50, 85, 120];
  const paidCount = 3 + clicks.filter((c) => frame >= c).length;
  const paidAmt = bills.slice(0, paidCount).reduce((s, b) => s + b.amount, 0);
  const rowY = (i: number) => 276 + i * 58;
  return (
    <>
      <Shell accent={accent} appName="Bills Tracker" nav={nav} active={1} title="October 2026">
        <Card style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, color: C.muted, marginBottom: 12 }}>
            <span>
              {paidCount} of {bills.length} bills paid
            </span>
            <span style={{ color: C.text, fontWeight: 700 }}>
              {peso(paidAmt)} / {peso(total)}
            </span>
          </div>
          <ProgressBar value={(paidAmt / total) * 100} color={accent} height={12} />
        </Card>
        <Table
          columns={['Bill', 'Amount', 'Due', 'Status']}
          widths={['1fr', 180, 140, 140]}
          start={0}
          stagger={0}
          rows={bills.map((b, i) => [b.name, peso(b.amount), b.due, status(i < paidCount)])}
          highlight={(i) => (i >= 3 && i < paidCount && frame - clicks[i - 3] < 20 ? `${accent}18` : undefined)}
        />
      </Shell>
      <Cursor
        path={[
          { f: 0, x: 700, y: 650 },
          { f: 50, x: 1055, y: rowY(3), click: true },
          { f: 85, x: 1055, y: rowY(4), click: true },
          { f: 120, x: 1055, y: rowY(5), click: true },
          { f: 180, x: 1000, y: 690 },
        ]}
      />
    </>
  );
}

function NewMonth({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const modal = Math.min(fade(frame, 30, 10), interpolate(frame, [92, 100], [1, 0], clamp));
  const copied = frame >= 100;
  return (
    <>
      <Shell
        accent={accent}
        appName="Bills Tracker"
        nav={['Dashboard', 'November 2026', 'October 2026', 'Accounts', 'Import', 'Settings']}
        active={1}
        title={copied ? 'November 2026' : 'Dashboard'}
        actions={<Button accent={accent}>+ New month</Button>}
      >
        {copied ? (
          <Table
            columns={['Bill', 'Amount', 'Due', 'Status']}
            widths={['1fr', 180, 140, 140]}
            start={104}
            stagger={4}
            rows={bills.map((b) => [b.name, peso(b.amount), b.due.replace('Oct', 'Nov'), status(false)])}
          />
        ) : (
          <div style={{ display: 'grid', placeItems: 'center', height: 500, color: C.dim, fontSize: 22 }}>No bills for November yet</div>
        )}
        <Modal show={modal}>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.text }}>Start November 2026</div>
          <div style={{ fontSize: 18, color: C.muted, marginTop: 12, lineHeight: 1.5 }}>
            Copy 6 bills from <b style={{ color: C.text }}>October 2026</b>? Amounts and notes stay the same, due dates shift by one month, and
            status resets to unpaid.
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 26 }}>
            <Button accent={accent} ghost>
              Start empty
            </Button>
            <Button accent={accent}>Copy 6 bills</Button>
          </div>
        </Modal>
        <Toast show={fade(frame, 110, 8)}>November created with 6 bills</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 700, y: 500 }, { f: 22, x: 1050, y: 36, click: true }, { f: 50, x: 1050, y: 60 }, { f: 82, x: 805, y: 518, click: true }, { f: 180, x: 760, y: 560 }]} />
    </>
  );
}

function Import({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const fileY = interpolate(frame, [10, 40], [-120, 0], clamp);
  const preview = frame >= 55;
  return (
    <>
      <Shell accent={accent} appName="Bills Tracker" nav={nav} active={4} title="Import workbook">
        {!preview ? (
          <div
            style={{
              height: 300,
              borderRadius: 18,
              border: `2px dashed ${accent}88`,
              background: `${accent}0c`,
              display: 'grid',
              placeItems: 'center',
              color: C.muted,
              fontSize: 22,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <Card style={{ transform: `translateY(${fileY}px)`, opacity: fade(frame, 10), display: 'inline-block', padding: '16px 26px' }}>
                📗 <b style={{ color: C.text }}>household-bills-2026.xlsx</b>
              </Card>
              <div style={{ marginTop: 20 }}>Drop .xls or .xlsx files here</div>
            </div>
          </div>
        ) : (
          <>
            <div style={{ ...slideUp(frame, 56), display: 'flex', gap: 12, marginBottom: 16 }}>
              <Badge color={accent}>Sheet: Sept 2026</Badge>
              <Badge color={C.text}>12 rows</Badge>
              <Badge color={C.amber}>1 warning</Badge>
            </div>
            <Table
              columns={['Bill', 'Amount', 'Status', 'Paid date', 'Review']}
              widths={['1fr', 150, 120, 150, 230]}
              start={60}
              stagger={5}
              highlight={(i) => (i === 2 ? 'rgba(251,191,36,0.10)' : undefined)}
              rows={[
                ['Electricity', peso(4610), 'paid', 'Sep 07', <Badge color={C.green}>OK</Badge>],
                ['Water', peso(910), 'paid', 'Sep 09', <Badge color={C.green}>OK</Badge>],
                ['Fiber internet', <span style={{ color: C.amber }}>missing</span>, 'unpaid', 'n/a', <Badge color={C.amber}>Missing amount</Badge>],
                ['Condo rent', peso(18500), 'paid', 'Sep 14', <Badge color={C.green}>OK</Badge>],
                ['Credit card', peso(6125), 'paid', 'Sep 19', <Badge color={C.green}>OK</Badge>],
              ]}
            />
            <div style={{ ...slideUp(frame, 95), display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 18 }}>
              <Button accent={accent} ghost>
                Cancel
              </Button>
              <Button accent={accent}>Confirm import</Button>
            </div>
          </>
        )}
        <Toast show={fade(frame, 140, 8)}>Imported 12 bills into September 2026</Toast>
      </Shell>
      <Cursor path={[{ f: 0, x: 500, y: 120 }, { f: 40, x: 720, y: 290 }, { f: 100, x: 820, y: 500 }, { f: 128, x: 1085, y: 510, click: true }, { f: 180, x: 1040, y: 560 }]} />
    </>
  );
}

export const billsTrackerFeatures: Feature[] = [
  { title: 'The whole month at a glance', text: 'Totals, paid, unpaid and overdue bills across every account.', Mock: Dashboard },
  { title: 'Mark bills paid in one tap', text: 'Progress updates instantly. It also works as an installable PWA on your phone.', Mock: MarkPaid },
  { title: 'New month in one click', text: 'Copy last month forward. Due dates shift and statuses reset automatically.', Mock: NewMonth },
  { title: 'Import old spreadsheets', text: 'XLS/XLSX workbooks are parsed per month, previewed row by row, and flagged for review.', Mock: Import },
];
