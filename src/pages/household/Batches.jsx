// Person A · /buy · Open batches
import { Link } from 'react-router-dom';
import { PhoneFrame, Card, KgProgress, Badge } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { tk } from '../../lib/format.js';
import './household.css';

export default function Batches() {
  const { batches, orders, getGrower, PILOT } = useDemo();
  const open = batches.filter((b) => b.status === 'open' || b.status === 'full');

  return (
    <PhoneFrame title="Open batches">
      <div className="hh-head">
        <p>Book a share before harvest. Green Court Apartments (demo)</p>
        <Link to="/buy/orders" className="hh-link">My orders ({orders.length}) ›</Link>
      </div>

      {open.length === 0 && <p className="hh-empty">No open batches right now.</p>}

      {open.map((b) => {
        const grower = getGrower(b.growerId);
        return (
          <Card key={b.id} to={`/buy/batch/${b.id}`} className="hh-batch">
            <div className="hh-batch-top">
              <div>
                <div className="hh-crop">{b.emoji} {b.crop}</div>
                <div className="hh-sub">Grown by {grower?.name} · {grower?.village}</div>
              </div>
              {b.status === 'full'
                ? <Badge tone="ok">Batch full</Badge>
                : <Badge tone="gold">AI: {b.forecast.fillChancePct}% likely to fill</Badge>}
            </div>
            <dl className="hh-facts">
              <div><dt>Harvest</dt><dd>{b.harvestWindow}</dd></div>
              <div><dt>Price</dt><dd>{tk(b.priceTkPerKg)}/kg</dd></div>
              <div><dt>Pickup</dt><dd>{b.pickupWindow}</dd></div>
              <div><dt>Fee</dt><dd>{tk(PILOT.feeTk)} per order</dd></div>
            </dl>
            <KgProgress booked={b.bookedKg} threshold={b.thresholdKg} />
          </Card>
        );
      })}
    </PhoneFrame>
  );
}
