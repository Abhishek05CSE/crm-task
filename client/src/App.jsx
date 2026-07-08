import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Websites from './pages/Websites';
import Funnels from './pages/Funnels';
import Courses from './pages/Courses';
import CRM from './pages/CRM';
import Team from './pages/Team';
import Domains from './pages/Domains';
import SalesHub from './pages/SalesHub';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/websites" element={<Websites />} />
          <Route path="/funnels" element={<Funnels />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/sales-hub" element={<SalesHub />} />
          <Route path="/team" element={<Team />} />
          <Route path="/domains" element={<Domains />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;
