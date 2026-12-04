# Person B: grower leader + Ekjot team (prompts for Claude / Opus)

**Setup:** `git checkout -b b-grower-ops` → `npm install` → `npm run dev`. Open Claude Code in the repo folder; it reads `CLAUDE.md` automatically.
Paste **one prompt at a time**. After each one, check the screen in the browser, then commit.

**Start from the updated `main`** (after `review-fixes` is merged): `git checkout main && git pull`, then create your branch.

## Review fixes (Dec 4): already decided, build with these

- **Team name is The Kintsugi Crew** everywhere (it matches the registration form). Done in the README, LICENSE, landing page and deck. Never write "Hectors".
- **The fee stays Tk 50 per order**, matching deck slide 5. Batch detail explains what it covers (A2). Don't add a market-price comparison: it would show Ekjot about Tk 13 dearer on 2.5 kg.
- **More visible AI** on Person B's screens: an AI fair price card (B1), an AI carrier suggestion next to Dispatch, and a "paths to a positive batch" line under the economics (B4). All hard-coded and labelled "demo values".
- **The বাংলা / English switch is built** (top bar). Write every on-screen string as `t('English', 'বাংলা')` and show data with `tf(obj, 'field')` (see CLAUDE.md). Check each screen in both languages.

---

**Priority if time is short:** B1 → B2 → B4 → B3, then B5.

### B1: List a crop + AI forecast + AI fair price (`/grow/new`), the most important screen
```
Build src/pages/grower/NewListing.jsx (route /grow/new) following CLAUDE.md and the TODO list in its <Stub>.
A form inside <PhoneFrame>: farmer (a select of growers, plus a "+ Add farmer" option that reveals name + phone
type [feature phone / no phone] and calls addGrower), crop, kg available, price per kg (Tk), and the farmer's own
harvest estimate (date input). Directly under the price field, show an "AI fair price suggestion" card with a
gold "demo values" Badge: local trader offer Tk 30/kg and Ekjot suggested Tk 40–45/kg, plus one line:
"Suggested from recent local market prices for this crop, so the farmer earns more than a trader sale."
Do NOT show any Dhaka or retail price. Hard-code these numbers in the page (no model, no fetch).
Validate that the required fields are filled. On submit, call addListing({...}),
which returns the new batch id, and switch to a result view: "Listing created for <farmer>", then
<AiForecastCard forecast farmerEstimate> comparing the AI date with the farmer's date and showing the chance of
filling 50 kg, then a line "The farmer confirms the final harvest date", then buttons "View listing"
(/grow/listing/:id) and "Back to listings". Put styles in src/pages/grower/grower.css (prefix gr-).
Remove the <Stub>. Only edit src/pages/grower/. Run npm run build.
```

### B2: Leader home (`/grow`)
```
Build src/pages/grower/LeaderHome.jsx following CLAUDE.md and its <Stub> TODOs.
Header card: leader name, role and collectionPoint. A "+ List a crop" primary button to /grow/new.
Listing cards for all batches: emoji + crop, farmer name, a phone badge ("Feature phone · listed by leader"
or "No phone · listed by leader" when listedBy === 'leader'), a status Badge, <KgProgress>, and the AI
harvest date. Each card links to /grow/listing/:id. Add a short summary row at the top: listings open,
kg booked in total. Remove the <Stub>. Only edit src/pages/grower/. Run npm run build.
```

### B3: Listing status + QR label (`/grow/listing/:id`)
```
Build src/pages/grower/ListingStatus.jsx following CLAUDE.md and its <Stub> TODOs.
Show: <KgProgress> plus "about N households" (bookedKg / PILOT.defaultShareKg, rounded); <AiForecastCard>;
a harvest-day checklist (Weigh, Grade, Print QR label) as checkboxes in local state; a QR LABEL PREVIEW
styled like a printed sticker (white card, dashed border): QRCodeSVG of the batch id, grower name, crop,
harvest date (shortDate), buying group (pickup point name), kg; a settlement box: "<grower> is paid after
households confirm pickup", which switches to an ok Badge "Paid" when batch.settled; and <StatusTimeline>.
Remove the <Stub>. Only edit src/pages/grower/. Run npm run build.
```

### B4: Ekjot team dashboard (`/ops`)
```
Build src/pages/ops/OpsDashboard.jsx (desktop layout, no PhoneFrame) following CLAUDE.md and its <Stub> TODOs.
Section 1, Batches table: crop + emoji, grower, KgProgress (compact), AI fill chance, status Badge,
pickup window, and actions:
- status 'open' and fill chance < 50 → "Offer next batch / refund" (offerNextBatch) → shows "Households notified".
- status 'full' or 'labelled' → a carrier quote input (setCarrierQuote, Tk) + a "Dispatch" button (dispatchBatch),
  disabled until a quote is entered. Next to it, a line with a gold "demo values" Badge: "AI suggests: Bus parcel
  (Tk 6/kg), cheaper than courier for 50 kg." (hard-coded in the page).
- any other status before 'ready' → "Advance status" (advanceBatch).
Section 2, Pilot scorecard (a "demo values" gold Badge on the section): 4 tiles from pilotMetrics, each with
target vs current and a pass/fail Badge: Repeat purchase ≥ 50%; kg fulfilled ≥ 90% (tag SDG 12.3, also show kg
lost %); farmer net Tk/kg vs local (tag SDG 2.3); contribution on the last 2 trips both positive.
Section 3, Batch economics: 20 orders × Tk 50 = Tk 1,000 against direct costs of Tk 800 / 1,000 / 1,200, giving
+200 / 0 / −200 ("illustrative"), and under it one line: "Paths to a positive batch (to be tested): mixed-crop
baskets per order, 100 kg batches, B2B orders, empty return trucks." Styles in src/pages/ops/ops.css (prefix ops-). Remove the <Stub>.
Only edit src/pages/ops/. Run npm run build.
```

### B5: Polish and check
```
Review every page in src/pages/grower/ and src/pages/ops/ against CLAUDE.md's definition of done, in English and
in বাংলা (switch in the top bar): every string uses t('English', 'বাংলা') and data uses tf(). Walk the flow
/grow → list a crop → see the forecast → open the listing → /ops → dispatch and advance a batch, and fix anything
broken or cramped (phone pages at 400 px wide, ops at 1024 px). Then switch the top bar to Desktop and check the
grower pages at 1280 px: add `wide` to <PhoneFrame> on /grow and give the listing cards a grid inside
@media (min-width: 720px) { html[data-view='desktop'] … } in grower.css, like .hh-list in household.css.
Check that Reset demo restores everything.
Run npm run build and report what you changed.
```

---

### Stretch (whoever finishes first, after both PRs are merged): Guided demo
```
Add a "Guided demo" to the landing page: a "Start guided demo" button that opens a small fixed step panel
(Step 1/6 … with Next/Back) which navigates through: /grow/new (list a crop) → /buy/batch/b1 (book 2.5 kg)
→ /buy/orders → /ops (dispatch) → /buy/pickup/o1 (confirm) → /grow/listing/b3 (farmer paid), with one sentence
per step. This touches shared files (Landing.jsx, App.jsx), so do it on a new branch from the updated main
and keep the change small.
```

---

## Done checklist (Person B)

- [ ] No Stub boxes left on `/grow`, `/grow/new`, `/grow/listing/:id`, `/ops`.
- [ ] B1 shows the AI fair price card (trader Tk 30 / Ekjot Tk 40–45, demo values; no Dhaka or retail price) and, after submit, the AI forecast card.
- [ ] B4: Dispatch is disabled until a carrier quote is typed; the AI bus-parcel suggestion and the "paths to a positive batch" line are there.
- [ ] Every AI number and scorecard tile says "demo values". Grower pages work at 400 px and in Desktop view at 1280 px, ops at 1024 px.
- [ ] Switch to বাংলা: every grower and ops string is in Bangla (t() / tf()), and nothing overflows.
- [ ] Reset demo restores everything. `npm run build` passes; `git grep -n "fetch("` finds nothing.

---

## Final plan (Dec 4–5)

**Merge order** (any other order brings back the old name or old prompts):
1. `review-fixes` → `main` ✔ done.
2. `a-household` → `main` (Person A, now). It also brings the বাংলা / English switch, already tested.
3. Person B starts `b-grower-ops` from the new `main`: `git checkout main && git pull && git checkout -b b-grower-ops && npm install && npm run dev`.
4. `b-grower-ops` → `main` (Person B, by 2 am), after Person A clicks through it.

| Time | Person B |
|---|---|
| Now – 11 pm | Start from the new `main`, B1 |
| 11 pm – 2 am | B2 → B4 → B3, then PR "Grower leader + team screens" |
| 2 – 3 am | B5 polish, README (add the AI tools you used) |
| Dec 5 morning | Deck PDF on Drive, check the links |
| Before Dec 5 noon | Check all four links in incognito while Person A submits |

## Final checklist before submitting (both of us)

Open all four links in an incognito window, then submit.

- [ ] The live site never says "Hectors"; it says The Kintsugi Crew everywhere.
- [ ] No page shows a Dhaka or retail price, or claims buyers pay less.
- [ ] No dashed Stub boxes; the demo banner is on every page; the বাংলা switch works on every page.
- [ ] Every AI number carries a "demo values" label.
- [ ] `npm run build` passes; `git grep -n "fetch("` finds nothing.
- [ ] README lists every AI tool; LICENSE is MIT.
- [ ] Deck PDF (7 pages max): "Anyone with the link can view".
- [ ] Video: 3 minutes max, Unlisted or Public, team name at the start.
- [ ] GitHub repo public: github.com/tamjidul04/ekjot
- [ ] Live mockup: tamjidul04.github.io/ekjot
- [ ] Registration form: project title and SDG 2.3 are right.
