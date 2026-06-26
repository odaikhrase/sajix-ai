import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Search, Trash2, Copy, Filter } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { SavedItem } from '@/types';
import EmptyState from '@/components/ui/EmptyState';

const typeColors: Record<string, string> = {
  idea: '#9333ea',
  hook: '#3b82f6',
  caption: '#06b6d4',
  calendar: '#10b981',
  competitor: '#8b5cf6',
};

const typeLabels: Record<string, string> = {
  idea: '💡 Idea',
  hook: '⚡ Hook',
  caption: '📝 Caption',
  calendar: '📅 Calendar',
  competitor: '👥 Competitor',
};

export default function SavedPage() {
  const { savedItems, removeSaved, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = savedItems.filter(item => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.content.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || item.type === filter;
    return matchSearch && matchFilter;
  });

  const handleCopy = (item: SavedItem) => {
    navigator.clipboard.writeText(item.content);
    showToast('Copied to clipboard!', 'success');
  };

  if (savedItems.length === 0) {
    return (
      <EmptyState
        icon={<Bookmark size={40} color="#9333ea" />}
        title="Nothing saved yet"
        description="Save content ideas, hooks, captions, and more from anywhere in the app."
        actionLabel="Browse Content Ideas"
        actionPath="/app/content"
      />
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bookmark size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Saved</h1>
        </div>
        <p style={{ color: '#6060a0', fontSize: 14 }}>{savedItems.length} saved items</p>
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#4040a0' }} />
          <input
            type="text"
            placeholder="Search saved items..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', padding: '10px 14px 10px 34px', fontSize: 14, borderRadius: 10 }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'idea', 'hook', 'caption', 'calendar'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '8px 14px', borderRadius: 9, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                background: filter === f ? 'linear-gradient(135deg, #9333ea, #3b82f6)' : 'rgba(255,255,255,0.04)',
                color: filter === f ? 'white' : '#6060a0',
                textTransform: 'capitalize',
              }}
            >
              {f === 'all' ? 'All' : typeLabels[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#4040a0', fontSize: 14 }}>
          No items match your search
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {filtered.map((item, i) => {
            const color = typeColors[item.type] || '#9333ea';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  background: 'rgba(14,14,26,0.8)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16, padding: 20,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: 7,
                    background: `${color}15`, border: `1px solid ${color}30`,
                    fontSize: 11, fontWeight: 600, color,
                  }}>
                    {typeLabels[item.type]}
                  </span>
                  <span style={{ fontSize: 11, color: '#4040a0' }}>
                    {new Date(item.savedAt).toLocaleDateString()}
                  </span>
                </div>

                <div style={{ fontSize: 13, fontWeight: 600, color: '#f0f0ff', marginBottom: 8, lineHeight: 1.4 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: '#6060a0', lineHeight: 1.6, marginBottom: 14 }}>
                  {item.content.slice(0, 120)}{item.content.length > 120 ? '...' : ''}
                </div>

                {item.tags.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                    {item.tags.filter(Boolean).map(tag => (
                      <span key={tag} style={{ padding: '2px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.04)', fontSize: 10, color: '#4040a0' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => handleCopy(item)}
                    style={{
                      flex: 1, padding: '8px', borderRadius: 9, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                      color: '#a0a0c0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}
                  >
                    <Copy size={12} /> Copy
                  </button>
                  <button
                    onClick={() => removeSaved(item.id)}
                    style={{
                      padding: '8px 12px', borderRadius: 9, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                      background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)',
                      color: '#f87171', display: 'flex', alignItems: 'center', gap: 6,
                    }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
