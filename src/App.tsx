import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Invoices from './pages/Invoices';
import Forecasting from './pages/Forecasting';
import Compliance from './pages/Compliance';
import Settings from './pages/Settings';
import DataManagement from './pages/DataManagement';
import Growth from './pages/Growth';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/forecasting" element={<Forecasting />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/data" element={<DataManagement />} />
          <Route path="/growth" element={<Growth />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
