// In-memory demo state, saved to localStorage so a page refresh keeps the demo.
// Pages read and change data ONLY through useDemo(). Shared file: don't edit
// it on your page branch; ask for a small separate PR.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as mock from '../data/mock.js';
import { addDays } from '../lib/format.js';

const STORAGE_KEY = 'ekjot-demo-v3'; // v2 added the Bangla fields; v3 adds batch b4 (ready to dispatch)
const DemoContext = createContext(null);

const initialState = () => ({
  batches: structuredClone(mock.batches),
  orders: structuredClone(mock.orders),
  growers: structuredClone(mock.growers),
  carrierQuoteTk: '',
});

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved?.batches ? saved : initialState();
  } catch {
    return initialState();
  }
};

const nextStatus = (status) => {
  const i = mock.BATCH_STEPS.findIndex((s) => s.key === status);
  return mock.BATCH_STEPS[Math.min(i + 1, mock.BATCH_STEPS.length - 1)].key;
};

export function DemoProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const api = useMemo(() => {
    const updateBatch = (batchId, fn) =>
      setState((s) => ({ ...s, batches: s.batches.map((b) => (b.id === batchId ? fn(b) : b)) }));
    const updateOrder = (orderId, fn) =>
      setState((s) => ({ ...s, orders: s.orders.map((o) => (o.id === orderId ? fn(o) : o)) }));

    return {
      // ---- read helpers ----
      getBatch: (id) => state.batches.find((b) => b.id === id),
      getGrower: (id) => state.growers.find((g) => g.id === id),
      getOrder: (id) => state.orders.find((o) => o.id === id),
      getPickupPoint: (id) => mock.pickupPoints.find((p) => p.id === id),
      ordersForBatch: (batchId) => state.orders.filter((o) => o.batchId === batchId),

      // ---- household actions ----
      /** Reserve kg in a batch. Returns the new order id. */
      reserveKg: (batchId, kg, paymentMethod) => {
        const id = `o${Date.now().toString(36)}`;
        setState((s) => ({
          ...s,
          batches: s.batches.map((b) => {
            if (b.id !== batchId) return b;
            const bookedKg = Math.min(b.bookedKg + kg, b.thresholdKg + 10);
            return { ...b, bookedKg, status: b.status === 'open' && bookedKg >= b.thresholdKg ? 'full' : b.status };
          }),
          orders: [
            ...s.orders,
            { id, batchId, kg, paymentMethod, pickupCode: `EKJ-${batchId.toUpperCase()}-${id.slice(-4).toUpperCase()}`, choice: null, collected: false },
          ],
        }));
        return id;
      },
      /** Underfilled batch: 'next' moves the order to the next batch, 'refund' refunds it. */
      chooseUnderfillOption: (orderId, choice) => updateOrder(orderId, (o) => ({ ...o, choice })),
      /** Household confirms pickup; the farmer is marked as paid for that batch. */
      confirmReceipt: (orderId) => {
        const order = state.orders.find((o) => o.id === orderId);
        updateOrder(orderId, (o) => ({ ...o, collected: true }));
        if (order) updateBatch(order.batchId, (b) => ({ ...b, status: 'collected', settled: true }));
      },

      // ---- grower leader actions ----
      /** Create a listing. Returns the new batch id. The forecast is a fixed demo value. */
      addListing: ({ growerId, crop, kg: listedKg, farmerHarvestEstimate, priceTkPerKg }) => {
        const id = `b${Date.now().toString(36)}`;
        const f = mock.DEMO_NEW_LISTING_FORECAST;
        setState((s) => ({
          ...s,
          batches: [
            ...s.batches,
            {
              id, crop, emoji: '🧺', growerId, pickupPointId: 'pp1',
              priceTkPerKg: Number(priceTkPerKg) || 40, listedKg: Number(listedKg) || 50,
              bookedKg: 0, thresholdKg: mock.PILOT.thresholdKg, status: 'open',
              farmerHarvestEstimate, harvestWindow: 'To be confirmed', harvestWindowBn: 'নিশ্চিত হয়নি',
              pickupWindow: 'To be scheduled', pickupWindowBn: 'সময় ঠিক হবে',
              forecast: { harvestDate: addDays(farmerHarvestEstimate, f.dayOffset), fillChancePct: f.fillChancePct, confidence: f.confidence, confidenceBn: f.confidenceBn },
              settled: false,
            },
          ],
        }));
        return id;
      },
      /** Leader adds a farmer who has a feature phone or no phone. Returns the grower id. */
      addGrower: ({ name, phone }) => {
        const id = `g${Date.now().toString(36)}`;
        setState((s) => ({ ...s, growers: [...s.growers, { id, name, village: 'Bogura cluster (demo)', villageBn: 'বগুড়া ক্লাস্টার (ডেমো)', phone, listedBy: 'leader' }] }));
        return id;
      },

      // ---- Ekjot team (ops) actions ----
      /**
       * Move a batch one step along BATCH_STEPS (full → harvested → … → ready).
       * An open batch only becomes full by reaching the 50 kg threshold, never by this action.
       */
      advanceBatch: (batchId) => updateBatch(batchId, (b) =>
        (b.status === 'open' && b.bookedKg < b.thresholdKg ? b : { ...b, status: nextStatus(b.status) })),
      /** Dispatch: mark a full or labelled batch as on the way to Dhaka. */
      dispatchBatch: (batchId) => updateBatch(batchId, (b) => ({ ...b, status: 'in_transit' })),
      /** Underfilled batch: offer households the next batch or a refund. */
      offerNextBatch: (batchId) => updateBatch(batchId, (b) => ({ ...b, underfilled: true })),
      setCarrierQuote: (tkValue) => setState((s) => ({ ...s, carrierQuoteTk: tkValue })),

      // ---- demo ----
      resetDemo: () => setState(initialState()),
    };
  }, [state]);

  const value = { ...state, ...api, PILOT: mock.PILOT, BATCH_STEPS: mock.BATCH_STEPS, pilotMetrics: mock.pilotMetrics, leader: mock.leader };
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo() must be used inside <DemoProvider>');
  return ctx;
}
