import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import AppLayout from '@/components/layout/AppLayout';
import LandingPage from '@/pages/LandingPage';
import Dashboard from '@/pages/Dashboard';
import ProfileAnalysis from '@/pages/ProfileAnalysis';
import ContentIdeas from '@/pages/ContentIdeas';
import ViralHooks from '@/pages/ViralHooks';
import TrendsPage from '@/pages/TrendsPage';
import CompetitorsPage from '@/pages/CompetitorsPage';
import ContentCalendar from '@/pages/ContentCalendar';
import AnalyticsPage from '@/pages/AnalyticsPage';
import SavedPage from '@/pages/SavedPage';
import SettingsPage from '@/pages/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="analysis" element={<ProfileAnalysis />} />
            <Route path="content" element={<ContentIdeas />} />
            <Route path="hooks" element={<ViralHooks />} />
            <Route path="trends" element={<TrendsPage />} />
            <Route path="competitors" element={<CompetitorsPage />} />
            <Route path="calendar" element={<ContentCalendar />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="saved" element={<SavedPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
