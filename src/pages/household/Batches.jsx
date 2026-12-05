// Person A · /buy · Open batches
import { Link } from 'react-router-dom';
import { PhoneFrame, Card, KgProgress, Badge } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { tk, pct, num } from '../../lib/format.js';
import './household.css';

export default function Batches() {
  const { batches, orders, getGrower, getPickupPoint, PILOT } = useDemo();
  const { t, tf } = useLang();
  const open = batches.filter((b) => b.status === 'open' || b.status === 'full');

  return (
    <PhoneFrame title={t('Open batches', 'খোলা ব্যাচ')} wide>
      <div className="hh-head">
        <p>{t('Book a share before harvest.', 'ফসল তোলার আগেই নিজের ভাগ বুক করুন।')} {tf(getPickupPoint('pp1'), 'name')}</p>
        <Link to="/buy/orders" className="hh-link">{t(`My orders (${orders.length})`, `আমার অর্ডার (${num(orders.length)})`)} ›</Link>
      </div>

      {open.length === 0 && <p className="hh-empty">{t('No open batches right now.', 'এখন কোনো খোলা ব্যাচ নেই।')}</p>}

      <div className="hh-list hh-list-batches">
      {open.map((b) => {
        const grower = getGrower(b.growerId);
        return (
          <Card key={b.id} to={`/buy/batch/${b.id}`} className="hh-batch">
            <div className="hh-batch-top">
              <div>
                <div className="hh-crop">{b.emoji} {tf(b, 'crop')}</div>
                <div className="hh-sub">{t('Grown by', 'চাষি:')} {tf(grower, 'name')} · {tf(grower, 'village')}</div>
              </div>
              {b.status === 'full' && <Badge tone="ok">{t('Batch full', 'ব্যাচ পূর্ণ')}</Badge>}
            </div>
            <dl className="hh-facts">
              <div><dt>{t('Harvest', 'ফসল তোলা')}</dt><dd>{tf(b, 'harvestWindow')}</dd></div>
              <div><dt>{t('Price', 'দাম')}</dt><dd>{tk(b.priceTkPerKg)}/{t('kg', 'কেজি')}</dd></div>
              <div><dt>{t('Pickup', 'পিকআপ')}</dt><dd>{tf(b, 'pickupWindow')}</dd></div>
              <div><dt>{t('Fee', 'ফি')}</dt><dd>{t(`${tk(PILOT.feeTk)} per order`, `প্রতি অর্ডারে ${tk(PILOT.feeTk)}`)}</dd></div>
            </dl>
            <KgProgress booked={b.bookedKg} threshold={b.thresholdKg} />
            {b.status === 'open' && (
              <div className="hh-ai-line">
                <span>{t(<>AI: <strong>{pct(b.forecast.fillChancePct)}</strong> likely to fill</>,
                         <>AI: পূর্ণ হওয়ার সম্ভাবনা <strong>{pct(b.forecast.fillChancePct)}</strong></>)}</span>
                <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
              </div>
            )}
          </Card>
        );
      })}
      </div>
    </PhoneFrame>
  );
}
