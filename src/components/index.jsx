// Shared UI components. Import from 'src/components' in any page:
//   import { PhoneFrame, Button, Card, KgProgress } from '../../components';
// Shared file: don't edit it on your page branch; ask for a small separate PR.
import { Link, NavLink } from 'react-router-dom';
import { useDemo } from '../state/DemoContext.jsx';
import { useLang } from '../state/LangContext.jsx';
import { useView } from '../state/ViewContext.jsx';
import { kg as fmtKg, tk, shortDate, daysBetween, num, pct } from '../lib/format.js';

/** Strip at the top of every page: this is a demo with no real data or payments. */
export function DemoBanner() {
  const { t } = useLang();
  return (
    <div className="demo-banner" role="note">
      {t(
        <><strong>Demo mockup</strong>: sample data only. No real payments, accounts or AI model.</>,
        <><strong>ডেমো মকআপ</strong>: শুধু নমুনা তথ্য। আসল পেমেন্ট, অ্যাকাউন্ট বা AI মডেল নেই।</>,
      )}
    </div>
  );
}

/** Top navigation between the three roles, the বাংলা / English and Phone / Desktop switches, and Reset demo. */
export function RoleSwitcher() {
  const { resetDemo } = useDemo();
  const { t, lang, setLang } = useLang();
  const { view, setView } = useView();
  return (
    <nav className="role-switcher" aria-label={t('Switch role', 'ভূমিকা বদলান')}>
      <Link to="/" className="brand">{t('Ekjot', 'একজোট')}</Link>
      <NavLink to="/buy">{t('Household', 'ক্রেতা')}</NavLink>
      <NavLink to="/grow">{t('Grower leader', 'গ্রোয়ার লিডার')}</NavLink>
      <NavLink to="/ops">{t('Ekjot team', 'একজোট টিম')}</NavLink>
      <span className="lang-toggle" role="group" aria-label="Language / ভাষা">
        <button type="button" lang="bn" aria-pressed={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</button>
        <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
      </span>
      <span className="view-toggle" role="group" aria-label={t('View', 'ভিউ')}>
        <button type="button" aria-pressed={view === 'phone'} onClick={() => setView('phone')}>{t('Phone', 'ফোন')}</button>
        <button type="button" aria-pressed={view === 'desktop'} onClick={() => setView('desktop')}>{t('Desktop', 'ডেস্কটপ')}</button>
      </span>
      <button type="button" className="reset" onClick={resetDemo}>{t('Reset demo', 'ডেমো রিসেট')}</button>
    </nav>
  );
}

/**
 * Phone-sized screen for household and grower pages. `back` is a route path.
 * In Desktop view it opens into a page 720 px wide; pass `wide` for grid or two-column pages (up to 1080 px).
 */
export function PhoneFrame({ title, back, wide = false, children }) {
  const { t } = useLang();
  return (
    <div className={`phone ${wide ? 'phone-wide' : ''}`.trim()}>
      <header className="phone-bar">
        {back && <Link to={back} aria-label={t('Back', 'পেছনে')}>‹</Link>}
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
  const { t } = useLang();
  const ratio = Math.min(booked / threshold, 1);
  const full = booked >= threshold;
  return (
    <div className="kg-progress">
      <div className="track" role="progressbar" aria-valuemin={0} aria-valuemax={threshold} aria-valuenow={booked}>
        <div className={`fill ${full ? 'full' : ''}`} style={{ width: `${ratio * 100}%` }} />
      </div>
      <div className="meta">
        <span>{t(
          <><strong>{fmtKg(booked)}</strong> of {fmtKg(threshold)} booked</>,
          <>{fmtKg(threshold)}র মধ্যে <strong>{fmtKg(booked)}</strong> বুক হয়েছে</>,
        )}</span>
        <span>{full ? t('Batch full', 'ব্যাচ পূর্ণ') : t(`${fmtKg(threshold - booked)} to go`, `আরও ${fmtKg(threshold - booked)} বাকি`)}</span>
      </div>
    </div>
  );
}

/** Vertical timeline of BATCH_STEPS, highlighting the current status. */
export function StatusTimeline({ status }) {
  const { BATCH_STEPS } = useDemo();
  const { tf } = useLang();
  const current = BATCH_STEPS.findIndex((s) => s.key === status);
  return (
    <ol className="timeline">
      {BATCH_STEPS.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'pending';
        return (
          <li key={step.key} className={state}>
            <span className="dot" aria-hidden="true" />
            <span className="label">{tf(step, 'label')}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** The AI forecast panel. Always labelled as demo values in the mockup. */
export function AiForecastCard({ forecast, farmerEstimate, thresholdKg = 50 }) {
  const { t, tf } = useLang();
  if (!forecast) return null;
  const diff = farmerEstimate ? daysBetween(farmerEstimate, forecast.harvestDate) : 0;
  const days = Math.abs(diff);
  return (
    <section className="ai-card" aria-label={t('AI forecast, demo values', 'AI পূর্বাভাস, ডেমো মান')}>
      <div className="ai-head">
        <span className="ai-title">{t('AI forecast', 'AI পূর্বাভাস')}</span>
        <Badge tone="gold">{t('demo values', 'ডেমো মান')}</Badge>
      </div>
      <dl>
        <dt>{t('Harvest date (AI)', 'ফসল তোলার তারিখ (AI)')}</dt>
        <dd>{shortDate(forecast.harvestDate)}</dd>
        {farmerEstimate && (<><dt>{t('Farmer’s own estimate', 'কৃষকের নিজের অনুমান')}</dt><dd>{shortDate(farmerEstimate)}</dd></>)}
        <dt>{t(`Chance of filling ${thresholdKg}\u00a0kg in time`, `সময়মতো ${fmtKg(thresholdKg)} পূর্ণ হওয়ার সম্ভাবনা`)}</dt>
        <dd>{pct(forecast.fillChancePct)}</dd>
        <dt>{t('Confidence', 'নির্ভরযোগ্যতা')}</dt>
        <dd>{tf(forecast, 'confidence')}</dd>
      </dl>
      {farmerEstimate && diff !== 0 && (
        <p className="ai-note">
          {t(
            `The AI estimate is ${days} day${days > 1 ? 's' : ''} ${diff < 0 ? 'earlier' : 'later'} than the farmer’s. The farmer confirms the final date.`,
            `AI-এর অনুমান কৃষকের অনুমানের চেয়ে ${num(days)} দিন ${diff < 0 ? 'আগে' : 'পরে'}। চূড়ান্ত তারিখ কৃষক নিশ্চিত করবেন।`,
          )}
        </p>
      )}
    </section>
  );
}

/** What the household pays: produce + Tk 50 fee. */
export function PriceBreakdown({ pricePerKg, kg, feeTk = 50 }) {
  const { t } = useLang();
  const produce = pricePerKg * kg;
  return (
    <table className="price">
      <tbody>
        <tr>
          <td>
            {t(`Produce (${fmtKg(kg)} × ${tk(pricePerKg)}/kg)`, `ফসলের দাম (${fmtKg(kg)} × ${tk(pricePerKg)}/কেজি)`)}
            <div className="hint">{t('Paid to the farmer', 'পুরোটা কৃষক পান')}</div>
          </td>
          <td>{tk(produce)}</td>
        </tr>
        <tr>
          <td>{t('Ekjot service fee', 'একজোট সার্ভিস ফি')}<div className="hint">{t('Per fulfilled order', 'প্রতি সম্পন্ন অর্ডারে')}</div></td>
          <td>{tk(feeTk)}</td>
        </tr>
        <tr className="total"><td>{t('Total', 'মোট')}</td><td>{tk(produce + feeTk)}</td></tr>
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
