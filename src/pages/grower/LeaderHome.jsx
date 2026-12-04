// Person B · /grow · Grower leader home
import { PhoneFrame, Card, Button, Badge, Stub } from '../../components';
import { useDemo } from '../../state/DemoContext.jsx';

export default function LeaderHome() {
  const { batches, getGrower, leader } = useDemo();
  return (
    <PhoneFrame title={`Hi, ${leader.name}`}>
      <Stub
        owner="Person B"
        title="Grower leader home"
        todo={[
          'Header: leader name + collection point (leader.collectionPoint).',
          'List of listings (batches) with crop, farmer, status Badge, booked kg / 50.',
          'Badge "feature phone, listed by leader" or "no phone" from grower.phone / listedBy.',
          'Primary button to /grow/new. Each card links to /grow/listing/:id.',
        ]}
      />
      <Button to="/grow/new" block>+ List a crop</Button>
      {batches.map((b) => {
        const g = getGrower(b.growerId);
        return (
          <Card key={b.id} to={`/grow/listing/${b.id}`}>
            <strong>{b.emoji} {b.crop}</strong> · {g?.name} {g?.listedBy === 'leader' && <Badge tone="gold">{g.phone}</Badge>}
          </Card>
        );
      })}
    </PhoneFrame>
  );
}
