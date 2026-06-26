import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('localStorage error:', error);
    }
  };

  return [storedValue, setValue] as const;
}

export function useAnalysisData() {
  const [report, setReport] = useLocalStorage<object | null>('sajix_report', null);
  const [ideas, setIdeas] = useLocalStorage<object[]>('sajix_ideas', []);
  const [hooks, setHooks] = useLocalStorage<object[]>('sajix_hooks', []);
  const [captions, setCaptions] = useLocalStorage<object[]>('sajix_captions', []);
  const [trends, setTrends] = useLocalStorage<object[]>('sajix_trends', []);
  const [competitors, setCompetitors] = useLocalStorage<object[]>('sajix_competitors', []);
  const [calendar, setCalendar] = useLocalStorage<object[]>('sajix_calendar', []);
  const [analytics, setAnalytics] = useLocalStorage<object | null>('sajix_analytics', null);
  const [savedItems, setSavedItems] = useLocalStorage<object[]>('sajix_saved', []);
  const [settings, setSettings] = useLocalStorage<object>('sajix_settings', { theme: 'dark', plan: 'Free', notifications: true });

  return {
    report, setReport,
    ideas, setIdeas,
    hooks, setHooks,
    captions, setCaptions,
    trends, setTrends,
    competitors, setCompetitors,
    calendar, setCalendar,
    analytics, setAnalytics,
    savedItems, setSavedItems,
    settings, setSettings,
  };
}
