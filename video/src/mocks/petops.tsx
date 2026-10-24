import { useCurrentFrame } from 'remotion';
import type { Feature } from '../scenes';
import { Badge, Button, C, Card, countUp, fade, mono, peso, Shell, slideUp, Stat, Table, Toast, typed } from '../kit';

const nav = ['Dashboard', 'Appointments', 'Grooming board', 'Customers & pets', 'Billing', 'Messages', 'PetOps AI'];

const columns = [
  { name: 'Checked in', color: C.blue, pets: [['Mochi', 'Shih Tzu · Full groom'], ['Kobe', 'Aspin · Bath & dry']] },
  { name: 'Bathing', color: C.amber, pets: [['Luna', 'Poodle · Spa package']] },
  { name: 'Grooming', color: '#a78bfa', pets: [['Bruno', 'Golden · Deshed']] },
  { name: 'Ready', color: C.green, pets: [['Coco', 'Maltese · Trim']] },
];

function Board({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  // Luna moves from Bathing to Grooming mid-scene.
  const moved = frame >= 90;
  const luna = columns[1].pets[0];
  const board = columns.map((col, ci) => ({
    ...col,
    pets: ci === 1 ? (moved ? [] : col.pets) : ci === 2 && moved ? [luna, ...col.pets] : col.pets,
  }));
  return (
    <Shell accent={accent} appName="PetOps" nav={nav} active={2} title="Today · Oct 24" actions={<Badge color={accent}>5 pets in shop</Badge>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, position: 'relative' }}>
        {board.map((col, ci) => (
          <Card key={col.name} style={{ ...slideUp(frame, 8 + ci * 8), minHeight: 400, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ color: C.text, fontWeight: 700, fontSize: 18 }}>{col.name}</span>
              <span style={{ width: 10, height: 10, borderRadius: 5, background: col.color, marginTop: 6 }} />
            </div>
            {col.pets.map(([pet, info], pi) => {
              const arrived = pet === 'Luna' && moved;
              return (
                <div
                  key={pet}
                  style={{
                    ...slideUp(frame, arrived ? 90 : 24 + ci * 8 + pi * 6),
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: arrived && frame < 120 ? `${accent}22` : C.panel2,
                    borderLeft: `3px solid ${col.color}`,
                    marginBottom: 10,
                  }}
                >
                  <div style={{ color: C.text, fontWeight: 600, fontSize: 18 }}>{pet}</div>
                  <div style={{ color: C.muted, fontSize: 14, marginTop: 4 }}>{info}</div>
                </div>
              );
            })}
          </Card>
        ))}
      </div>
      <Toast show={fade(frame, 110)}>Luna's owner notified: grooming started</Toast>
    </Shell>
  );
}

function Booking({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const slots = [
    ['09:00', 'Mochi · Full groom', 'Ana'],
    ['10:30', 'Bruno · Deshed', 'Ana'],
    ['11:00', 'Luna · Spa package', 'Jomar'],
    ['13:00', 'Coco · Trim', 'Ana'],
  ];
  return (
    <Shell accent={accent} appName="PetOps" nav={nav} active={1} title="New appointment" actions={<Button accent={accent}>Save booking</Button>}>
      <Table columns={['Time', 'Pet & service', 'Groomer']} widths={[140, '1fr', 200]} start={8} rows={slots} />
      <Card style={{ ...slideUp(frame, 50), marginTop: 20, fontFamily: mono, fontSize: 18 }}>
        <div style={{ color: C.muted }}>{typed('Kobe · Bath & dry · 10:45 · Ana', frame, 55, 1.2)}</div>
        <div style={{ opacity: fade(frame, 95), color: C.red, marginTop: 12 }}>409 · Ana already has Bruno 10:30–11:30</div>
        <div style={{ opacity: fade(frame, 125), color: C.green, marginTop: 8 }}>Suggested: 11:30 with Ana · 10:45 with Jomar</div>
      </Card>
      <div style={{ ...slideUp(frame, 140), marginTop: 18, display: 'flex', gap: 12 }}>
        <Badge color={accent}>PostgreSQL exclusion constraint</Badge>
        <Badge color={C.blue}>Idempotency keys</Badge>
        <Badge color={C.amber}>Optimistic concurrency</Badge>
      </div>
    </Shell>
  );
}

function Assistant({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const rows = [
    ['Full groom', '42', peso(54600)],
    ['Spa package', '18', peso(32400)],
    ['Bath & dry', '57', peso(28500)],
  ];
  return (
    <Shell accent={accent} appName="PetOps" nav={nav} active={6} title="PetOps AI">
      <Card style={{ fontSize: 19, color: C.text, marginBottom: 16 }}>
        {typed('Top services this month, and book Mochi again for Saturday 9am', frame, 4, 1.6)}
      </Card>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16, opacity: fade(frame, 60) }}>
        <Stat label="Revenue (Oct)" value={peso(countUp(frame, 60, 95, 115500))} color={accent} />
        <Stat label="Appointments" value={countUp(frame, 64, 95, 117)} />
      </div>
      <Table columns={['Service', 'Count', 'Revenue']} widths={['1fr', 140, 200]} start={70} rows={rows} />
      <Card style={{ ...slideUp(frame, 115), marginTop: 16, border: `1px solid ${accent}66`, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ flex: 1, color: C.text, fontSize: 18 }}>Proposed: book Mochi · Full groom · Sat Oct 31, 09:00 with Ana</span>
        <Button accent={accent} ghost>Cancel</Button>
        <Button accent={accent}>Confirm</Button>
      </Card>
    </Shell>
  );
}

function Messages({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const sent = [
    ['Mochi · Ria Santos', 'WhatsApp', 'Reminder: tomorrow 09:00', C.green],
    ['Bruno · Paolo Cruz', 'Telegram', 'Bruno is ready for pickup', C.green],
    ['Luna · Mae Reyes', 'Email', 'Invoice INV-1042 · ₱1,850 incl. VAT', C.green],
    ['Coco · Jen Lim', 'WhatsApp', 'Quiet hours: queued for 08:00', C.amber],
  ];
  return (
    <Shell accent={accent} appName="PetOps" nav={nav} active={5} title="Messages & automations">
      <Table
        columns={['Customer', 'Channel', 'Message', 'Status']}
        widths={[260, 150, '1fr', 120]}
        start={10}
        stagger={10}
        rows={sent.map(([who, ch, msg, color]) => [who, ch, msg, <Badge color={color}>{color === C.green ? 'Sent' : 'Queued'}</Badge>])}
      />
      <div style={{ ...slideUp(frame, 70), marginTop: 20, fontFamily: mono, fontSize: 17, color: C.muted, lineHeight: 1.9 }}>
        <div>appointment.completed → outbox → BullMQ → whatsapp</div>
        <div style={{ color: C.dim }}>one send per event id · retries never double-send</div>
      </div>
    </Shell>
  );
}

export const petopsFeatures: Feature[] = [
  { title: 'A live grooming board', text: 'Every pet moves from check-in to ready, and owners hear about it automatically.', Mock: Board },
  { title: 'Bookings that never overlap', text: 'The database itself rejects double-booked groomers, and PetOps suggests the next free slot.', Mock: Booking },
  { title: 'PetOps AI', text: 'Answers come from live data as tables and charts. Bookings it proposes run only after you confirm.', Mock: Assistant },
  { title: 'Messages on every channel', text: 'Reminders, pickups and invoices go out over WhatsApp, Telegram and Email through an outbox queue.', Mock: Messages },
];
