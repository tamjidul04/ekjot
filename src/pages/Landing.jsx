import { Link } from 'react-router-dom';
import { Card, Badge } from '../components';
import { useLang } from '../state/LangContext.jsx';
import { num } from '../lib/format.js';
import './landing.css';

const roles = [
  {
    to: '/buy',
    eyebrow: ['Household in Dhaka', 'ঢাকার ক্রেতা পরিবার'],
    title: ['Book a farmer’s vegetables before harvest', 'ফসল তোলার আগেই কৃষকের সবজি বুক করুন'],
    text: [
      'See the named grower, reserve a share, pay a deposit and collect at your building’s pickup window.',
      'কৃষকের নাম দেখুন, নিজের ভাগ রিজার্ভ করুন, ডিপোজিট দিন, তারপর নিজের ভবনের পিকআপ সময়ে সংগ্রহ করুন।',
    ],
  },
  {
    to: '/grow',
    eyebrow: ['Grower leader', 'গ্রোয়ার লিডার'],
    title: ['List a crop for your farmers', 'আপনার কৃষকদের ফসল লিস্ট করুন'],
    text: [
      'List on behalf of farmers with a feature phone or no phone. Compare the AI harvest forecast with the farmer’s own estimate.',
      'ফিচার ফোন বা ফোন নেই এমন কৃষকের হয়ে লিস্ট করুন। AI-এর ফসল তোলার পূর্বাভাস কৃষকের নিজের অনুমানের সাথে মিলিয়ে দেখুন।',
    ],
  },
  {
    to: '/ops',
    eyebrow: ['Ekjot team', 'একজোট টিম'],
    title: ['Fill, dispatch and settle batches', 'ব্যাচ পূরণ, পাঠানো ও হিসাব মেটানো'],
    text: [
      'Track each batch toward 50 kg, decide when it leaves the village and watch the pilot scorecard.',
      'প্রতিটি ব্যাচ ৫০ কেজির দিকে কতদূর এগোল দেখুন, কবে গ্রাম ছাড়বে ঠিক করুন, আর পাইলট স্কোরকার্ড দেখুন।',
    ],
  },
];

const flow = [
  ['Grower lists a crop', 'কৃষক ফসল লিস্ট করেন'],
  ['AI forecasts harvest', 'AI ফসল তোলার পূর্বাভাস দেয়'],
  ['Neighbors book shares', 'প্রতিবেশীরা ভাগ বুক করেন'],
  ['Batch reaches 50 kg', 'ব্যাচ ৫০ কেজিতে পৌঁছায়'],
  ['One shared trip', 'একসাথে একটি ট্রিপ'],
  ['Pickup + farmer paid', 'পিকআপ, কৃষক টাকা পান'],
];

export default function Landing() {
  const { t } = useLang();
  return (
    <div className="landing desktop-page">
      <section className="landing-hero">
        <div className="eyebrow">{t('Farm-to-city group buying', 'খামার থেকে শহরে, একসাথে কেনা')} · The Kintsugi Crew</div>
        <h1>{t('Neighborhoods book a farmer’s vegetables before harvest', 'ফসল তোলার আগেই পাড়ার সবাই মিলে কৃষকের সবজি বুক করে')}</h1>
        <p className="muted">
          {t(
            'Ekjot turns neighbors’ advance bookings into one shipment from a named grower to a shared pickup point in Dhaka. Pick a role to walk through the mockup.',
            'প্রতিবেশীদের আগাম বুকিং মিলিয়ে একজোট একজন নির্দিষ্ট কৃষকের কাছ থেকে ঢাকার একটি পিকআপ পয়েন্টে একটি চালান পাঠায়। মকআপটি ঘুরে দেখতে একটি ভূমিকা বেছে নিন।',
          )}
        </p>
        <ol className="landing-flow">
          {flow.map(([en, bn], i) => (<li key={en}><span>{num(i + 1)}</span>{t(en, bn)}</li>))}
        </ol>
      </section>

      <section className="landing-roles">
        {roles.map((r) => (
          <Card key={r.to} to={r.to} className="role-card">
            <div className="eyebrow">{t(...r.eyebrow)}</div>
            <h2>{t(...r.title)}</h2>
            <p className="muted">{t(...r.text)}</p>
            <span className="role-go">{t('Open →', 'খুলুন →')}</span>
          </Card>
        ))}
      </section>

      <p className="small muted landing-foot">
        <Badge tone="gold">{t('Round 1 mockup', 'রাউন্ড ১ মকআপ')}</Badge>
        {t(
          'Static frontend only: all names, prices and forecasts are demo values. Aligned with UN SDG targets 2.3 and 12.3.',
          'শুধু স্ট্যাটিক ফ্রন্টএন্ড: সব নাম, দাম ও পূর্বাভাস ডেমো মান। জাতিসংঘের SDG লক্ষ্য ২.৩ ও ১২.৩-এর সাথে সামঞ্জস্যপূর্ণ।',
        )}{' '}
        <Link to="/buy">{t('Start as a household →', 'ক্রেতা হিসেবে শুরু করুন →')}</Link>
      </p>
    </div>
  );
}
