import React, { createContext, useContext, useState, useCallback } from 'react';
import type { AnalysisReport, ContentIdea, ViralHook, Caption, Trend, Competitor, CalendarEntry, AnalyticsData, SavedItem, BusinessProfile } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { generateId } from '@/lib/utils';

interface AppContextType {
  report: AnalysisReport | null;
  setReport: (r: AnalysisReport | null) => void;
  ideas: ContentIdea[];
  setIdeas: (i: ContentIdea[]) => void;
  hooks: ViralHook[];
  setHooks: (h: ViralHook[]) => void;
  captions: Caption[];
  setCaptions: (c: Caption[]) => void;
  trends: Trend[];
  setTrends: (t: Trend[]) => void;
  competitors: Competitor[];
  setCompetitors: (c: Competitor[]) => void;
  calendar: CalendarEntry[];
  setCalendar: (c: CalendarEntry[]) => void;
  analytics: AnalyticsData | null;
  setAnalytics: (a: AnalyticsData | null) => void;
  savedItems: SavedItem[];
  saveItem: (item: Omit<SavedItem, 'id' | 'savedAt'>) => void;
  removeSaved: (id: string) => void;
  hasAnalysis: boolean;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [report, setReport] = useLocalStorage<AnalysisReport | null>('sajix_report', null);
  const [ideas, setIdeas] = useLocalStorage<ContentIdea[]>('sajix_ideas', []);
  const [hooks, setHooks] = useLocalStorage<ViralHook[]>('sajix_hooks', []);
  const [captions, setCaptions] = useLocalStorage<Caption[]>('sajix_captions', []);
  const [trends, setTrends] = useLocalStorage<Trend[]>('sajix_trends', []);
  const [competitors, setCompetitors] = useLocalStorage<Competitor[]>('sajix_competitors', []);
  const [calendar, setCalendar] = useLocalStorage<CalendarEntry[]>('sajix_calendar', []);
  const [analytics, setAnalytics] = useLocalStorage<AnalyticsData | null>('sajix_analytics', null);
  const [savedItems, setSavedItems] = useLocalStorage<SavedItem[]>('sajix_saved', []);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = generateId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const saveItem = useCallback((item: Omit<SavedItem, 'id' | 'savedAt'>) => {
    const newItem: SavedItem = {
      ...item,
      id: generateId(),
      savedAt: new Date().toISOString(),
    };
    setSavedItems(prev => [newItem, ...prev]);
    showToast('Saved successfully!', 'success');
  }, [setSavedItems, showToast]);

  const removeSaved = useCallback((id: string) => {
    setSavedItems(prev => prev.filter(item => item.id !== id));
    showToast('Removed from saved', 'info');
  }, [setSavedItems, showToast]);

  const hasAnalysis = report !== null;

  return (
    <AppContext.Provider value={{
      report, setReport,
      ideas, setIdeas,
      hooks, setHooks,
      captions, setCaptions,
      trends, setTrends,
      competitors, setCompetitors,
      calendar, setCalendar,
      analytics, setAnalytics,
      savedItems, saveItem, removeSaved,
      hasAnalysis,
      toasts, showToast,
    }}>
      {children}
      {/* Toast container */}
      <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {toasts.map(toast => (
          <div key={toast.id} style={{
            padding: '12px 20px',
            borderRadius: 12,
            background: toast.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : toast.type === 'error' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(59, 130, 246, 0.15)',
            border: `1px solid ${toast.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : toast.type === 'error' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(59, 130, 246, 0.3)'}`,
            color: toast.type === 'success' ? '#34d399' : toast.type === 'error' ? '#f87171' : '#60a5fa',
            fontSize: 14,
            fontWeight: 500,
            backdropFilter: 'blur(12px)',
            animation: 'slideIn 0.3s ease',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}>
            {toast.type === 'success' ? '✅ ' : toast.type === 'error' ? '❌ ' : 'ℹ️ '}{toast.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
