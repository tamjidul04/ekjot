// Person A · /buy/pickup/:orderId · SMS + QR + confirm receipt
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { PhoneFrame, Button, Card } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';
import { useLang } from '../../state/LangContext.jsx';
import { kg as fmtKg } from '../../lib/format.js';
import './household.css';

export default function Pickup() {
  const { orderId } = useParams();
  const { getOrder, getBatch, getGrower, getPickupPoint, confirmReceipt } = useDemo();
  const { t, tf, lang } = useLang();
  const order = getOrder(orderId);
  if (!order) {
    return <PhoneFrame title={t('Not found', 'পাওয়া যায়নি')} back="/buy/orders"><p>{t('This order does not exist.', 'এই অর্ডারটি নেই।')}</p></PhoneFrame>;
  }

  const batch = getBatch(order.batchId);
  const growerName = tf(getGrower(batch?.growerId), 'name');
  const point = getPickupPoint(batch?.pickupPointId);
  const amount = fmtKg(order.deliveredKg ?? order.kg);
  const ready = batch?.status === 'ready' || batch?.status === 'collected';
  // English reads better in lower case mid-sentence; Bangla has no case.
  const crop = lang === 'bn' ? tf(batch, 'crop') : batch?.crop.toLowerCase();
  const spot = lang === 'bn' ? tf(point, 'spot') : point?.spot.toLowerCase();

  return (
    <PhoneFrame title={t('Pickup', 'পিকআপ')} back="/buy/orders">
      {ready ? (
        <div className="hh-sms" aria-label={t('SMS preview', 'SMS নমুনা')}>
          <div className="hh-sms-from">{t('SMS from Ekjot', 'একজোট থেকে SMS')}</div>
          {t(
            `Ekjot: your ${amount} ${crop} from ${growerName} is ready at ${point?.name}, ${spot}, ${batch.pickupWindow}. Code ${order.pickupCode}.`,
            `একজোট: ${growerName}-এর ${amount} ${crop} ${tf(point, 'name')}, ${spot}-এ প্রস্তুত। সময়: ${tf(batch, 'pickupWindow')}। কোড ${order.pickupCode}।`,
          )}
        </div>
      ) : (
        <div className="hh-notice hh-notice-gold">
          <p>{t('This batch isn’t ready yet. You’ll get an SMS with this code when it is.',
                'এই ব্যাচ এখনো প্রস্তুত নয়। প্রস্তুত হলে এই কোডসহ SMS পাবেন।')}</p>
        </div>
      )}

      <Card className="hh-qr">
        <QRCodeSVG value={order.pickupCode} size={220} />
        <span className="hh-code">{order.pickupCode}</span>
        <span className="hh-sub">{t(`Show this at ${spot} · ${amount} ${crop}`, `${spot}-এ এটি দেখান · ${amount} ${crop}`)}</span>
      </Card>

      {order.collected ? (
        <div className="hh-notice hh-notice-ok">
          <p><strong>{t(`Received. ${growerName} has been paid.`, `গ্রহণ নিশ্চিত হয়েছে। ${growerName} টাকা পেয়েছেন।`)}</strong></p>
          <p>{t('Ekjot pays the farmer once households confirm pickup.', 'পরিবারগুলো পিকআপ নিশ্চিত করলে একজোট কৃষককে টাকা দেয়।')}</p>
        </div>
      ) : (
        <>
          <Button onClick={() => confirmReceipt(order.id)} block disabled={!ready}>{t('Confirm receipt', 'পেয়েছি, নিশ্চিত করুন')}</Button>
          <p className="hh-note">{t(`Confirming tells Ekjot to pay ${growerName} for this batch.`, `নিশ্চিত করলে একজোট এই ব্যাচের জন্য ${growerName}-কে টাকা দেবে।`)}</p>
        </>
      )}
      <Button to="/buy/orders" variant="secondary" block>{t('Back to my orders', 'আমার অর্ডারে ফিরুন')}</Button>
    </PhoneFrame>
  );
}
