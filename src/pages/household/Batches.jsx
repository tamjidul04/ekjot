// Person A · /buy · Open batches
import { PhoneFrame, Card, KgProgress, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function Batches() {
  const { batches, getGrower } = useDemo();
  const open = batches.filter((b) => b.status === 'open' || b.status === 'full');
  return (
    <PhoneFrame title="Open batches">
      <Stub
        owner="Person A"
        title="Open batches list"
        todo={[
          'One card per open batch: emoji + crop, named grower and village, harvest window.',
          'Price per kg + "Tk 50 fee per order", and the pickup window.',
          'KgProgress toward 50 kg, plus the AI fill chance as a small Badge.',
          'Whole card links to /buy/batch/:id. Add a "My orders" link to /buy/orders.',
        ]}
      />
      {/* Starter example: data is already wired. Replace with your design. */}
      {open.map((b) => (
        <Card key={b.id} to={`/buy/batch/${b.id}`}>
          <strong>{b.emoji} {b.crop}</strong> · {getGrower(b.growerId)?.name}
          <KgProgress booked={b.bookedKg} threshold={b.thresholdKg} />
        </Card>
      ))}
    </PhoneFrame>
  );
}
