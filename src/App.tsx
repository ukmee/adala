/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import LegalLibrary from './pages/dashboard/LegalLibrary';
import MyCases from './pages/dashboard/MyCases';
import MySchedule from './pages/dashboard/MySchedule';
import Lawyers from './pages/dashboard/Lawyers';
import SmartAssistant from './pages/dashboard/SmartAssistant';
import Corporate from './pages/dashboard/Corporate';
import Profile from './pages/dashboard/Profile';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="library" element={<LegalLibrary />} />
          <Route path="cases" element={<MyCases />} />
          <Route path="schedule" element={<MySchedule />} />
          <Route path="lawyers" element={<Lawyers />} />
          <Route path="assistant" element={<SmartAssistant />} />
          <Route path="corporate" element={<Corporate />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}
