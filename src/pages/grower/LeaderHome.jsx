import { Badge, Button, Card, KgProgress, PhoneFrame } from '../../components';
import { kg, num, shortDate } from '../../lib/format.js';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { cropDetails } from './cropDetails.js';
import './grower.css';

export default function LeaderHome() {
  const { batches, BATCH_STEPS, getGrower, leader } = useDemo();
  const { t, tf } = useLang();
  const openListings = batches.filter((batch) => batch.status === 'open').length;
  const totalBooked = batches.reduce((sum, batch) => sum + batch.bookedKg, 0);

  return (
    <PhoneFrame title={t('Crop listings', 'ফসলের তালিকা')} wide>
      <Card className="gr-leader">
        <div>
          <div className="eyebrow">{tf(leader, 'role')}</div>
          <h2>{tf(leader, 'name')}</h2>
          <p className="gr-flush muted">{tf(leader, 'collectionPoint')}</p>
        </div>
        <Button to="/grow/new">{t('+ List a crop', '+ ফসল তালিকাভুক্ত করুন')}</Button>
      </Card>
      <dl className="gr-summary">
        <div>
          <dt>{t('Open listings', 'খোলা তালিকা')}</dt>
          <dd>{num(openListings)}</dd>
        </div>
        <div>
          <dt>{t('Total booked', 'মোট বুক হয়েছে')}</dt>
          <dd>{kg(totalBooked)}</dd>
        </div>
      </dl>
      <div className="gr-listings">
        {batches.map((batch) => {
          const grower = getGrower(batch.growerId);
          const status = BATCH_STEPS.find((step) => step.key === batch.status);
          return (
            <Card key={batch.id} to={`/grow/listing/${batch.id}`} className="gr-listing">
              <div className="gr-listing-title">
                <span className="gr-crop-icon" aria-hidden="true">{tf(batch, 'emoji')}</span>
                <div>
                  <h3>{tf(cropDetails(batch, batches), 'crop')}</h3>
                  <p className="gr-flush muted small">{tf(grower, 'name')}</p>
                </div>
              </div>
              <div className="gr-listing-badges">
                <Badge tone={batch.settled ? 'ok' : 'default'}>{tf(status, 'label')}</Badge>
                {grower?.listedBy === 'leader' && (
                  <Badge tone="dark">
                    {grower.phone === 'none'
                      ? t('No phone · listed by leader', 'ফোন নেই · লিডার তালিকাভুক্ত করেছেন')
                      : t('Feature phone · listed by leader', 'ফিচার ফোন · লিডার তালিকাভুক্ত করেছেন')}
                  </Badge>
                )}
              </div>
              <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
              <div className="gr-listing-forecast">
                <span className="small">
                  {t('AI harvest date', 'AI অনুযায়ী ফসল তোলার তারিখ')}{' '}
                  <strong>{shortDate(batch.forecast.harvestDate)}</strong>
                </span>
                <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </PhoneFrame>
  );
}
