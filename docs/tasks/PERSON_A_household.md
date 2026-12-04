# Person A: household flow (prompts for Claude / Opus)

**Setup:** `git checkout -b a-household` → `npm install` → `npm run dev`. Open Claude Code in the repo folder; it reads `CLAUDE.md` automatically.
Paste **one prompt at a time**. After each one, check the screen in the browser, then commit.

**Status (Dec 4):** A1–A6 are built, tested and pushed on `a-household`, including the fee line from the review. The prompts below match what was built, so you can rerun one to rework a screen. What's left for Person A is in "After the screens" at the bottom.

## Review fixes (Dec 4): already decided, build with these

- **Team name is The Kintsugi Crew** everywhere (it matches the registration form). Done in the README, LICENSE, landing page and deck. Never write "Hectors".
- **The fee stays Tk 50 per order**, matching deck slide 5. Batch detail explains what it covers (A2). Don't add a market-price comparison: it would show Ekjot about Tk 13 dearer on 2.5 kg.
- **More visible AI** on Person B's screens: an AI fair price card (B1), an AI carrier suggestion next to Dispatch, and a "paths to a positive batch" line under the economics (B4). All hard-coded and labelled "demo values".
- **The বাংলা / English switch is built** (top bar). Write every on-screen string as `t('English', 'বাংলা')` and show data with `tf(obj, 'field')` (see CLAUDE.md). Check each screen in both languages.

---

### A1: Open batches (`/buy`)
```
Build the page src/pages/household/Batches.jsx (route /buy), following CLAUDE.md and the TODO list in its <Stub>.
Show one card per batch with status open or full: emoji + crop, the named grower and village, harvest window,
price per kg and "Tk 50 fee per order", pickup window, <KgProgress>, and the AI fill chance as a small gold Badge
("AI: 82% likely to fill"). Each card links to /buy/batch/:id. Add a header row with a "My orders" link
to /buy/orders. Put page styles in src/pages/household/household.css (prefix hh-). Remove the <Stub>.
Only edit files in src/pages/household/. Run npm run build at the end.
```

### A2: Batch detail (`/buy/batch/:id`)
```
Build src/pages/household/BatchDetail.jsx following CLAUDE.md and its <Stub> TODOs.
Include: a grower card (name, village, a "Listed by grower leader" badge if listedBy === 'leader');
<AiForecastCard forecast farmerEstimate>; a quantity stepper from PILOT.minShareKg to PILOT.maxShareKg in
PILOT.stepKg steps (default 2.5 kg) with − and + buttons; a live <PriceBreakdown>; the pickup point
(getPickupPoint) + pickupWindow; a compact "If the batch…" box with the 3 dispatch rules (below 50 kg: next
batch or refund; at 50 kg: carrier confirmed, then dispatch; harvest short: revised weight + refund).
Under the PriceBreakdown, a small muted line: "What the Tk 50 fee covers: one shared trip from the farm to your
building, grading and QR labels, and the pickup point. The full produce price goes to <grower>." (use tk(PILOT.feeTk)).
A primary button goes to /buy/checkout/:id?kg=<chosen>. Disable booking if the batch status is not open.
Remove the <Stub>. Only edit src/pages/household/. Run npm run build.
```

### A3: Demo deposit (`/buy/checkout/:id?kg=`)
```
Build src/pages/household/Checkout.jsx following CLAUDE.md and its <Stub> TODOs.
Show an order summary (crop, grower, kg, pickup window) and <PriceBreakdown>. Payment: two plain radio
options from PAYMENT_METHODS (bKash (demo), Nagad (demo)). NO logos, NO phone/PIN/OTP/account inputs.
Under the button: "Demo only. No money moves. If the harvest falls short, the undelivered share is refunded."
On confirm, call reserveKg(batch.id, kg, method) and show a success state in the phone: a check mark,
"Booked 2.5 kg from Rakib", the new batch progress, and buttons to /buy/orders and /buy. Remove the <Stub>.
Only edit src/pages/household/. Run npm run build.
```

### A4: My orders (`/buy/orders`)
```
Build src/pages/household/MyOrders.jsx following CLAUDE.md and its <Stub> TODOs.
One card per order: crop, kg, grower, pickup code, a status Badge, and a collapsible <StatusTimeline>.
Special cases:
(1) Underfilled batch (batch.underfilled && !order.choice): a terracotta notice "This batch is below 50 kg"
with two buttons, "Move to next batch" and "Refund me", calling chooseUnderfillOption(order.id, 'next'|'refund').
Afterwards show the chosen result.
(2) Shortfall (order.deliveredKg < order.kg): "Revised to 2.4 kg · Tk 9 refunded", computed as
(kg − deliveredKg) × batch.priceTkPerKg with tk().
(3) Batch status 'ready' and not collected: a primary button "Show pickup code" → /buy/pickup/:orderId.
(4) Collected: an ok Badge "Collected · farmer paid".
Remove the <Stub>. Only edit src/pages/household/. Run npm run build.
```

### A5: Pickup (`/buy/pickup/:orderId`)
```
Build src/pages/household/Pickup.jsx following CLAUDE.md and its <Stub> TODOs.
At the top, an SMS-style bubble: "Ekjot: your <deliveredKg or kg> <crop> from <grower> is ready at
<pickup point spot>, <pickupWindow>. Code <pickupCode>." Below it, a large centered QRCodeSVG of
order.pickupCode with the code as text. A "Confirm receipt" button calls confirmReceipt(order.id), then shows
a success panel: "Received. <grower> has been paid." with a note that payment goes to the farmer after
pickup is confirmed. Disable the button once collected. Remove the <Stub>. Only edit src/pages/household/.
Run npm run build.
```

### A6: Polish and check
```
Review every page in src/pages/household/ against CLAUDE.md's definition of done. Walk the flow
/buy → batch b1 → reserve 2.5 kg → checkout → orders → (green chilli) pickup → confirm, and fix anything broken,
cramped at 400 px wide, or inconsistent. Check that Reset demo restores everything. Run npm run build and
report what you changed.
```

---

## After the screens (Person A, Dec 4 night to Dec 5)

The mockup is only 15% of the Round 1 score; the deck and the video carry the rest. Person A finished coding first, so these are yours while Person B finishes B1–B4.

- [ ] **Merge `review-fixes` into `main`** (team name + updated prompts), so Person B builds from it.
- [ ] **Open the PR `a-household` → `main`**, get Person B to click through, then merge. Check the live site.
- [ ] **Video script (3 min max):** problem (30 s) → walk the live demo: list a crop + AI forecast + fair price → book 2.5 kg → batch fills → ops dispatches → pickup QR → farmer paid (2 min) → pilot plan and SDG 2.3 / 12.3 (30 s). Say that the AI values are demo values and Bangla screens are planned.
- [ ] **Record** the live site (incognito, Reset demo first) with voice over. Upload to YouTube as Unlisted or Public.
- [ ] **Deck:** upload `Ekjot Round1 Pitch.pdf` (now says The Kintsugi Crew) to Google Drive, sharing "Anyone with the link can view".
- [ ] **Submit the four public links:** deck, video, GitHub repo, live mockup. Open each in an incognito window first.
