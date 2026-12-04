// Person B · /grow/listing/:id · Listing status, harvest checklist, QR label
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { PhoneFrame, KgProgress, StatusTimeline, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function ListingStatus() {
  const { id } = useParams();
  const { getBatch, getGrower } = useDemo();
  const batch = getBatch(id);
  if (!batch) return <PhoneFrame title="Not found" back="/grow"><p>This listing does not exist.</p></PhoneFrame>;
  const grower = getGrower(batch.growerId);
  return (
    <PhoneFrame title={batch.crop} back="/grow">
      <Stub
        owner="Person B"
        title="Listing status"
        todo={[
          'KgProgress + number of households booked (ordersForBatch is only "your" orders, so show bookedKg / 2.5 as an estimate).',
          'Harvest-day checklist: weigh, grade, QR label (checkboxes, local state only).',
          'QR label preview card: grower name, harvest date, buying group (pickup point), QR of the batch id.',
          'Settlement: "Payment to Rakib after pickup is confirmed". Show "Paid" when batch.settled.',
          'StatusTimeline for the batch.',
        ]}
      />
      <KgProgress booked={batch.bookedKg} threshold={batch.thresholdKg} />
      <QRCodeSVG value={`EKJOT|${batch.id}|${grower?.name}|${batch.forecast.harvestDate}|pp1`} size={120} />
      <StatusTimeline status={batch.status} />
    </PhoneFrame>
  );
}
