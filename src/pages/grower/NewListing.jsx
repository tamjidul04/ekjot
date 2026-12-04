// Person B · /grow/new · List a crop (+ AI forecast result)
import { useState } from 'react';
import { PhoneFrame, Button, AiForecastCard, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function NewListing() {
  const { growers, addListing, getBatch } = useDemo();
  const [createdId, setCreatedId] = useState(null);
  const created = createdId ? getBatch(createdId) : null;

  const submitExample = () =>
    setCreatedId(addListing({ growerId: 'g2', crop: 'Eggplant', kg: 60, farmerHarvestEstimate: '2026-12-20', priceTkPerKg: 50 }));

  return (
    <PhoneFrame title="List a crop" back="/grow">
      <Stub
        owner="Person B"
        title="New listing form"
        todo={[
          'Form: farmer (select from growers, or "+ add farmer" with name and phone type: feature phone / none, using addGrower), crop, kg available, price per kg, farmer’s own harvest estimate (date).',
          'Submit: addListing({...}) returns the new batch id. Show a result screen.',
          'Result: AiForecastCard comparing the AI date with the farmer’s date and the fill chance, plus "Farmer confirms final date" and a link to /grow/listing/:id.',
          `Growers available now: ${growers.map((g) => g.name).join(', ')}`,
        ]}
      />
      {!created && <Button onClick={submitExample} block>Submit example listing</Button>}
      {created && <AiForecastCard forecast={created.forecast} farmerEstimate={created.farmerHarvestEstimate} />}
    </PhoneFrame>
  );
}
