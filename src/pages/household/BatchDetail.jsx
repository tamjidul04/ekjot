// Person A · /buy/batch/:id · Batch detail + choose quantity
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PhoneFrame, AiForecastCard, Button, Card, Badge, KgProgress, PriceBreakdown } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { kg as fmtKg, tk, num } from '../../lib/format.js';
import './household.css';

export default function BatchDetail() {
  const { id } = useParams();
  const { getBatch, getGrower, getPickupPoint, PILOT } = useDemo();
  const { t, tf } = useLang();
  const [share, setShare] = useState(PILOT.defaultShareKg);
  const batch = getBatch(id);
  if (!batch) {
    return <PhoneFrame title={t('Not found', 'পাওয়া যায়নি')} back="/buy"><p>{t('This batch does not exist.', 'এই ব্যাচটি নেই।')}</p></PhoneFrame>;
  }

  const grower = getGrower(batch.growerId);
  const growerName = tf(grower, 'name');
  const point = getPickupPoint(batch.pickupPointId);
  const isOpen = batch.status === 'open';
  const households = Math.round(batch.bookedKg / PILOT.defaultShareKg);
  const step = (dir) =>
    setShare((s) => Math.min(PILOT.maxShareKg, Math.max(PILOT.minShareKg, s + dir * PILOT.stepKg)));

  return (
    <PhoneFrame title={`${batch.emoji} ${tf(batch, 'crop')}`} back="/buy" wide>
      <div className="hh-cols">
      <div className="hh-col">
      <Card className="hh-grower">
        <div className="hh-avatar" aria-hidden="true">{growerName?.[0]}</div>
        <div>
          <strong>{growerName}</strong>
          <div className="hh-sub">{tf(grower, 'village')} · {t('harvest', 'ফসল তোলা')} {tf(batch, 'harvestWindow')}</div>
          {grower?.listedBy === 'leader' && <Badge>{t('Listed by grower leader', 'গ্রোয়ার লিডারের মাধ্যমে লিস্ট করা')}</Badge>}
        </div>
      </Card>

      <div>
        <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
        <p className="hh-sub" style={{ margin: '4px 0 0' }}>
          {t(`About ${households} households have booked.`, `প্রায় ${num(households)}টি পরিবার বুক করেছে।`)}
        </p>
      </div>

      <AiForecastCard forecast={batch.forecast} farmerEstimate={batch.farmerHarvestEstimate} />

      <Card tone="tint">
        <p className="hh-section-title">{t('Pickup', 'পিকআপ')}</p>
        <strong>{tf(point, 'name')}</strong>
        <div className="hh-sub">{tf(point, 'spot')} · {tf(batch, 'pickupWindow')}</div>
      </Card>

      <Card>
        <p className="hh-section-title">{t('If the batch…', 'ব্যাচ যদি…')}</p>
        <ul className="hh-rules">
          <li>{t(<><strong>stays below 50 kg:</strong> you choose the next batch or a full refund.</>,
                 <><strong>৫০ কেজির নিচে থাকে:</strong> আপনি পরের ব্যাচ বা পুরো টাকা ফেরত বেছে নেবেন।</>)}</li>
          <li>{t(<><strong>reaches 50 kg:</strong> a carrier is confirmed, then it is dispatched.</>,
                 <><strong>৫০ কেজিতে পৌঁছায়:</strong> পরিবহন নিশ্চিত করে পাঠানো হয়।</>)}</li>
          <li>{t(<><strong>harvest falls short:</strong> your weight is revised and the difference refunded.</>,
                 <><strong>ফসল কম হয়:</strong> আপনার ওজন সংশোধন করে বাকি টাকা ফেরত দেওয়া হয়।</>)}</li>
        </ul>
      </Card>
      </div>

      <div className="hh-col hh-side">
      <Card>
        <p className="hh-section-title">{t('Your share', 'আপনার ভাগ')}</p>
        <div className="hh-stepper">
          <button type="button" onClick={() => step(-1)} disabled={share <= PILOT.minShareKg} aria-label={t('Less', 'কম')}>−</button>
          <output aria-live="polite">{fmtKg(share)}</output>
          <button type="button" onClick={() => step(1)} disabled={share >= PILOT.maxShareKg} aria-label={t('More', 'বেশি')}>+</button>
        </div>
        <hr className="divider" />
        <PriceBreakdown pricePerKg={batch.priceTkPerKg} kg={share} feeTk={PILOT.feeTk} />
        <p className="hh-fee-note">
          {t(
            <><strong>What the {tk(PILOT.feeTk)} fee covers:</strong> one shared trip from the farm to your building,
              grading and QR labels, and the pickup point. The full produce price goes to {growerName}.</>,
            <><strong>{tk(PILOT.feeTk)} ফি-তে যা থাকে:</strong> খামার থেকে আপনার ভবন পর্যন্ত একসাথে একটি ট্রিপ,
              বাছাই ও QR লেবেল, আর পিকআপ পয়েন্ট। ফসলের পুরো দাম পান {growerName}।</>,
          )}
        </p>
      </Card>

      {isOpen ? (
        <Button to={`/buy/checkout/${batch.id}?kg=${share}`} block>{t(`Reserve ${fmtKg(share)}`, `${fmtKg(share)} রিজার্ভ করুন`)}</Button>
      ) : (
        <Button block disabled>{t('Booking closed for this batch', 'এই ব্যাচের বুকিং বন্ধ')}</Button>
      )}
      </div>
      </div>
    </PhoneFrame>
  );
}
