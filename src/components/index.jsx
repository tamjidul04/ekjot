// Shared UI components. Import from 'src/components' in any page:
//   import { PhoneFrame, Button, Card, KgProgress } from '../../components';
// Shared file: don't edit it on your page branch; ask for a small separate PR.
import { Link, NavLink } from 'react-router-dom';
import { useDemo } from '../state/DemoContext.jsx';
import { kg as fmtKg, tk, shortDate, daysBetween } from '../lib/format.js';

/** Strip at the top of every page: this is a demo with no real data or payments. */
export function DemoBanner() {
  return (
    <div className="demo-banner" role="note">
      <strong>Demo mockup</strong>: sample data only. No real payments, accounts or AI model.
    </div>
  );
}

/** Top navigation between the three roles, plus Reset demo. */
export function RoleSwitcher() {
  const { resetDemo } = useDemo();
  return (
    <nav className="role-switcher" aria-label="Switch role">
      <Link to="/" className="brand">Ekjot</Link>
      <NavLink to="/buy">Household</NavLink>
      <NavLink to="/grow">Grower leader</NavLink>
      <NavLink to="/ops">Ekjot team</NavLink>
      <button type="button" className="reset" onClick={resetDemo}>Reset demo</button>
    </nav>
  );
}

/** Phone-sized screen for household and grower pages. `back` is a route path. */
export function PhoneFrame({ title, back, children }) {
  return (
    <div className="phone">
      <header className="phone-bar">
        {back && <Link to={back} aria-label="Back">‹</Link>}
        <h1>{title}</h1>
      </header>
      <div className="phone-body">{children}</div>
    </div>
  );
}

/** Button. Pass `to` to render a router link. variant: primary | secondary | danger. */
export function Button({ to, variant = 'primary', block = false, className = '', children, ...rest }) {
  const cls = `btn btn-${variant} ${block ? 'btn-block' : ''} ${className}`.trim();
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}

/** Card. tone: default | tint | dark. Pass `to` to make the whole card a link. */
export function Card({ to, tone = 'default', className = '', children }) {
  const cls = `card ${tone !== 'default' ? `card-${tone}` : ''} ${className}`.trim();
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <div className={cls}>{children}</div>;
}

/** Small pill label. tone: default | gold | terra | ok | dark. */
export function Badge({ tone = 'default', children }) {
  return <span className={`badge ${tone !== 'default' ? `badge-${tone}` : ''}`}>{children}</span>;
}

/** Progress toward the 50 kg dispatch threshold. */
export function KgProgress({ booked, threshold = 50 }) {
  const ratio = Math.min(booked / threshold, 1);
  const full = booked >= threshold;
  return (
    <div className="kg-progress">
      <div className="track" role="progressbar" aria-valuemin={0} aria-valuemax={threshold} aria-valuenow={booked}>
        <div className={`fill ${full ? 'full' : ''}`} style={{ width: `${ratio * 100}%` }} />
      </div>
      <div className="meta">
        <span><strong>{fmtKg(booked)}</strong> of {fmtKg(threshold)} booked</span>
        <span>{full ? 'Batch full' : `${fmtKg(threshold - booked)} to go`}</span>
      </div>
    </div>
  );
}

/** Vertical timeline of BATCH_STEPS, highlighting the current status. */
export function StatusTimeline({ status }) {
  const { BATCH_STEPS } = useDemo();
  const current = BATCH_STEPS.findIndex((s) => s.key === status);
  return (
    <ol className="timeline">
      {BATCH_STEPS.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'pending';
        return (
          <li key={step.key} className={state}>
            <span className="dot" aria-hidden="true" />
            <span className="label">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** The AI forecast panel. Always labelled as demo values in the mockup. */
export function AiForecastCard({ forecast, farmerEstimate, thresholdKg = 50 }) {
  if (!forecast) return null;
  const diff = farmerEstimate ? daysBetween(farmerEstimate, forecast.harvestDate) : 0;
  return (
    <section className="ai-card" aria-label="AI forecast, demo values">
      <div className="ai-head">
        <span className="ai-title">AI forecast</span>
        <Badge tone="gold">demo values</Badge>
      </div>
      <dl>
        <dt>Harvest date (AI)</dt>
        <dd>{shortDate(forecast.harvestDate)}</dd>
        {farmerEstimate && (<><dt>Farmer’s own estimate</dt><dd>{shortDate(farmerEstimate)}</dd></>)}
        <dt>Chance of filling {thresholdKg}&nbsp;kg in time</dt>
        <dd>{forecast.fillChancePct}%</dd>
        <dt>Confidence</dt>
        <dd>{forecast.confidence}</dd>
      </dl>
      {farmerEstimate && diff !== 0 && (
        <p className="ai-note">
          The AI estimate is {Math.abs(diff)} day{Math.abs(diff) > 1 ? 's' : ''} {diff < 0 ? 'earlier' : 'later'} than the farmer’s. The farmer confirms the final date.
        </p>
      )}
    </section>
  );
}

/** What the household pays: produce + Tk 50 fee. */
export function PriceBreakdown({ pricePerKg, kg, feeTk = 50 }) {
  const produce = pricePerKg * kg;
  return (
    <table className="price">
      <tbody>
        <tr><td>Produce ({fmtKg(kg)} × {tk(pricePerKg)}/kg)<div className="hint">Paid to the farmer</div></td><td>{tk(produce)}</td></tr>
        <tr><td>Ekjot service fee<div className="hint">Per fulfilled order</div></td><td>{tk(feeTk)}</td></tr>
        <tr className="total"><td>Total</td><td>{tk(produce + feeTk)}</td></tr>
      </tbody>
    </table>
  );
}

/** Placeholder used by the starter's stub pages. Delete it from your page when you build it. */
export function Stub({ owner, title, todo = [] }) {
  return (
    <div className="stub">
      <div className="eyebrow">Stub · {owner}</div>
      <h3>{title}</h3>
      <ul>{todo.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}
