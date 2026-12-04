// Person A · /buy/checkout/:id?kg=2.5 · Demo deposit
import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { PhoneFrame, Button, Card, KgProgress, PriceBreakdown } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { PAYMENT_METHODS } from '../../data/mock.js';
import { kg as fmtKg } from '../../lib/format.js';
import './household.css';

export default function Checkout() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { getBatch, getGrower, getPickupPoint, reserveKg, PILOT } = useDemo();
  const [method, setMethod] = useState(PAYMENT_METHODS[0].key);
  const [booked, setBooked] = useState(false);
  const batch = getBatch(id);

  // Keep the share inside the pilot limits, in 0.5 kg steps, even if the URL is edited.
  const asked = Number(params.get('kg'));
  const kg = Number.isFinite(asked) && asked > 0
    ? Math.min(PILOT.maxShareKg, Math.max(PILOT.minShareKg, Math.round(asked / PILOT.stepKg) * PILOT.stepKg))
    : PILOT.defaultShareKg;

  if (!batch) return <PhoneFrame title="Not found" back="/buy"><p>This batch does not exist.</p></PhoneFrame>;
  const grower = getGrower(batch.growerId);
  const point = getPickupPoint(batch.pickupPointId);

  if (booked) {
    return (
      <PhoneFrame title="Booked">
        <div className="hh-success">
          <div className="hh-check" aria-hidden="true">✓</div>
          <h2>Booked {fmtKg(kg)} from {grower?.name}</h2>
          <p className="muted small" style={{ margin: 0 }}>
            {batch.crop} · pickup {batch.pickupWindow} at {point?.name}
          </p>
          <Card>
            <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
          </Card>
          <p className="hh-note">We’ll text you when the batch is full and again when it’s ready to collect.</p>
          <Button to="/buy/orders" block>See my orders</Button>
          <Button to="/buy" variant="secondary" block>Browse more batches</Button>
        </div>
      </PhoneFrame>
    );
  }

  if (batch.status !== 'open') {
    return (
      <PhoneFrame title="Booking closed" back={`/buy/batch/${batch.id}`}>
        <p>This batch is no longer taking bookings.</p>
        <Button to="/buy" block>See open batches</Button>
      </PhoneFrame>
    );
  }

  const confirm = () => {
    reserveKg(batch.id, kg, method);
    setBooked(true);
  };

  return (
    <PhoneFrame title="Confirm booking" back={`/buy/batch/${batch.id}`}>
      <Card>
        <dl className="hh-summary">
          <dt>Crop</dt><dd>{batch.emoji} {batch.crop}</dd>
          <dt>Grower</dt><dd>{grower?.name}</dd>
          <dt>Your share</dt><dd>{fmtKg(kg)}</dd>
          <dt>Pickup</dt><dd>{batch.pickupWindow}</dd>
        </dl>
        <hr className="divider" />
        <PriceBreakdown pricePerKg={batch.priceTkPerKg} kg={kg} feeTk={PILOT.feeTk} />
      </Card>

      <fieldset className="hh-pay">
        <legend>Pay the deposit with</legend>
        {PAYMENT_METHODS.map((m) => (
          <label key={m.key} className="hh-option">
            <input type="radio" name="method" value={m.key} checked={method === m.key} onChange={() => setMethod(m.key)} />
            {m.label}
          </label>
        ))}
      </fieldset>

      <Button onClick={confirm} block>Confirm deposit (demo)</Button>
      <p className="hh-note">
        <strong>Demo only. No money moves.</strong> If the harvest falls short, the undelivered share is refunded.
        If the batch stays below 50 kg, you choose the next batch or a full refund.
      </p>
    </PhoneFrame>
  );
}
