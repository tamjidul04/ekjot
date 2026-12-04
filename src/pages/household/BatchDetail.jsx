// Person A · /buy/batch/:id · Batch detail + choose quantity
import { useParams } from 'react-router-dom';
import { PhoneFrame, AiForecastCard, Button, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function BatchDetail() {
  const { id } = useParams();
  const { getBatch } = useDemo();
  const batch = getBatch(id);
  if (!batch) return <PhoneFrame title="Not found" back="/buy"><p>This batch does not exist.</p></PhoneFrame>;
  return (
    <PhoneFrame title={batch.crop} back="/buy">
      <Stub
        owner="Person A"
        title="Batch detail"
        todo={[
          'Grower card: name, village, "listed by leader" if growers.listedBy === "leader".',
          'AiForecastCard with forecast + farmerHarvestEstimate (already placed below).',
          'Quantity picker: PILOT.minShareKg to maxShareKg in stepKg steps, default 2.5 kg.',
          'PriceBreakdown for the chosen kg. Pickup point (getPickupPoint) and pickupWindow.',
          'The 3 dispatch rules: below 50 kg, at 50 kg, harvest falls short.',
          'Continue button to /buy/checkout/:id?kg=2.5 (pass kg in the query string).',
        ]}
      />
      <AiForecastCard forecast={batch.forecast} farmerEstimate={batch.farmerHarvestEstimate} />
      <Button to={`/buy/checkout/${batch.id}?kg=2.5`} block>Reserve 2.5 kg</Button>
    </PhoneFrame>
  );
}
