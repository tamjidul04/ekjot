// Person A · /buy/pickup/:orderId · SMS + QR + confirm receipt
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { PhoneFrame, Button, Card } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { kg as fmtKg } from '../../lib/format.js';
import './household.css';

export default function Pickup() {
  const { orderId } = useParams();
  const { getOrder, getBatch, getGrower, getPickupPoint, confirmReceipt } = useDemo();
  const order = getOrder(orderId);
  if (!order) return <PhoneFrame title="Not found" back="/buy/orders"><p>This order does not exist.</p></PhoneFrame>;

  const batch = getBatch(order.batchId);
  const grower = getGrower(batch?.growerId);
  const point = getPickupPoint(batch?.pickupPointId);
  const amount = fmtKg(order.deliveredKg ?? order.kg);
  const ready = batch?.status === 'ready' || batch?.status === 'collected';

  return (
    <PhoneFrame title="Pickup" back="/buy/orders">
      {ready ? (
        <div className="hh-sms" aria-label="SMS preview">
          <div className="hh-sms-from">SMS from Ekjot</div>
          Ekjot: your {amount} {batch.crop.toLowerCase()} from {grower?.name} is ready at {point?.name}, {point?.spot.toLowerCase()}, {batch.pickupWindow}. Code {order.pickupCode}.
        </div>
      ) : (
        <div className="hh-notice hh-notice-gold">
          <p>This batch isn’t ready yet. You’ll get an SMS with this code when it is.</p>
        </div>
      )}

      <Card className="hh-qr">
        <QRCodeSVG value={order.pickupCode} size={220} />
        <span className="hh-code">{order.pickupCode}</span>
        <span className="hh-sub">Show this at {point?.spot.toLowerCase()} · {amount} {batch?.crop.toLowerCase()}</span>
      </Card>

      {order.collected ? (
        <div className="hh-notice hh-notice-ok">
          <p><strong>Received. {grower?.name} has been paid.</strong></p>
          <p>Ekjot pays the farmer once households confirm pickup.</p>
        </div>
      ) : (
        <>
          <Button onClick={() => confirmReceipt(order.id)} block disabled={!ready}>Confirm receipt</Button>
          <p className="hh-note">Confirming tells Ekjot to pay {grower?.name} for this batch.</p>
        </>
      )}
      <Button to="/buy/orders" variant="secondary" block>Back to my orders</Button>
    </PhoneFrame>
  );
}
