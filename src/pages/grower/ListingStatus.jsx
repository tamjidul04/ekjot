import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { AiForecastCard, Badge, Card, KgProgress, PhoneFrame, StatusTimeline } from '../../components';
import { kg, num, shortDate } from '../../lib/format.js';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { cropDetails } from './cropDetails.js';
import './grower.css';

function HarvestChecklist({ grower }) {
  const { t } = useLang();
  const [selection, setSelection] = useState(null);
  // Reset demo replaces the grower object and clears this local checklist.
  const checkedItems = selection && selection.grower === grower ? selection.items : [];
  const steps = [
    { id: 'weigh', label: t('Weigh', 'ওজন করুন') },
    { id: 'grade', label: t('Grade', 'মান অনুযায়ী বাছাই করুন') },
    { id: 'print', label: t('Print QR label', 'QR লেবেল ছাপান') },
  ];

  return (
    <Card>
      <fieldset className="gr-checklist">
        <legend>{t('Harvest-day checklist', 'ফসল তোলার দিনের করণীয়')}</legend>
        {steps.map(({ id, label }) => (
          <label key={id} className="gr-checklist-item">
            <input
              type="checkbox"
              checked={checkedItems.includes(id)}
              onChange={(event) => setSelection({
                grower,
                items: event.target.checked
                  ? [...checkedItems, id]
                  : checkedItems.filter((item) => item !== id),
              })}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
    </Card>
  );
}

function HarvestLabel({ batch, crop, grower }) {
  const { getPickupPoint } = useDemo();
  const { t, tf } = useLang();
  const pickupPoint = getPickupPoint(batch.pickupPointId);
  const weight = batch.deliveredKg ?? batch.listedKg ?? batch.bookedKg;
  let weightLabel = t('Booked weight', 'বুক করা ওজন');
  if (batch.deliveredKg != null) {
    weightLabel = t('Delivered weight', 'সরবরাহ করা ওজন');
  } else if (batch.listedKg != null) {
    weightLabel = t('Listed weight', 'তালিকায় দেওয়া ওজন');
  }

  return (
    <section className="gr-qr-label" aria-labelledby="gr-label-title">
      <h2 id="gr-label-title">{t('QR label preview', 'QR লেবেলের নমুনা')}</h2>
      <div className="gr-qr-content">
        <QRCodeSVG
          value={batch.id}
          size={112}
          marginSize={2}
          title={t('Batch QR code', 'ব্যাচের QR কোড')}
        />
        <div>
          <h3>{crop}</h3>
          <dl>
            <div>
              <dt>{t('Farmer', 'কৃষক')}</dt>
              <dd>{tf(grower, 'name')}</dd>
            </div>
            <div>
              <dt>{t('Estimated harvest date', 'ফসল তোলার সম্ভাব্য তারিখ')}</dt>
              <dd>{shortDate(batch.farmerHarvestEstimate)}</dd>
            </div>
            <div>
              <dt>{t('Buying group', 'ক্রেতাদের দল')}</dt>
              <dd>{tf(pickupPoint, 'name')}</dd>
            </div>
            <div>
              <dt>{weightLabel}</dt>
              <dd>{kg(weight)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default function ListingStatus() {
  const { id } = useParams();
  const { batches, getBatch, getGrower, PILOT } = useDemo();
  const { t, tf } = useLang();
  const batch = getBatch(id);

  if (!batch) {
    return (
      <PhoneFrame title={t('Listing unavailable', 'তালিকাটি পাওয়া যায়নি')} back="/grow">
        <Card><p className="gr-flush">{t('Choose a crop from the listings.', 'তালিকা থেকে একটি ফসল বেছে নিন।')}</p></Card>
      </PhoneFrame>
    );
  }

  const grower = getGrower(batch.growerId);
  const farmerName = tf(grower, 'name');
  const crop = tf(cropDetails(batch, batches), 'crop');
  const households = Math.round(batch.bookedKg / PILOT.defaultShareKg);

  return (
    <PhoneFrame title={crop} back="/grow">
      <div className="gr-details">
        <div className="stack">
          <Card>
            <h2>{t('Booking progress', 'বুকিংয়ের অগ্রগতি')}</h2>
            <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
            <p className="gr-households muted small">
              {t(
                `About ${num(households)} ${households === 1 ? 'household' : 'households'}`,
                `প্রায় ${num(households)}টি পরিবার`,
              )}
            </p>
          </Card>
          <AiForecastCard
            forecast={batch.forecast}
            farmerEstimate={batch.farmerHarvestEstimate}
            thresholdKg={batch.thresholdKg}
          />
          <HarvestChecklist key={batch.id} grower={grower} />
        </div>
        <div className="stack">
          <HarvestLabel batch={batch} crop={crop} grower={grower} />
          <Card tone="tint">
            <div className="gr-settlement">
              <h2 className="gr-flush">{t('Farmer settlement', 'কৃষকের পাওনা')}</h2>
              {batch.settled && <Badge tone="ok">{t('Paid', 'পরিশোধ হয়েছে')}</Badge>}
            </div>
            {!batch.settled && (
              <p className="gr-flush">{t(
                `${farmerName} is paid after households confirm pickup.`,
                `পরিবারগুলো ফসল পাওয়ার কথা নিশ্চিত করলে টাকা পাবেন ${farmerName}।`,
              )}</p>
            )}
          </Card>
          <Card>
            <h2>{t('Batch status', 'ব্যাচের অবস্থা')}</h2>
            <StatusTimeline status={batch.status} />
          </Card>
        </div>
      </div>
    </PhoneFrame>
  );
}
