import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DailyCollectionDetail from "./pages/DailyCollectionDetail";
import InvoiceDetail from "./pages/InvoiceDetail";
import DebtorsCreditorsDetail from "./pages/DebtorsCreditorsDetail";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login is the landing page */}
        
        <Route path="/" element={<Login />} />

        {/* Protected Dashboard and Detail Views */}
        <Route
          path="/dashboard"
          element={
              <Dashboard />
          }
        />
        <Route
          path="/dashboard/daily-collection"
          element={
              <DailyCollectionDetail />
          }
        />
        <Route
          path="/dashboard/invoice"
          element={
              <InvoiceDetail />
          }
        />
        <Route
          path="/dashboard/debtors-creditors"
          element={
              <DebtorsCreditorsDetail />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;