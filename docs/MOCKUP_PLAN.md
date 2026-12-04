# Ekjot mockup: build plan for the two of us

The starter is done: routes, shared components, demo data and demo state all work, and every page is a **stub** with a dashed TODO box. Your job is to turn your stubs into real screens. When a page is finished, delete its `<Stub … />` block.

**Deadline:** submit the live URL and repo URL with the deck and video by **Dec 5, 2026**.

**Using Claude / Opus to build:** the project rules for AI agents are in [`CLAUDE.md`](../CLAUDE.md), which Claude Code loads automatically. Ready-to-paste prompts, one per screen, are in [`docs/tasks/PERSON_A_household.md`](tasks/PERSON_A_household.md) and [`docs/tasks/PERSON_B_grower_ops.md`](tasks/PERSON_B_grower_ops.md). Check each screen yourself before committing, and list the tool in the README.

## Review fixes (Dec 4): already decided, build with these

- **Team name is The Kintsugi Crew** everywhere (it matches the registration form). Done in the README, LICENSE, landing page and deck. Never write "Hectors".
- **The fee stays Tk 50 per order**, matching deck slide 5. Batch detail explains what it covers (A2). Don't add a market-price comparison: it would show Ekjot about Tk 13 dearer on 2.5 kg.
- **More visible AI** on Person B's screens: an AI fair price card (B1), an AI carrier suggestion next to Dispatch, and a "paths to a positive batch" line under the economics (B4). All hard-coded and labelled "demo values".
- **The বাংলা / English switch is built** (top bar). Write every on-screen string as `t('English', 'বাংলা')` and show data with `tf(obj, 'field')` (see CLAUDE.md). Check each screen in both languages.

## Rules (from the Aethermind rulebook)

- **Static only.** No `fetch`, no API, no backend, no database, no AI/ML code until Dec 11 12:00. All data comes from `src/data/mock.js` through `useDemo()`.
- **The AI forecast is a fixed demo value.** Always show it with `AiForecastCard`, which carries the "demo values" badge.
- **No real payments.** bKash and Nagad are plain text choices: no logos, no phone, PIN or account fields. The demo banner stays on every page.
- **AI-generated images** (if you add any) need a visible "AI-generated illustration" caption.
- **Commit from your own GitHub account.** List any AI tools you use in the README.

## Setup (each person, once)

```bash
git clone https://github.com/tamjidul04/ekjot.git
cd ekjot
npm install
git checkout -b a-household      # Person A
git checkout -b b-grower-ops     # Person B
npm run dev                      # open http://localhost:5173
```

The owner adds the friend as a collaborator: GitHub → repo → Settings → Collaborators.

## Who does what

### Person A: household flow (`src/pages/household/`, branch `a-household`)

| Route | Screen | Must show |
|---|---|---|
| `/buy` | Open batches | Crop, named grower + village, harvest window, `KgProgress`, price/kg + Tk 50 fee, AI fill chance badge, link to My orders |
| `/buy/batch/:id` | Batch detail | Grower card, `AiForecastCard`, quantity picker (0.5–5 kg, step 0.5, default 2.5), `PriceBreakdown` + "what the Tk 50 fee covers" line, pickup point + window, the 3 dispatch rules |
| `/buy/checkout/:id?kg=` | Demo deposit | Summary, bKash/Nagad radio (demo), "No money moves" note, refund terms; confirm calls `reserveKg()` and the batch progress goes up |
| `/buy/orders` | My orders | `StatusTimeline` per order; **underfilled** batch → "Move to next batch / Refund me" (`chooseUnderfillOption`); **shortfall** → "Revised to 2.4 kg, Tk 9 refunded"; ready → link to pickup |
| `/buy/pickup/:orderId` | Pickup | SMS preview bubble, big QR of `pickupCode`, Confirm receipt → "Received. Jamal has been paid." (`confirmReceipt`) |

### Person B: grower leader + Ekjot team (`src/pages/grower/`, `src/pages/ops/`, branch `b-grower-ops`)

| Route | Screen | Must show |
|---|---|---|
| `/grow` | Leader home | Leader + collection point, listings with farmer, status, booked/50 kg, "feature phone / no phone, listed by leader" badges, "+ List a crop" |
| `/grow/new` | List a crop | Form: farmer (or + add farmer via `addGrower`), crop, kg, price/kg, farmer's harvest estimate, **AI fair price suggestion** card (trader Tk 30 / Ekjot Tk 40–45 per kg, demo values; no Dhaka or retail price) → `addListing()` → result with `AiForecastCard` (AI date vs farmer date, fill chance) |
| `/grow/listing/:id` | Listing status | `KgProgress`, est. households, harvest-day checklist (weigh / grade / QR label), **QR label preview** (grower, harvest date, buying group), settlement ("Paid" when `batch.settled`), `StatusTimeline` |
| `/ops` | Team dashboard (desktop) | Batch table with fill %, AI fill chance, status; actions: Dispatch (after carrier quote, with "AI suggests: Bus parcel Tk 6/kg", demo values), Offer next batch, Advance status; pilot scorecard tiles (**demo values**) tagged SDG 2.3 / 12.3; Tk 50 × 20 = Tk 1,000 economics panel + "paths to a positive batch" line (mixed-crop baskets, 100 kg batches, B2B, return trucks) |

## What's already available (`useDemo()`)

```js
const {
  batches, orders, growers, PILOT, BATCH_STEPS, pilotMetrics, leader, carrierQuoteTk,
  getBatch, getGrower, getOrder, getPickupPoint, ordersForBatch,
  reserveKg, chooseUnderfillOption, confirmReceipt,      // household
  addListing, addGrower,                                 // grower leader
  advanceBatch, dispatchBatch, offerNextBatch, setCarrierQuote, // ops
  resetDemo,
} = useDemo();
```

Components (`import { … } from '../../components'`): `PhoneFrame`, `Button` (with `to` it becomes a link), `Card` (`tone="tint" | "dark"`), `Badge` (`tone="gold" | "terra" | "ok" | "dark"`), `KgProgress`, `StatusTimeline`, `AiForecastCard`, `PriceBreakdown`.
Helpers (`../../lib/format.js`): `tk()`, `kg()`, `pct()`, `shortDate()`.
Colors and fonts are CSS variables in `src/styles/tokens.css` (`var(--green)`, `var(--terra)`, `var(--gold)`, `var(--pale)` …).

## Shared files: don't edit them on your branch

`src/components/`, `src/data/`, `src/state/`, `src/lib/`, `src/styles/`, `src/App.jsx`.
If you need a change (a new action, a new field in the mock data), make a **small separate PR** to `main` and tell the other person. Page-specific CSS goes next to your page, e.g. `src/pages/household/household.css`.

## Merge and deploy

1. Commit often on your branch, then push: `git push -u origin a-household`.
2. Open a PR into `main`. The other person pulls the branch, clicks through and approves.
3. Merge. GitHub Actions builds and deploys to **https://tamjidul04.github.io/ekjot/** in about a minute.
4. **Stretch (whoever finishes first):** a "Guided demo" button on the landing page that walks the whole flow: list crop → book → batch full → dispatch → pickup → farmer paid. It's the best thing to record for the video.
5. **Optional:** a Bangla/English toggle on the household screens.

## Done checklist (before submitting)

- [ ] On the live URL, phone + desktop, incognito: list a crop and see the forecast → book 2.5 kg of bottle gourd (progress 35 → 37.5 kg) → ops advances/dispatches a batch → pickup QR → confirm receipt → farmer paid.
- [ ] "Reset demo" puts everything back.
- [ ] No `<Stub>` boxes left. Demo banner on every page. The forecast says "demo values". No PIN or account fields.
- [ ] `npm run build` passes. `git grep -n "fetch("` finds nothing.
- [ ] The README lists every AI tool you used.
