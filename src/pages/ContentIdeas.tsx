import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Bookmark, BookmarkCheck, Sparkles, Film, Image, MessageCircle, Layers } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { ContentIdea } from '@/types';
import EmptyState from '@/components/ui/EmptyState';

const formatIcons = { Reel: Film, 'Static Post': Image, Story: MessageCircle, Carousel: Layers };
const formatColors = { Reel: '#9333ea', 'Static Post': '#3b82f6', Story: '#06b6d4', Carousel: '#8b5cf6' };
const difficultyColors = { Easy: '#10b981', Medium: '#f59e0b', Hard: '#ef4444' };

const tabs = ['All', 'Reel', 'Static Post', 'Story', 'Carousel'];

export default function ContentIdeasPage() {
  const { ideas, saveItem, showToast, report } = useApp();
  const [activeTab, setActiveTab] = useState('All');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const filtered = activeTab === 'All' ? ideas : ideas.filter(i => i.format === activeTab);

  const handleCopy = (idea: ContentIdea) => {
    navigator.clipboard.writeText(`${idea.title}\n\n${idea.description}\n\nHook: ${idea.hook}`);
    showToast('Copied to clipboard!', 'success');
  };

  const handleSave = (idea: ContentIdea) => {
    if (savedIds.has(idea.id)) return;
    setSavedIds(prev => new Set([...prev, idea.id]));
    saveItem({
      type: 'idea',
      title: idea.title,
      content: `${idea.description}\n\nHook: ${idea.hook}`,
      tags: [idea.format, idea.difficulty, report?.profile.industry || ''],
    });
  };

  if (ideas.length === 0) {
    return (
      <EmptyState
        icon={<Sparkles size={40} color="#9333ea" />}
        title="No content ideas yet"
        description="Run a profile analysis first to generate 20+ tailored content ideas for your business."
        actionLabel="Analyze a Profile"
        actionPath="/app/analysis"
      />
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Content Ideas</h1>
        </div>
        <p style={{ color: '#6060a0', fontSize: 14 }}>
          {ideas.length} AI-generated ideas tailored for {report?.profile.businessName || 'your business'}
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
              background: activeTab === tab ? 'linear-gradient(135deg, #9333ea, #3b82f6)' : 'rgba(255,255,255,0.04)',
              color: activeTab === tab ? 'white' : '#6060a0',
              transition: 'all 0.2s ease',
            }}
          >
            {tab} {tab !== 'All' && `(${ideas.filter(i => i.format === tab).length})`}
          </button>
        ))}
      </div>

      {/* Ideas grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((idea, i) => {
            const FormatIcon = formatIcons[idea.format as keyof typeof formatIcons] || Film;
            const formatColor = formatColors[idea.format as keyof typeof formatColors] || '#9333ea';
            const isSaved = savedIds.has(idea.id);

            return (
              <motion.div
                key={idea.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                style={{
                  background: 'rgba(14,14,26,0.8)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16, padding: 20,
                  display: 'flex', flexDirection: 'column', gap: 12,
                  transition: 'border-color 0.2s ease',
                }}
                whileHover={{ borderColor: `${formatColor}33`, y: -2 }}
              >
                {/* Format badge + difficulty */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '4px 10px', borderRadius: 8,
                    background: `${formatColor}15`, border: `1px solid ${formatColor}30`,
                  }}>
                    <FormatIcon size={11} color={formatColor} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: formatColor }}>{idea.format}</span>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 6,
                    background: `${difficultyColors[idea.difficulty]}15`,
                    color: difficultyColors[idea.difficulty],
                    border: `1px solid ${difficultyColors[idea.difficulty]}30`,
                  }}>
                    {idea.difficulty}
                  </span>
                </div>

                {/* Title & description */}
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', marginBottom: 6, lineHeight: 1.3 }}>{idea.title}</div>
                  <div style={{ fontSize: 12, color: '#6060a0', lineHeight: 1.6 }}>{idea.description}</div>
                </div>

                {/* Hook */}
                <div style={{
                  padding: '10px 12px', borderRadius: 10,
                  background: 'rgba(147,51,234,0.06)', border: '1px solid rgba(147,51,234,0.12)',
                }}>
                  <div style={{ fontSize: 10, color: '#9333ea', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Hook</div>
                  <div style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.5, fontStyle: 'italic' }}>"{idea.hook}"</div>
                </div>

                {/* Engagement estimate */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
                  <span style={{ fontSize: 11, color: '#6060a0' }}>Est. reach: {idea.estimatedEngagement}</span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <button
                    onClick={() => handleCopy(idea)}
                    style={{
                      flex: 1, padding: '8px', borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                      color: '#a0a0c0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}
                  >
                    <Copy size={12} /> Copy
                  </button>
                  <button
                    onClick={() => handleSave(idea)}
                    style={{
                      flex: 1, padding: '8px', borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                      background: isSaved ? 'rgba(147,51,234,0.15)' : 'rgba(255,255,255,0.04)',
                      border: isSaved ? '1px solid rgba(147,51,234,0.3)' : '1px solid rgba(255,255,255,0.08)',
                      color: isSaved ? '#c084fc' : '#a0a0c0',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}
                  >
                    {isSaved ? <BookmarkCheck size={12} /> : <Bookmark size={12} />}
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
