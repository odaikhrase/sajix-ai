import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Bookmark, BookmarkCheck, TrendingUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import EmptyState from '@/components/ui/EmptyState';

export default function TrendsPage() {
  const { trends, saveItem, showToast, report } = useApp();
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const handleSave = (id: string, name: string, idea: string) => {
    if (savedIds.has(id)) return;
    setSavedIds(prev => new Set([...prev, id]));
    saveItem({ type: 'idea', title: name, content: idea, tags: ['Trend', report?.profile.industry || ''] });
  };

  if (trends.length === 0) {
    return (
      <EmptyState
        icon={<TrendingUp size={40} color="#9333ea" />}
        title="No trend data yet"
        description="Run a profile analysis to get trend recommendations specific to your industry."
        actionLabel="Analyze a Profile"
        actionPath="/app/analysis"
      />
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Trending Topics</h1>
        </div>
        <p style={{ color: '#6060a0', fontSize: 14 }}>
          AI-curated trends most relevant to {report?.profile.industry || 'your industry'} right now
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {trends.map((trend, i) => {
          const isSaved = savedIds.has(trend.id);
          return (
            <motion.div
              key={trend.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -2, borderColor: 'rgba(59,130,246,0.3)' }}
              style={{
                background: 'rgba(14,14,26,0.8)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 18, padding: 24,
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>{trend.name}</div>
                  <div style={{ fontSize: 11, color: '#6060a0' }}>{trend.platform}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 10, color: '#6060a0', marginBottom: 4 }}>Popularity</div>
                  <div style={{
                    fontSize: 18, fontWeight: 800,
                    background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  }}>
                    {trend.popularity}%
                  </div>
                </div>
              </div>

              {/* Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                {[
                  { label: 'Platform Popularity', value: trend.popularity, color: '#9333ea' },
                  { label: 'Relevance to Your Niche', value: trend.relevance, color: '#3b82f6' },
                ].map(bar => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: '#6060a0' }}>{bar.label}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: bar.color }}>{bar.value}%</span>
                    </div>
                    <div style={{ height: 5, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.value}%` }}
                        transition={{ delay: i * 0.07 + 0.3, duration: 0.8, ease: 'easeOut' }}
                        style={{ height: '100%', background: `linear-gradient(90deg, ${bar.color}, ${bar.color}66)`, borderRadius: 3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.12)', marginBottom: 12 }}>
                <div style={{ fontSize: 10, color: '#3b82f6', fontWeight: 600, marginBottom: 4 }}>WHY IT WORKS</div>
                <div style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.6 }}>{trend.whyItWorks}</div>
              </div>

              <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(147,51,234,0.06)', border: '1px solid rgba(147,51,234,0.12)', marginBottom: 16 }}>
                <div style={{ fontSize: 10, color: '#9333ea', fontWeight: 600, marginBottom: 4 }}>CONTENT IDEA</div>
                <div style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.6 }}>{trend.suggestedIdea}</div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => { navigator.clipboard.writeText(trend.suggestedIdea); showToast('Idea copied!', 'success'); }}
                  style={{
                    flex: 1, padding: '9px', borderRadius: 9, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                    color: '#a0a0c0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}
                >
                  <Copy size={12} /> Copy Idea
                </button>
                <button
                  onClick={() => handleSave(trend.id, trend.name, trend.suggestedIdea)}
                  style={{
                    flex: 1, padding: '9px', borderRadius: 9, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                    background: isSaved ? 'rgba(147,51,234,0.15)' : 'rgba(255,255,255,0.04)',
                    border: isSaved ? '1px solid rgba(147,51,234,0.3)' : '1px solid rgba(255,255,255,0.08)',
                    color: isSaved ? '#c084fc' : '#a0a0c0',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}
                >
                  {isSaved ? <BookmarkCheck size={12} /> : <Bookmark size={12} />}
                  {isSaved ? 'Saved' : 'Use Trend'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
