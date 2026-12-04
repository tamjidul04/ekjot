// Person B · /ops · Ekjot team dashboard (desktop layout)
import { Card, Badge, Button, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { pct } from '../../lib/format.js';

export default function OpsDashboard() {
  const { batches, getGrower, advanceBatch, pilotMetrics } = useDemo();
  return (
    <div className="desktop-page stack">
      <div>
        <div className="eyebrow">Ekjot team</div>
        <h1>Batches and pilot scorecard</h1>
      </div>
      <Stub
        owner="Person B"
        title="Ops dashboard"
        todo={[
          'Batch table: crop, grower, booked/50 kg (KgProgress), AI fill chance, status Badge, pickup window.',
          'Actions per batch: if full → "Dispatch" (dispatchBatch) after a carrier quote is entered (setCarrierQuote / carrierQuoteTk); if open and AI fill chance is low → "Offer next batch or refund" (offerNextBatch); "Advance status" (advanceBatch) to step through harvested → labelled → ready.',
          'Pilot scorecard tiles from pilotMetrics (DEMO VALUES label): repeat purchase ≥ 50%, kg fulfilled ≥ 90% (SDG 12.3), farmer net Tk/kg vs local (SDG 2.3), contribution on the last 2 trips.',
          'Batch economics mini-panel: 20 orders × Tk 50 = Tk 1,000 vs direct costs.',
        ]}
      />
      <Card>
        {batches.map((b) => (
          <div key={b.id} className="row-between" style={{ padding: '6px 0' }}>
            <span>{b.emoji} {b.crop} · {getGrower(b.growerId)?.name} · {b.bookedKg}/{b.thresholdKg} kg</span>
            <span className="row"><Badge>{b.status}</Badge><Button variant="secondary" onClick={() => advanceBatch(b.id)}>Advance</Button></span>
          </div>
        ))}
      </Card>
      <p className="muted small">Repeat purchase (demo): {pct(pilotMetrics.repeatPurchasePct)}</p>
    </div>
  );
}
