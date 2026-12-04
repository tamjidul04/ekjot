// Person A · /buy/orders · My orders + status
import { PhoneFrame, Card, Badge, Button, StatusTimeline } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { kg as fmtKg, tk } from '../../lib/format.js';
import './household.css';

function StatusBadge({ order, batch }) {
  const { BATCH_STEPS } = useDemo();
  const { t, tf } = useLang();
  if (order.collected) return <Badge tone="ok">{t('Collected · farmer paid', 'সংগ্রহ হয়েছে · কৃষক টাকা পেয়েছেন')}</Badge>;
  if (order.choice === 'refund') return <Badge tone="terra">{t('Refunded', 'টাকা ফেরত')}</Badge>;
  if (order.choice === 'next') return <Badge>{t('Moved to next batch', 'পরের ব্যাচে সরানো হয়েছে')}</Badge>;
  if (batch.status === 'ready') return <Badge tone="ok">{t('Ready for pickup', 'পিকআপের জন্য প্রস্তুত')}</Badge>;
  if (batch.underfilled && batch.status === 'open') return <Badge tone="terra">{t('Below 50 kg', '৫০ কেজির নিচে')}</Badge>;
  const step = BATCH_STEPS.find((s) => s.key === batch.status);
  return <Badge tone={batch.status === 'open' ? 'gold' : 'default'}>{step ? tf(step, 'label') : batch.status}</Badge>;
}

export default function MyOrders() {
  const { orders, getBatch, getGrower, chooseUnderfillOption, PILOT } = useDemo();
  const { t, tf } = useLang();
  const newestFirst = [...orders].reverse();

  return (
    <PhoneFrame title={t('My orders', 'আমার অর্ডার')} back="/buy" wide>
      {orders.length === 0 && (
        <>
          <p className="hh-empty">{t('No bookings yet.', 'এখনো কোনো বুকিং নেই।')}</p>
          <Button to="/buy" block>{t('See open batches', 'খোলা ব্যাচ দেখুন')}</Button>
        </>
      )}

      <div className="hh-list hh-list-orders">
      {newestFirst.map((o) => {
        const b = getBatch(o.batchId);
        if (!b) return null;
        const growerName = tf(getGrower(b.growerId), 'name');
        const underfilled = b.underfilled && b.status === 'open';
        const deposit = o.kg * b.priceTkPerKg + PILOT.feeTk;
        const short = o.deliveredKg != null && o.deliveredKg < o.kg;
        const shortRefund = short ? (o.kg - o.deliveredKg) * b.priceTkPerKg : 0;

        return (
          <Card key={o.id} className="hh-order">
            <div className="hh-batch-top">
              <div>
                <div className="hh-crop">{b.emoji} {tf(b, 'crop')}</div>
                <div className="hh-sub">
                  {t(`${fmtKg(o.kg)} from ${growerName} · code `, `${growerName}-এর কাছ থেকে ${fmtKg(o.kg)} · কোড `)}
                  <span className="hh-code">{o.pickupCode}</span>
                </div>
              </div>
              <StatusBadge order={o} batch={b} />
            </div>

            {underfilled && !o.choice && (
              <div className="hh-notice hh-notice-terra">
                <p>{t(<><strong>This batch is below 50 kg.</strong> It won’t ship as planned. What would you like?</>,
                      <><strong>এই ব্যাচ ৫০ কেজির নিচে।</strong> পরিকল্পনামতো পাঠানো যাবে না। আপনি কী চান?</>)}</p>
                <div className="hh-two">
                  <Button variant="secondary" onClick={() => chooseUnderfillOption(o.id, 'next')}>{t('Move to next batch', 'পরের ব্যাচে নিন')}</Button>
                  <Button variant="danger" onClick={() => chooseUnderfillOption(o.id, 'refund')}>{t('Refund me', 'টাকা ফেরত দিন')}</Button>
                </div>
              </div>
            )}
            {o.choice === 'next' && (
              <div className="hh-notice hh-notice-ok">
                <p>{t(`Your ${fmtKg(o.kg)} moves to ${growerName}’s next batch. Your deposit carries over.`,
                      `আপনার ${fmtKg(o.kg)} ${growerName}-এর পরের ব্যাচে যাবে। ডিপোজিট সেখানেই থাকবে।`)}</p>
              </div>
            )}
            {o.choice === 'refund' && (
              <div className="hh-notice hh-notice-ok">
                <p>{t(`Full deposit of ${tk(deposit)} refunded (demo).`, `পুরো ডিপোজিট ${tk(deposit)} ফেরত দেওয়া হয়েছে (ডেমো)।`)}</p>
              </div>
            )}

            {short && (
              <div className="hh-notice hh-notice-gold">
                <p>{t(`Harvest came in short. Revised to ${fmtKg(o.deliveredKg)} · ${tk(shortRefund)} refunded.`,
                      `ফসল কম হয়েছে। ওজন সংশোধন করে ${fmtKg(o.deliveredKg)} · ${tk(shortRefund)} ফেরত।`)}</p>
              </div>
            )}

            {b.status === 'ready' && !o.collected && (
              <Button to={`/buy/pickup/${o.id}`} block>{t('Show pickup code', 'পিকআপ কোড দেখুন')}</Button>
            )}

            {o.choice !== 'refund' && (
              <details className="hh-details">
                <summary>{t('Batch progress', 'ব্যাচের অগ্রগতি')}</summary>
                <StatusTimeline status={b.status} />
              </details>
            )}
          </Card>
        );
      })}
      </div>
    </PhoneFrame>
  );
}
