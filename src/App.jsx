// All routes. Each page lives in its owner's folder:
//   Person A -> src/pages/household/   Person B -> src/pages/grower/ and src/pages/ops/
// Shared file: add a route here only through a small separate PR.
import { Routes, Route, Navigate } from 'react-router-dom';
import { DemoBanner, RoleSwitcher } from './components';
import Landing from './pages/Landing.jsx';

import Batches from './pages/household/Batches.jsx';
import BatchDetail from './pages/household/BatchDetail.jsx';
import Checkout from './pages/household/Checkout.jsx';
import MyOrders from './pages/household/MyOrders.jsx';
import Pickup from './pages/household/Pickup.jsx';

import LeaderHome from './pages/grower/LeaderHome.jsx';
import NewListing from './pages/grower/NewListing.jsx';
import ListingStatus from './pages/grower/ListingStatus.jsx';

import OpsDashboard from './pages/ops/OpsDashboard.jsx';

export default function App() {
  return (
    <div className="app">
      <DemoBanner />
      <RoleSwitcher />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Landing />} />

          {/* Person A: household flow */}
          <Route path="/buy" element={<Batches />} />
          <Route path="/buy/batch/:id" element={<BatchDetail />} />
          <Route path="/buy/checkout/:id" element={<Checkout />} />
          <Route path="/buy/orders" element={<MyOrders />} />
          <Route path="/buy/pickup/:orderId" element={<Pickup />} />

          {/* Person B: grower leader + Ekjot team */}
          <Route path="/grow" element={<LeaderHome />} />
          <Route path="/grow/new" element={<NewListing />} />
          <Route path="/grow/listing/:id" element={<ListingStatus />} />
          <Route path="/ops" element={<OpsDashboard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
