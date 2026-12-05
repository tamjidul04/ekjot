# Ekjot: Round 1 frontend mockup

**Neighborhoods book a farmer's vegetables before harvest.**
Ekjot turns neighbors' advance bookings into one shipment from a named grower to a shared pickup point in Dhaka. Growers see committed demand before they pick; households know who grew their food.

**The Kintsugi Crew** · Aethermind 2026 · Agriculture / Agritech track · UN SDG targets **2.3** (small-scale producer income) and **12.3** (post-harvest food loss).

> **This is a static frontend mockup.** All names, prices, dates and AI forecasts are hard-coded demo values in `src/data/mock.js`. There is no backend, database, API, payment integration or AI model in this repository (Aethermind rulebook §3.2 and §5.3).

**Live demo:** https://tamjidul04.github.io/ekjot/

## The flow it demonstrates

1. A **grower leader** lists a crop for a farmer (including farmers with a feature phone or no phone) and sees an **AI harvest forecast** next to the farmer's own estimate.
2. **Households** in one apartment community reserve a share (e.g. 2.5 kg) and pay a demo deposit.
3. The batch fills toward the **50 kg dispatch threshold**. Below it, households choose the next batch or a refund.
4. The **Ekjot team** dispatches one shared trip, then marks the batch ready.
5. Households get an **SMS and a QR pickup code**, collect, confirm receipt, and the **farmer is paid**.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Requires Node 20+. Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Project structure

```
src/
  data/mock.js          demo data (shared)
  state/DemoContext.jsx in-memory demo state + actions, saved to localStorage (shared)
  components/index.jsx  shared UI: PhoneFrame, Button, Card, Badge, KgProgress,
                        StatusTimeline, AiForecastCard, PriceBreakdown, DemoBanner
  lib/format.js         Tk / kg / date helpers (shared)
  styles/               design tokens and component styles (shared)
  pages/Landing.jsx     role picker
  pages/household/      Person A: /buy, /buy/batch/:id, /buy/checkout/:id, /buy/orders, /buy/pickup/:orderId
  pages/grower/         Person B: /grow, /grow/new, /grow/listing/:id
  pages/ops/            Person B: /ops
```

The full build plan and screen specs are in [docs/MOCKUP_PLAN.md](docs/MOCKUP_PLAN.md).

## AI tools and third-party software (rulebook §7.2)

- **OpenAI Codex CLI** wrote the grower and ops screens.
- **Claude Code (Anthropic)** wrote the household screens, the বাংলা / English and Phone / Desktop switches, and the Dec 5 fixes. It also generated the project setup, shared components, demo data, demo state and page stubs.
- **Anthropic Claude** helped plan the mockup, write the screen prompts and prepare the pitch deck.
- **Pitch video:**
  - The voiceover is AI-generated with Microsoft Edge neural text-to-speech (en-US-AndrewMultilingualNeural) through the open-source **edge-tts** library.
  - The intro footage is AI-generated with **Google Veo 3** (via Gemini) and labelled on screen.
  - The demo scenes are frame-by-frame captures of the live mockup in headless Chrome.
  - **Claude Code** wrote the pipeline that times the scenes, captures the frames, animates the cards and assembles the video with **ffmpeg**. The pipeline is not part of this repo.
- Libraries: [React](https://react.dev), [React Router](https://reactrouter.com), [qrcode.react](https://github.com/zpao/qrcode.react), built with [Vite](https://vite.dev).
- **Playwright** was used for local browser checks in English and Bangla.

## License

[MIT](LICENSE) © 2026 The Kintsugi Crew
