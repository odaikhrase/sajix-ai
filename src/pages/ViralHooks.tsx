import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Bookmark, BookmarkCheck, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { ViralHook } from '@/types';
import EmptyState from '@/components/ui/EmptyState';

const categoryColors: Record<string, string> = {
  Funny: '#f59e0b',
  Educational: '#3b82f6',
  Emotional: '#ec4899',
  Sales: '#10b981',
  Community: '#8b5cf6',
  Controversial: '#ef4444',
};

const categoryEmojis: Record<string, string> = {
  Funny: '😂',
  Educational: '📚',
  Emotional: '❤️',
  Sales: '💰',
  Community: '🤝',
  Controversial: '🔥',
};

const filterTabs = ['All', 'Funny', 'Educational', 'Emotional', 'Sales', 'Community', 'Controversial'];

export default function ViralHooksPage() {
  const { hooks, saveItem, showToast, report } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const filtered = activeFilter === 'All' ? hooks : hooks.filter(h => h.category === activeFilter);

  const handleCopy = (hook: ViralHook) => {
    navigator.clipboard.writeText(hook.text);
    showToast('Hook copied!', 'success');
  };

  const handleSave = (hook: ViralHook) => {
    if (savedIds.has(hook.id)) return;
    setSavedIds(prev => new Set([...prev, hook.id]));
    saveItem({ type: 'hook', title: hook.text.slice(0, 50) + '...', content: hook.text, tags: [hook.category, report?.profile.industry || ''] });
  };

  if (hooks.length === 0) {
    return (
      <EmptyState
        icon={<Zap size={40} color="#9333ea" />}
        title="No viral hooks yet"
        description="Run a profile analysis to generate 24 custom viral hooks for your business."
        actionLabel="Analyze a Profile"
        actionPath="/app/analysis"
      />
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #9333ea, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Viral Hooks</h1>
        </div>
        <p style={{ color: '#6060a0', fontSize: 14 }}>
          {hooks.length} scroll-stopping hooks generated for {report?.profile.businessName || 'your business'}
        </p>
      </div>

      {/* Category stats */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        {filterTabs.slice(1).map(cat => {
          const count = hooks.filter(h => h.category === cat).length;
          const color = categoryColors[cat];
          return (
            <div key={cat} style={{
              padding: '8px 16px', borderRadius: 10, cursor: 'pointer',
              background: `${color}12`, border: `1px solid ${color}30`,
              fontSize: 12, fontWeight: 600, color,
              display: 'flex', alignItems: 'center', gap: 6,
            }}
              onClick={() => setActiveFilter(cat === activeFilter ? 'All' : cat)}
            >
              {categoryEmojis[cat]} {cat} ({count})
            </div>
          );
        })}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {filterTabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            style={{
              padding: '7px 16px', borderRadius: 9, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
              background: activeFilter === tab ? 'linear-gradient(135deg, #9333ea, #ec4899)' : 'rgba(255,255,255,0.04)',
              color: activeFilter === tab ? 'white' : '#6060a0',
              transition: 'all 0.2s ease',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Hooks grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((hook, i) => {
            const color = categoryColors[hook.category] || '#9333ea';
            const isSaved = savedIds.has(hook.id);

            return (
              <motion.div
                key={hook.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                whileHover={{ y: -2, borderColor: `${color}33` }}
                style={{
                  background: 'rgba(14,14,26,0.8)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16, padding: 22,
                  transition: 'all 0.2s ease',
                  display: 'flex', flexDirection: 'column', gap: 14,
                }}
              >
                {/* Category + effectiveness */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '4px 10px', borderRadius: 8,
                    background: `${color}15`, border: `1px solid ${color}30`,
                  }}>
                    <span style={{ fontSize: 12 }}>{categoryEmojis[hook.category]}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color }}>{hook.category}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 40, height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${hook.effectiveness}%`, background: color, borderRadius: 2 }} />
                    </div>
                    <span style={{ fontSize: 11, color, fontWeight: 600 }}>{hook.effectiveness}%</span>
                  </div>
                </div>

                {/* Hook text */}
                <div style={{
                  fontSize: 15, color: '#f0f0ff', lineHeight: 1.55, fontWeight: 500,
                  padding: '14px 16px', borderRadius: 12,
                  background: `${color}08`, border: `1px solid ${color}15`,
                  flex: 1,
                }}>
                  "{hook.text}"
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => handleCopy(hook)}
                    style={{
                      flex: 1, padding: '9px', borderRadius: 9, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                      color: '#a0a0c0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <Copy size={13} /> Copy Hook
                  </button>
                  <button
                    onClick={() => handleSave(hook)}
                    style={{
                      flex: 1, padding: '9px', borderRadius: 9, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                      background: isSaved ? `${color}20` : 'rgba(255,255,255,0.04)',
                      border: isSaved ? `1px solid ${color}40` : '1px solid rgba(255,255,255,0.08)',
                      color: isSaved ? color : '#a0a0c0',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {isSaved ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
