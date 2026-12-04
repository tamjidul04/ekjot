// Person A · /buy/orders · My orders + status
import { PhoneFrame, Card, StatusTimeline, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function MyOrders() {
  const { orders, getBatch } = useDemo();
  return (
    <PhoneFrame title="My orders" back="/buy">
      <Stub
        owner="Person A"
        title="My orders"
        todo={[
          'One card per order: crop, kg, pickup code, StatusTimeline for its batch status.',
          'Underfilled batch (batch.underfilled && no choice yet): two buttons, "Move to next batch" / "Refund me", calling chooseUnderfillOption(order.id, "next" | "refund"). Show the chosen result.',
          'Shortfall (order.deliveredKg < order.kg): "Revised to 2.4 kg, Tk 9 refunded". Compute the refund as (kg − deliveredKg) × price per kg.',
          'When the batch status is "ready": a button to /buy/pickup/:orderId.',
        ]}
      />
      {orders.map((o) => {
        const b = getBatch(o.batchId);
        return (
          <Card key={o.id}>
            <strong>{b?.crop}</strong> · {o.kg} kg
            <StatusTimeline status={b?.status} />
          </Card>
        );
      })}
    </PhoneFrame>
  );
}
