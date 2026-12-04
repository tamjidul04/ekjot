// Person A · /buy/checkout/:id?kg=2.5 · Demo deposit
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PhoneFrame, Button, PriceBreakdown, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function Checkout() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { getBatch, reserveKg, PILOT } = useDemo();
  const batch = getBatch(id);
  const kg = Number(params.get('kg')) || PILOT.defaultShareKg;
  if (!batch) return <PhoneFrame title="Not found" back="/buy"><p>This batch does not exist.</p></PhoneFrame>;

  const confirm = () => {
    reserveKg(batch.id, kg, 'bkash');
    navigate('/buy/orders');
  };

  return (
    <PhoneFrame title="Confirm booking" back={`/buy/batch/${batch.id}`}>
      <Stub
        owner="Person A"
        title="Demo deposit"
        todo={[
          'Summary: crop, grower, kg, pickup window, PriceBreakdown.',
          'Choose bKash or Nagad from PAYMENT_METHODS (in data/mock.js) as two plain radio options. NO logos, NO phone/PIN/account fields.',
          'Line under the button: "Demo only. No money moves."',
          'On confirm: reserveKg(batch.id, kg, method), then a success state or navigate to /buy/orders.',
          'Refund terms line: the undelivered share is refunded if the harvest falls short.',
        ]}
      />
      <PriceBreakdown pricePerKg={batch.priceTkPerKg} kg={kg} feeTk={PILOT.feeTk} />
      <Button onClick={confirm} block>Confirm deposit (demo)</Button>
    </PhoneFrame>
  );
}
