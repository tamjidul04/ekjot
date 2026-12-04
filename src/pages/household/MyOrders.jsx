// Person A · /buy/orders · My orders + status
import { PhoneFrame, Card, Badge, Button, StatusTimeline } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { kg as fmtKg, tk } from '../../lib/format.js';
import './household.css';

function statusBadge(order, batch, steps) {
  if (order.collected) return <Badge tone="ok">Collected · farmer paid</Badge>;
  if (order.choice === 'refund') return <Badge tone="terra">Refunded</Badge>;
  if (order.choice === 'next') return <Badge>Moved to next batch</Badge>;
  if (batch.status === 'ready') return <Badge tone="ok">Ready for pickup</Badge>;
  if (batch.underfilled && batch.status === 'open') return <Badge tone="terra">Below 50 kg</Badge>;
  const label = steps.find((s) => s.key === batch.status)?.label ?? batch.status;
  return <Badge tone={batch.status === 'open' ? 'gold' : 'default'}>{label}</Badge>;
}

export default function MyOrders() {
  const { orders, getBatch, getGrower, chooseUnderfillOption, BATCH_STEPS, PILOT } = useDemo();
  const newestFirst = [...orders].reverse();

  return (
    <PhoneFrame title="My orders" back="/buy">
      {orders.length === 0 && (
        <>
          <p className="hh-empty">No bookings yet.</p>
          <Button to="/buy" block>See open batches</Button>
        </>
      )}

      {newestFirst.map((o) => {
        const b = getBatch(o.batchId);
        if (!b) return null;
        const grower = getGrower(b.growerId);
        const underfilled = b.underfilled && b.status === 'open';
        const deposit = o.kg * b.priceTkPerKg + PILOT.feeTk;
        const short = o.deliveredKg != null && o.deliveredKg < o.kg;
        const shortRefund = short ? (o.kg - o.deliveredKg) * b.priceTkPerKg : 0;

        return (
          <Card key={o.id} className="hh-order">
            <div className="hh-batch-top">
              <div>
                <div className="hh-crop">{b.emoji} {b.crop}</div>
                <div className="hh-sub">{fmtKg(o.kg)} from {grower?.name} · code <span className="hh-code">{o.pickupCode}</span></div>
              </div>
              {statusBadge(o, b, BATCH_STEPS)}
            </div>

            {underfilled && !o.choice && (
              <div className="hh-notice hh-notice-terra">
                <p><strong>This batch is below 50 kg.</strong> It won’t ship as planned. What would you like?</p>
                <div className="hh-two">
                  <Button variant="secondary" onClick={() => chooseUnderfillOption(o.id, 'next')}>Move to next batch</Button>
                  <Button variant="danger" onClick={() => chooseUnderfillOption(o.id, 'refund')}>Refund me</Button>
                </div>
              </div>
            )}
            {o.choice === 'next' && (
              <div className="hh-notice hh-notice-ok">
                <p>Your {fmtKg(o.kg)} moves to {grower?.name}’s next batch. Your deposit carries over.</p>
              </div>
            )}
            {o.choice === 'refund' && (
              <div className="hh-notice hh-notice-ok">
                <p>Full deposit of {tk(deposit)} refunded (demo).</p>
              </div>
            )}

            {short && (
              <div className="hh-notice hh-notice-gold">
                <p>Harvest came in short. Revised to {fmtKg(o.deliveredKg)} · {tk(shortRefund)} refunded.</p>
              </div>
            )}

            {b.status === 'ready' && !o.collected && (
              <Button to={`/buy/pickup/${o.id}`} block>Show pickup code</Button>
            )}

            {o.choice !== 'refund' && (
              <details className="hh-details">
                <summary>Batch progress</summary>
                <StatusTimeline status={b.status} />
              </details>
            )}
          </Card>
        );
      })}
    </PhoneFrame>
  );
}
