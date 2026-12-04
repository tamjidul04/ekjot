// Person A · /buy/checkout/:id?kg=2.5 · Demo deposit
import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { PhoneFrame, Button, Card, KgProgress, PriceBreakdown } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { PAYMENT_METHODS } from '../../data/mock.js';
import { kg as fmtKg } from '../../lib/format.js';
import './household.css';

export default function Checkout() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { getBatch, getGrower, getPickupPoint, reserveKg, PILOT } = useDemo();
  const { t, tf } = useLang();
  const [method, setMethod] = useState(PAYMENT_METHODS[0].key);
  const [booked, setBooked] = useState(false);
  const batch = getBatch(id);

  // Keep the share inside the pilot limits, in 0.5 kg steps, even if the URL is edited.
  const asked = Number(params.get('kg'));
  const kg = Number.isFinite(asked) && asked > 0
    ? Math.min(PILOT.maxShareKg, Math.max(PILOT.minShareKg, Math.round(asked / PILOT.stepKg) * PILOT.stepKg))
    : PILOT.defaultShareKg;

  if (!batch) {
    return <PhoneFrame title={t('Not found', 'পাওয়া যায়নি')} back="/buy"><p>{t('This batch does not exist.', 'এই ব্যাচটি নেই।')}</p></PhoneFrame>;
  }
  const grower = getGrower(batch.growerId);
  const growerName = tf(grower, 'name');
  const point = getPickupPoint(batch.pickupPointId);
  const crop = tf(batch, 'crop');

  if (booked) {
    return (
      <PhoneFrame title={t('Booked', 'বুক হয়েছে')}>
        <div className="hh-success">
          <div className="hh-check" aria-hidden="true">✓</div>
          <h2>{t(`Booked ${fmtKg(kg)} from ${growerName}`, `${growerName}-এর কাছ থেকে ${fmtKg(kg)} বুক হয়েছে`)}</h2>
          <p className="muted small" style={{ margin: 0 }}>
            {t(`${crop} · pickup ${tf(batch, 'pickupWindow')} at ${tf(point, 'name')}`,
               `${crop} · পিকআপ ${tf(batch, 'pickupWindow')}, ${tf(point, 'name')}`)}
          </p>
          <Card>
            <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
          </Card>
          <p className="hh-note">
            {t('We’ll text you when the batch is full and again when it’s ready to collect.',
               'ব্যাচ পূর্ণ হলে আর সংগ্রহের জন্য প্রস্তুত হলে আমরা আপনাকে SMS পাঠাব।')}
          </p>
          <Button to="/buy/orders" block>{t('See my orders', 'আমার অর্ডার দেখুন')}</Button>
          <Button to="/buy" variant="secondary" block>{t('Browse more batches', 'আরও ব্যাচ দেখুন')}</Button>
        </div>
      </PhoneFrame>
    );
  }

  if (batch.status !== 'open') {
    return (
      <PhoneFrame title={t('Booking closed', 'বুকিং বন্ধ')} back={`/buy/batch/${batch.id}`}>
        <p>{t('This batch is no longer taking bookings.', 'এই ব্যাচে আর বুকিং নেওয়া হচ্ছে না।')}</p>
        <Button to="/buy" block>{t('See open batches', 'খোলা ব্যাচ দেখুন')}</Button>
      </PhoneFrame>
    );
  }

  const confirm = () => {
    reserveKg(batch.id, kg, method);
    setBooked(true);
  };

  return (
    <PhoneFrame title={t('Confirm booking', 'বুকিং নিশ্চিত করুন')} back={`/buy/batch/${batch.id}`}>
      <Card>
        <dl className="hh-summary">
          <dt>{t('Crop', 'ফসল')}</dt><dd>{batch.emoji} {crop}</dd>
          <dt>{t('Grower', 'কৃষক')}</dt><dd>{growerName}</dd>
          <dt>{t('Your share', 'আপনার ভাগ')}</dt><dd>{fmtKg(kg)}</dd>
          <dt>{t('Pickup', 'পিকআপ')}</dt><dd>{tf(batch, 'pickupWindow')}</dd>
        </dl>
        <hr className="divider" />
        <PriceBreakdown pricePerKg={batch.priceTkPerKg} kg={kg} feeTk={PILOT.feeTk} />
      </Card>

      <fieldset className="hh-pay">
        <legend>{t('Pay the deposit with', 'যেভাবে ডিপোজিট দেবেন')}</legend>
        {PAYMENT_METHODS.map((m) => (
          <label key={m.key} className="hh-option">
            <input type="radio" name="method" value={m.key} checked={method === m.key} onChange={() => setMethod(m.key)} />
            {tf(m, 'label')}
          </label>
        ))}
      </fieldset>

      <Button onClick={confirm} block>{t('Confirm deposit (demo)', 'ডিপোজিট নিশ্চিত করুন (ডেমো)')}</Button>
      <p className="hh-note">
        {t(
          <><strong>Demo only. No money moves.</strong> If the harvest falls short, the undelivered share is refunded.
            If the batch stays below 50 kg, you choose the next batch or a full refund.</>,
          <><strong>শুধু ডেমো। কোনো টাকা লেনদেন হয় না।</strong> ফসল কম হলে না-পাওয়া অংশের টাকা ফেরত দেওয়া হয়।
            ব্যাচ ৫০ কেজির নিচে থাকলে আপনি পরের ব্যাচ বা পুরো টাকা ফেরত বেছে নেবেন।</>,
        )}
      </p>
    </PhoneFrame>
  );
}
