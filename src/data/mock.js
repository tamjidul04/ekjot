// ---------------------------------------------------------------------------
// DEMO DATA ONLY. Every name, price, date and number here is made up for the
// Round 1 mockup. There is no backend, database, API or AI model behind it
// (Aethermind rulebook §3.2 / §5.3). The "AI forecast" values are hard-coded
// so the screens can show what the real feature would look like.
//
// Shared file: don't edit it on your page branch. Ask for a small separate PR.
// ---------------------------------------------------------------------------

export const PILOT = {
  thresholdKg: 50,      // a batch dispatches at 50 kg
  feeTk: 50,            // buyer service fee per fulfilled order
  defaultShareKg: 2.5,  // 20 households × 2.5 kg = 50 kg
  minShareKg: 0.5,
  maxShareKg: 5,
  stepKg: 0.5,
};

// Batch lifecycle, in order. StatusTimeline and the ops dashboard use this.
export const BATCH_STEPS = [
  { key: 'open', label: 'Open for booking' },
  { key: 'full', label: 'Batch full (50 kg reached)' },
  { key: 'harvested', label: 'Harvested and weighed' },
  { key: 'labelled', label: 'Graded and QR-labelled' },
  { key: 'in_transit', label: 'On the way to Dhaka' },
  { key: 'ready', label: 'Ready for pickup' },
  { key: 'collected', label: 'Collected, farmer paid' },
];

export const PAYMENT_METHODS = [
  { key: 'bkash', label: 'bKash (demo)' },
  { key: 'nagad', label: 'Nagad (demo)' },
];

export const leader = {
  id: 'l1',
  name: 'Karim',
  role: 'Grower leader',
  collectionPoint: 'Village collection point, Bogura cluster (demo)',
};

export const growers = [
  { id: 'g1', name: 'Rakib', village: 'Bogura cluster (demo)', phone: 'smartphone', listedBy: 'self' },
  { id: 'g2', name: 'Salma', village: 'Bogura cluster (demo)', phone: 'feature phone', listedBy: 'leader' },
  { id: 'g3', name: 'Jamal', village: 'Bogura cluster (demo)', phone: 'none', listedBy: 'leader' },
];

export const pickupPoints = [
  {
    id: 'pp1',
    name: 'Green Court Apartments (demo)',
    area: 'Dhaka',
    host: 'Housing committee',
    spot: 'Ground-floor lobby',
  },
];

export const batches = [
  {
    id: 'b1',
    crop: 'Bottle gourd',
    emoji: '🥒',
    growerId: 'g1',
    pickupPointId: 'pp1',
    priceTkPerKg: 45,
    bookedKg: 35,
    thresholdKg: 50,
    status: 'open',
    farmerHarvestEstimate: '2026-12-15',
    harvestWindow: '13–15 Dec',
    pickupWindow: 'Wed 17 Dec, 6–8 pm',
    forecast: { harvestDate: '2026-12-14', fillChancePct: 82, confidence: 'Medium' },
    settled: false,
  },
  {
    id: 'b2',
    crop: 'Red amaranth (lal shak)',
    emoji: '🥬',
    growerId: 'g2',
    pickupPointId: 'pp1',
    priceTkPerKg: 40,
    bookedKg: 22,
    thresholdKg: 50,
    status: 'open',
    farmerHarvestEstimate: '2026-12-12',
    harvestWindow: '11–12 Dec',
    pickupWindow: 'Sat 13 Dec, 6–8 pm',
    forecast: { harvestDate: '2026-12-12', fillChancePct: 31, confidence: 'Low' },
    underfilled: true, // shows the "below 50 kg: next batch or refund" choice
    settled: false,
  },
  {
    id: 'b3',
    crop: 'Green chilli',
    emoji: '🌶️',
    growerId: 'g3',
    pickupPointId: 'pp1',
    priceTkPerKg: 90,
    bookedKg: 50,
    thresholdKg: 50,
    status: 'ready',
    farmerHarvestEstimate: '2026-12-08',
    harvestWindow: '7–8 Dec',
    pickupWindow: 'Wed 10 Dec, 6–8 pm',
    forecast: { harvestDate: '2026-12-08', fillChancePct: 100, confidence: 'High' },
    deliveredKg: 48.5, // harvest shortfall: 1.5 kg short of 50
    settled: false,
  },
];

// Orders that belong to the demo household ("you").
export const orders = [
  { id: 'o1', batchId: 'b3', kg: 2.5, deliveredKg: 2.4, paymentMethod: 'bkash', pickupCode: 'EKJ-B3-0417', choice: null, collected: false },
  { id: 'o2', batchId: 'b2', kg: 2, paymentMethod: 'nagad', pickupCode: 'EKJ-B2-0211', choice: null, collected: false },
];

// Pilot scorecard for the ops dashboard. Mirrors the deck's four tests and
// SDG measures. DEMO VALUES ONLY: no pilot has run yet.
export const pilotMetrics = {
  week: 3,
  repeatPurchasePct: 55,      // target ≥ 50% of first-week buyers reorder by week 4
  kgFulfilledPct: 94,         // target ≥ 90% of reserved kg delivered (SDG 12.3)
  kgLostPct: 4,               // share of reserved kg lost before pickup (SDG 12.3)
  farmerNetTkPerKg: 41,       // grower net after selling costs (SDG 2.3)
  localNetTkPerKg: 36,        // comparable local sale, same crop and grade
  contributionLastTripsTk: [120, 180], // target: positive on two consecutive trips
};

// What a new listing gets as its "AI forecast" in the mockup. In the real
// product this comes from a model; here it is a fixed demo value.
export const DEMO_NEW_LISTING_FORECAST = { dayOffset: -1, fillChancePct: 64, confidence: 'Medium' };
