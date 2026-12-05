import { useState } from 'react';
import { Badge, Button, Card, KgProgress } from '../../components';
import { kg, num, pct, tk } from '../../lib/format.js';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { cropDetails } from '../grower/cropDetails.js';
import './ops.css';

function DispatchForm({ batchId, activeQuote, activateQuote }) {
  const { carrierQuoteTk, setCarrierQuote, dispatchBatch } = useDemo();
  const { t } = useLang();
  const quoteValue = activeQuote ? carrierQuoteTk : '';
  const quote = Number(quoteValue);
  const canDispatch = Number.isFinite(quote) && quote > 0;
  const quoteId = `ops-quote-${batchId}`;

  function dispatch(event) {
    event.preventDefault();
    if (!canDispatch) return;
    dispatchBatch(batchId);
    setCarrierQuote('');
  }

  return (
    <form className="ops-dispatch" onSubmit={dispatch} noValidate>
      <label htmlFor={quoteId}>{t('Carrier quote (Tk)', 'পরিবহনের প্রস্তাবিত ভাড়া (টাকা)')}</label>
      <div className="ops-quote">
        <input
          id={quoteId}
          type="number"
          min="0.01"
          step="any"
          inputMode="decimal"
          value={quoteValue}
          onChange={(event) => {
            activateQuote(batchId);
            setCarrierQuote(event.target.value);
          }}
          required
        />
        <Button type="submit" disabled={!canDispatch}>{t('Dispatch', 'পাঠান')}</Button>
      </div>
      <div className="ops-carrier">
        <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
        <p>{t(
          `AI suggests: Bus parcel (${tk(6)}/kg), cheaper than courier for ${kg(50)}.`,
          `AI-এর পরামর্শ: বাস পার্সেল (${tk(6)}/কেজি), ${kg(50)} পাঠাতে কুরিয়ারের চেয়ে খরচ কম।`,
        )}</p>
      </div>
    </form>
  );
}

function BatchActions({ batch, quoteBatchId, activateQuote }) {
  const { growers, BATCH_STEPS, offerNextBatch, advanceBatch } = useDemo();
  const { t } = useLang();
  const [offeredForDemo, setOfferedForDemo] = useState(null);
  // The original grower record changes on Reset demo, clearing the confirmation.
  const demo = growers[0];

  if (batch.status === 'open' && batch.forecast.fillChancePct < 50) {
    if (offeredForDemo === demo) {
      return <span role="status"><Badge tone="ok">{t('Households notified', 'পরিবারগুলোকে জানানো হয়েছে')}</Badge></span>;
    }

    return (
      <Button variant="secondary" onClick={() => {
        offerNextBatch(batch.id);
        setOfferedForDemo(demo);
      }}>
        {t('Offer next batch / refund', 'পরের ব্যাচ বা টাকা ফেরতের প্রস্তাব দিন')}
      </Button>
    );
  }

  // Dispatch rule: an open batch waits for bookings; it becomes full only at 50 kg.
  if (batch.status === 'open') {
    return (
      <span className="muted small">
        {t(`Taking bookings until ${kg(batch.thresholdKg)}`, `${kg(batch.thresholdKg)} না হওয়া পর্যন্ত বুকিং চলছে`)}
      </span>
    );
  }

  if (batch.status === 'full' || batch.status === 'labelled') {
    return <DispatchForm batchId={batch.id} activeQuote={quoteBatchId === batch.id} activateQuote={activateQuote} />;
  }

  const stepIndex = BATCH_STEPS.findIndex((step) => step.key === batch.status);
  const readyIndex = BATCH_STEPS.findIndex((step) => step.key === 'ready');
  if (stepIndex < 0 || stepIndex >= readyIndex) return null;

  return (
    <Button variant="secondary" onClick={() => advanceBatch(batch.id)}>
      {t('Advance status', 'পরের ধাপে নিন')}
    </Button>
  );
}

function BatchTable() {
  const { batches, BATCH_STEPS, getGrower } = useDemo();
  const { t, tf } = useLang();
  const [quoteBatchId, setQuoteBatchId] = useState(null);

  return (
    <section aria-labelledby="ops-batches-title">
      <h2 id="ops-batches-title">{t('Batches', 'ব্যাচসমূহ')}</h2>
      <div className="ops-table-wrap" tabIndex={0} role="region" aria-labelledby="ops-batches-title">
        <table className="ops-table">
          <colgroup>
            <col className="ops-col-crop" />
            <col className="ops-col-booked" />
            <col className="ops-col-ai" />
            <col className="ops-col-status" />
            <col className="ops-col-pickup" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">{t('Crop and farmer', 'ফসল ও কৃষক')}</th>
              <th scope="col">{t('Booked', 'বুক হয়েছে')}</th>
              <th scope="col">{t('AI fill chance', 'ব্যাচ পূরণের AI অনুমান')}</th>
              <th scope="col">{t('Status', 'অবস্থা')}</th>
              <th scope="col">{t('Pickup window', 'সংগ্রহের সময়')}</th>
              <th scope="col">{t('Actions', 'করণীয়')}</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch) => {
              const grower = getGrower(batch.growerId);
              const status = BATCH_STEPS.find((step) => step.key === batch.status);
              return (
                <tr key={batch.id}>
                  <th scope="row">
                    <div className="ops-crop">
                      <span aria-hidden="true">{tf(batch, 'emoji')}</span>
                      <div>
                        {tf(cropDetails(batch, batches), 'crop')}
                        <div className="ops-farmer muted small">{tf(grower, 'name')}</div>
                      </div>
                    </div>
                  </th>
                  <td>
                    <strong>{pct(batch.bookedKg / batch.thresholdKg * 100)}</strong>
                    <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
                  </td>
                  <td>
                    <div className="ops-forecast">
                      <strong>{pct(batch.forecast.fillChancePct)}</strong>
                      <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
                    </div>
                  </td>
                  <td><Badge tone={batch.settled ? 'ok' : 'default'}>{tf(status, 'label')}</Badge></td>
                  <td>{tf(batch, 'pickupWindow')}</td>
                  <td><BatchActions batch={batch} quoteBatchId={quoteBatchId} activateQuote={setQuoteBatchId} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PilotScorecard() {
  const { pilotMetrics } = useDemo();
  const { t } = useLang();
  const {
    week,
    repeatPurchasePct,
    kgFulfilledPct,
    kgLostPct,
    farmerNetTkPerKg,
    localNetTkPerKg,
    contributionLastTripsTk,
  } = pilotMetrics;
  const trips = contributionLastTripsTk.slice(-2);
  const perKg = (value) => t(`${tk(value)}/kg`, `${tk(value)}/কেজি`);
  const metrics = [
    {
      key: 'repeat',
      label: t('Repeat purchase', 'আবার কেনা'),
      current: pct(repeatPurchasePct),
      target: `≥ ${pct(50)}`,
      pass: repeatPurchasePct >= 50,
    },
    {
      key: 'fulfilled',
      label: t('Reserved kg fulfilled', 'বুক করা ফসল সরবরাহ'),
      current: pct(kgFulfilledPct),
      target: `≥ ${pct(90)}`,
      note: t(`${pct(kgLostPct)} lost before pickup`, `সংগ্রহের আগে ${pct(kgLostPct)} নষ্ট হয়েছে`),
      sdg: t(`SDG ${num('12.3')}`, `SDG ${num('12.3')}`),
      pass: kgFulfilledPct >= 90,
    },
    {
      key: 'farmer',
      label: t('Farmer net per kg', 'প্রতি কেজিতে কৃষকের নিট আয়'),
      current: perKg(farmerNetTkPerKg),
      target: t('Match or exceed a comparable local sale', 'তুলনীয় স্থানীয় বিক্রির সমান বা বেশি'),
      note: t(`Comparable local net: ${perKg(localNetTkPerKg)}`, `তুলনীয় স্থানীয় বিক্রিতে নিট আয় ${perKg(localNetTkPerKg)}`),
      sdg: t(`SDG ${num('2.3')}`, `SDG ${num('2.3')}`),
      pass: farmerNetTkPerKg >= localNetTkPerKg,
    },
    {
      key: 'trips',
      label: t('Contribution on last two trips', 'শেষ দুই যাত্রায় খরচ বাদে আয়'),
      current: trips.map(tk).join(' · '),
      target: t('Positive on both trips', 'দুই যাত্রাতেই শূন্যের বেশি'),
      pass: trips.length === 2 && trips.every((trip) => trip > 0),
    },
  ];

  return (
    <section aria-labelledby="ops-pilot-title">
      <div className="ops-section-head">
        <h2 id="ops-pilot-title">{t('Pilot scorecard', 'পাইলটের ফলাফল')}</h2>
        <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
        <span className="muted small">{t(`Week ${num(week)}`, `সপ্তাহ ${num(week)}`)}</span>
      </div>
      <div className="ops-metrics">
        {metrics.map(({ key, label, current, target, note, sdg, pass }) => (
          <Card key={key} className="ops-metric">
            <h3>{label}</h3>
            <dl>
              <div>
                <dt>{t('Current', 'বর্তমান')}</dt>
                <dd className="ops-metric-value">{current}</dd>
              </div>
              <div>
                <dt>{t('Target', 'লক্ষ্য')}</dt>
                <dd>{target}</dd>
              </div>
            </dl>
            {note && <p className="muted small">{note}</p>}
            <div className="ops-metric-badges">
              <Badge tone={pass ? 'ok' : 'terra'}>
                {pass ? t('Pass', 'লক্ষ্য পূরণ') : t('Fail', 'লক্ষ্য পূরণ হয়নি')}
              </Badge>
              {sdg && <Badge>{sdg}</Badge>}
              <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function BatchEconomics() {
  const { PILOT } = useDemo();
  const { t } = useLang();
  const orderCount = PILOT.thresholdKg / PILOT.defaultShareKg;
  const feeTotal = orderCount * PILOT.feeTk;

  return (
    <section aria-labelledby="ops-economics-title">
      <div className="ops-section-head">
        <h2 id="ops-economics-title">{t('Batch economics', 'ব্যাচের আয় ও খরচ')}</h2>
        <Badge>{t('Illustrative', 'উদাহরণ')}</Badge>
      </div>
      <Card tone="tint" className="ops-economics">
        <div className="ops-fee">
          <span>{t('Order fees per full batch', 'পূর্ণ ব্যাচে অর্ডার ফি')}</span>
          <strong>{t(
            `${num(orderCount)} orders × ${tk(PILOT.feeTk)} = ${tk(feeTotal)}`,
            `${num(orderCount)} অর্ডার × ${tk(PILOT.feeTk)} = ${tk(feeTotal)}`,
          )}</strong>
        </div>
        <div className="ops-costs">
          {[800, 1000, 1200].map((cost) => {
            const contribution = feeTotal - cost;
            const sign = contribution < 0 ? '−' : contribution > 0 ? '+' : '';
            return (
              <dl key={cost} className="ops-cost">
                <div>
                  <dt>{t('Direct costs', 'সরাসরি খরচ')}</dt>
                  <dd>{tk(cost)}</dd>
                </div>
                <div>
                  <dt>{t('Contribution', 'খরচ বাদে আয়')}</dt>
                  <dd className={contribution < 0 ? 'ops-negative' : ''}>{sign}{tk(Math.abs(contribution))}</dd>
                </div>
              </dl>
            );
          })}
        </div>
        <p>{t(
          `Paths to a positive batch (to be tested): mixed-crop baskets per order, ${kg(100)} batches, B2B orders, empty return trucks.`,
          `আয় বাড়ানোর জন্য পরীক্ষা করা হবে: প্রতি অর্ডারে নানা ফসলের ঝুড়ি, ${kg(100)}-এর ব্যাচ, ব্যবসাপ্রতিষ্ঠানের অর্ডার ও ফেরার পথে খালি ট্রাক।`,
        )}</p>
      </Card>
    </section>
  );
}

export default function OpsDashboard() {
  const { t } = useLang();

  return (
    <div className="desktop-page ops-dashboard">
      <h1>{t('Ekjot team dashboard', 'একজোট টিম ড্যাশবোর্ড')}</h1>
      <BatchTable />
      <PilotScorecard />
      <BatchEconomics />
    </div>
  );
}
