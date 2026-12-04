# CLAUDE.md: rules for AI coding agents in this repo

Ekjot is a **static Round 1 frontend mockup** for the Aethermind 2026 competition (Agritech, SDG 2.3 + 12.3). Neighborhood households in Dhaka book a named farmer's vegetables before harvest; bookings fill a 50 kg batch that ships as one trip to a shared pickup point. Full screen specs are in `docs/MOCKUP_PLAN.md`; task prompts are in `docs/tasks/`.

## Hard rules (competition disqualification risks, never break them)
- **Static only.** No `fetch`, axios, API routes, backend, database, service workers, env keys or AI/ML code. All data comes from `src/data/mock.js` through `useDemo()`.
- **AI is shown, not built.** The forecast is a hard-coded demo value. Always display it with `<AiForecastCard>`, which carries the "demo values" badge. Never add model, inference or prompt code.
- **No real payments.** bKash and Nagad appear only as plain text options from `PAYMENT_METHODS`. No logos, brand styling, phone-number, PIN, OTP or account fields. Say "Demo only. No money moves." near any pay button.
- Keep the `<DemoBanner>` visible. Any AI-generated image needs a visible "AI-generated illustration" caption.
- Use made-up demo names only (Rakib, Salma, Jamal, Karim, Green Court Apartments). No real people's personal data.
- The team name is **The Kintsugi Crew** (it matches the registration form). Never write "Hectors".
- Keep the fee at Tk 50 per order (it matches the deck). Any extra AI feature on a page (fair price, carrier choice) is a hard-coded value with a gold "demo values" Badge. Never show a Dhaka or retail market price, and never claim buyers pay less than the market.

## Architecture
- Vite + React 19 (JSX), `react-router-dom` **HashRouter**, plain CSS, `qrcode.react`. Don't add other dependencies without asking the user.
- State: `src/state/DemoContext.jsx` → `useDemo()` gives `batches, orders, growers, PILOT, BATCH_STEPS, pilotMetrics, leader, carrierQuoteTk`, the getters `getBatch / getGrower / getOrder / getPickupPoint / ordersForBatch`, and the actions `reserveKg, chooseUnderfillOption, confirmReceipt, addListing, addGrower, advanceBatch, dispatchBatch, offerNextBatch, setCarrierQuote, resetDemo`.
- Components (`src/components/index.jsx`): `PhoneFrame, Button (to= → Link), Card (tone), Badge (tone), KgProgress, StatusTimeline, AiForecastCard, PriceBreakdown, Stub`.
- Helpers: `src/lib/format.js` → `tk(), kg(), pct(), shortDate(), num(), daysBetween(), addDays()`. They switch to Bangla digits and units on their own.
- **Language (বাংলা / English):** `src/state/LangContext.jsx` → `const { t, tf, lang } = useLang();`. Every on-screen string in a page is `t('English', 'বাংলা')` (natural, plain Bangla). Data names come through `tf(obj, 'field')`: `tf(batch, 'crop')`, `tf(grower, 'name')`, `tf(grower, 'village')`, `tf(point, 'name')`, `tf(point, 'spot')`, `tf(batch, 'harvestWindow')`, `tf(batch, 'pickupWindow')`, `tf(step, 'label')`, `tf(method, 'label')`, `tf(leader, 'collectionPoint')`. Numbers inside strings go through `num()`. Keep AI, QR, SDG and bKash/Nagad in Latin letters only where Bangla readers normally do.
- **View (Phone / Desktop):** the top-bar switch (`src/state/ViewContext.jsx`) sets `<html data-view="phone|desktop">`. In Desktop view, on screens 720 px and wider, `<PhoneFrame>` opens into a 760 px page; add `wide` (`<PhoneFrame title=… wide>`) for list or two-column pages (up to 1080 px). Page CSS for it goes inside `@media (min-width: 720px) { html[data-view='desktop'] .gr-… { … } }`, for example a card grid. On a real phone the layout is always mobile. Example: `src/pages/household/household.css` (`.hh-list`, `.hh-cols`).
- Styling: CSS variables in `src/styles/tokens.css` (`--green #123E35`, `--cream`, `--terra`, `--gold`, `--pale`; Georgia headings, Arial body). Page CSS goes in a file next to the page, e.g. `src/pages/household/household.css`, with classes prefixed by the folder (`hh-`, `gr-`, `ops-`).

## Ownership (avoid merge conflicts)
- Person A owns `src/pages/household/` only (branch `a-household`).
- Person B owns `src/pages/grower/` and `src/pages/ops/` only (branch `b-grower-ops`).
- **Shared, don't edit on a page branch:** `src/components/`, `src/data/`, `src/state/`, `src/lib/`, `src/styles/`, `src/App.jsx`, `src/pages/Landing.jsx`. If a task truly needs a change there, stop and tell the user what to change and why, so they can do it in a separate small PR.

## Definition of done for each page
1. The `<Stub … />` block is removed, and everything in its TODO list is implemented.
2. Household and grower pages render inside `<PhoneFrame>` and look right at 400 px wide, and also in **Desktop** view (top-bar switch) at 1280 px with no sideways scroll. Ops is a desktop layout that still works at 1024 px.
3. Actions really change the demo state (for example, booking moves `KgProgress`), and **Reset demo** restores the start state.
4. `npm run build` passes with no errors, and the browser console has no warnings or errors.
5. Switching to **বাংলা** in the top bar translates every string on the page (no English left except brand names), and nothing overflows.
6. Copy stays short and plain, keeps hedges such as "demo", "proposed" and "estimate", and makes no claims about real results.

## Workflow
- Work on the owner's branch. Commit small steps with clear messages and run `npm run build` before each commit.
- Don't push to `main` or force-push. The user opens the PR.
