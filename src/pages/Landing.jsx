import { Link } from 'react-router-dom';
import { Card, Badge } from '../components';
import './landing.css';

const roles = [
  {
    to: '/buy',
    eyebrow: 'Household in Dhaka',
    title: 'Book a farmer’s vegetables before harvest',
    text: 'See the named grower, reserve a share, pay a deposit and collect at your building’s pickup window.',
  },
  {
    to: '/grow',
    eyebrow: 'Grower leader',
    title: 'List a crop for your farmers',
    text: 'List on behalf of farmers with a feature phone or no phone. Compare the AI harvest forecast with the farmer’s own estimate.',
  },
  {
    to: '/ops',
    eyebrow: 'Ekjot team',
    title: 'Fill, dispatch and settle batches',
    text: 'Track each batch toward 50 kg, decide when it leaves the village and watch the pilot scorecard.',
  },
];

const flow = ['Grower lists a crop', 'AI forecasts harvest', 'Neighbors book shares', 'Batch reaches 50 kg', 'One shared trip', 'Pickup + farmer paid'];

export default function Landing() {
  return (
    <div className="landing desktop-page">
      <section className="landing-hero">
        <div className="eyebrow">Farm-to-city group buying · The Kintsugi Crew</div>
        <h1>Neighborhoods book a farmer’s vegetables before harvest</h1>
        <p className="muted">
          Ekjot turns neighbors’ advance bookings into one shipment from a named grower to a shared pickup point in Dhaka.
          Pick a role to walk through the mockup.
        </p>
        <ol className="landing-flow">
          {flow.map((f, i) => (<li key={f}><span>{i + 1}</span>{f}</li>))}
        </ol>
      </section>

      <section className="landing-roles">
        {roles.map((r) => (
          <Card key={r.to} to={r.to} className="role-card">
            <div className="eyebrow">{r.eyebrow}</div>
            <h2>{r.title}</h2>
            <p className="muted">{r.text}</p>
            <span className="role-go">Open →</span>
          </Card>
        ))}
      </section>

      <p className="small muted landing-foot">
        <Badge tone="gold">Round 1 mockup</Badge> Static frontend only: all names, prices and forecasts are demo values.
        Aligned with UN SDG targets 2.3 and 12.3. <Link to="/buy">Start as a household →</Link>
      </p>
    </div>
  );
}
