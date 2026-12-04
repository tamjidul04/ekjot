// Person A · /buy/batch/:id · Batch detail + choose quantity
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PhoneFrame, AiForecastCard, Button, Card, Badge, KgProgress, PriceBreakdown } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { kg as fmtKg, tk } from '../../lib/format.js';
import './household.css';

export default function BatchDetail() {
  const { id } = useParams();
  const { getBatch, getGrower, getPickupPoint, PILOT } = useDemo();
  const [share, setShare] = useState(PILOT.defaultShareKg);
  const batch = getBatch(id);
  if (!batch) return <PhoneFrame title="Not found" back="/buy"><p>This batch does not exist.</p></PhoneFrame>;

  const grower = getGrower(batch.growerId);
  const point = getPickupPoint(batch.pickupPointId);
  const isOpen = batch.status === 'open';
  const households = Math.round(batch.bookedKg / PILOT.defaultShareKg);
  const step = (dir) =>
    setShare((s) => Math.min(PILOT.maxShareKg, Math.max(PILOT.minShareKg, s + dir * PILOT.stepKg)));

  return (
    <PhoneFrame title={`${batch.emoji} ${batch.crop}`} back="/buy">
      <Card className="hh-grower">
        <div className="hh-avatar" aria-hidden="true">{grower?.name?.[0]}</div>
        <div>
          <strong>{grower?.name}</strong>
          <div className="hh-sub">{grower?.village} · harvest {batch.harvestWindow}</div>
          {grower?.listedBy === 'leader' && <Badge>Listed by grower leader</Badge>}
        </div>
      </Card>

      <div>
        <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
        <p className="hh-sub" style={{ margin: '4px 0 0' }}>About {households} households have booked.</p>
      </div>

      <AiForecastCard forecast={batch.forecast} farmerEstimate={batch.farmerHarvestEstimate} />

      <Card>
        <p className="hh-section-title">Your share</p>
        <div className="hh-stepper">
          <button type="button" onClick={() => step(-1)} disabled={share <= PILOT.minShareKg} aria-label="Less">−</button>
          <output aria-live="polite">{fmtKg(share)}</output>
          <button type="button" onClick={() => step(1)} disabled={share >= PILOT.maxShareKg} aria-label="More">+</button>
        </div>
        <hr className="divider" />
        <PriceBreakdown pricePerKg={batch.priceTkPerKg} kg={share} feeTk={PILOT.feeTk} />
        <p className="hh-fee-note">
          <strong>What the {tk(PILOT.feeTk)} fee covers:</strong> one shared trip from the farm to your building,
          grading and QR labels, and the pickup point. The full produce price goes to {grower?.name}.
        </p>
      </Card>

      <Card tone="tint">
        <p className="hh-section-title">Pickup</p>
        <strong>{point?.name}</strong>
        <div className="hh-sub">{point?.spot} · {batch.pickupWindow}</div>
      </Card>

      <Card>
        <p className="hh-section-title">If the batch…</p>
        <ul className="hh-rules">
          <li><strong>stays below 50 kg:</strong> you choose the next batch or a full refund.</li>
          <li><strong>reaches 50 kg:</strong> a carrier is confirmed, then it is dispatched.</li>
          <li><strong>harvest falls short:</strong> your weight is revised and the difference refunded.</li>
        </ul>
      </Card>

      {isOpen ? (
        <Button to={`/buy/checkout/${batch.id}?kg=${share}`} block>Reserve {fmtKg(share)}</Button>
      ) : (
        <Button block disabled>Booking closed for this batch</Button>
      )}
    </PhoneFrame>
  );
}
