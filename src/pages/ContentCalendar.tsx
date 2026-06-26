import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X, CheckCircle, Clock, FileText } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { CalendarEntry } from '@/types';
import EmptyState from '@/components/ui/EmptyState';

const statusColors = {
  Planned: { bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.2)', color: '#60a5fa' },
  Draft: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)', color: '#fbbf24' },
  Posted: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.2)', color: '#34d399' },
};

const formatColors: Record<string, string> = {
  Reel: '#9333ea',
  Carousel: '#3b82f6',
  'Static Post': '#06b6d4',
  'Story Series': '#8b5cf6',
};

export default function ContentCalendar() {
  const { calendar, setCalendar, report } = useApp();
  const [selected, setSelected] = useState<CalendarEntry | null>(null);

  const updateStatus = (id: string, status: CalendarEntry['status']) => {
    setCalendar(calendar.map(e => e.id === id ? { ...e, status } : e));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  if (calendar.length === 0) {
    return (
      <EmptyState
        icon={<Calendar size={40} color="#9333ea" />}
        title="No content calendar yet"
        description="Run a profile analysis to generate your 30-day content calendar."
        actionLabel="Analyze a Profile"
        actionPath="/app/analysis"
      />
    );
  }

  const posted = calendar.filter(e => e.status === 'Posted').length;
  const drafted = calendar.filter(e => e.status === 'Draft').length;
  const planned = calendar.filter(e => e.status === 'Planned').length;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #10b981, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={18} color="white" />
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Content Calendar</h1>
          </div>
          <p style={{ color: '#6060a0', fontSize: 14 }}>30-day plan for {report?.profile.businessName || 'your business'}</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 12 }}>
          {[
            { label: 'Posted', value: posted, color: '#10b981' },
            { label: 'Draft', value: drafted, color: '#f59e0b' },
            { label: 'Planned', value: planned, color: '#3b82f6' },
          ].map(stat => (
            <div key={stat.label} style={{
              padding: '10px 16px', borderRadius: 12, textAlign: 'center',
              background: `${stat.color}10`, border: `1px solid ${stat.color}25`,
            }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: 10, color: '#6060a0', fontWeight: 600 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: '#6060a0' }}>Content Progress</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#10b981' }}>{posted}/{calendar.length} posted</span>
        </div>
        <div style={{ height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(posted / calendar.length) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #10b981, #06b6d4)', borderRadius: 4 }}
          />
        </div>
      </div>

      {/* Calendar grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {calendar.map((entry, i) => {
          const formatColor = formatColors[entry.postType] || '#9333ea';
          const status = statusColors[entry.status];
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(entry)}
              whileHover={{ y: -2, borderColor: `${formatColor}33` }}
              style={{
                background: 'rgba(14,14,26,0.8)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14, padding: 18, cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#6060a0', marginBottom: 2 }}>{entry.dayOfWeek}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#f0f0ff' }}>{new Date(entry.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 6, background: status.bg, border: `1px solid ${status.border}`, color: status.color }}>
                  {entry.status}
                </span>
              </div>

              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '3px 8px', borderRadius: 6,
                background: `${formatColor}12`, border: `1px solid ${formatColor}25`,
                marginBottom: 8,
              }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: formatColor }}>{entry.postType}</span>
              </div>

              <div style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.4, fontWeight: 500 }}>{entry.topic}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(8px)', zIndex: 300,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: '#0e0e1a',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20, padding: 32, maxWidth: 560, width: '100%',
                boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#6060a0', marginBottom: 4 }}>
                    {selected.dayOfWeek} · {new Date(selected.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#f0f0ff' }}>{selected.topic}</div>
                </div>
                <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4040a0' }}>
                  <X size={20} />
                </button>
              </div>

              <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
                <span style={{ padding: '4px 12px', borderRadius: 8, background: `${formatColors[selected.postType] || '#9333ea'}15`, border: `1px solid ${formatColors[selected.postType] || '#9333ea'}30`, fontSize: 12, fontWeight: 600, color: formatColors[selected.postType] || '#9333ea' }}>
                  {selected.postType}
                </span>
                <span style={{ padding: '4px 12px', borderRadius: 8, background: statusColors[selected.status].bg, border: `1px solid ${statusColors[selected.status].border}`, fontSize: 12, fontWeight: 600, color: statusColors[selected.status].color }}>
                  {selected.status}
                </span>
              </div>

              {[
                { label: 'HOOK', content: selected.hook, icon: <Zap size={12} color="#9333ea" /> },
                { label: 'CAPTION IDEA', content: selected.captionIdea, icon: <FileText size={12} color="#3b82f6" /> },
              ].map(section => (
                <div key={section.label} style={{ marginBottom: 16, padding: '14px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>
                    {section.icon} {section.label}
                  </div>
                  <div style={{ fontSize: 13, color: '#a0a0c0', lineHeight: 1.6 }}>{section.content}</div>
                </div>
              ))}

              {/* Hashtags */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 10, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>HASHTAGS</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {selected.hashtags.map(tag => (
                    <span key={tag} style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(147,51,234,0.1)', border: '1px solid rgba(147,51,234,0.2)', fontSize: 11, color: '#c084fc' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status update buttons */}
              <div>
                <div style={{ fontSize: 11, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 10 }}>UPDATE STATUS</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['Planned', 'Draft', 'Posted'] as const).map(s => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selected.id, s)}
                      style={{
                        flex: 1, padding: '10px', borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                        background: selected.status === s ? statusColors[s].bg : 'rgba(255,255,255,0.03)',
                        border: selected.status === s ? `1px solid ${statusColors[s].border}` : '1px solid rgba(255,255,255,0.07)',
                        color: selected.status === s ? statusColors[s].color : '#6060a0',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      }}
                    >
                      {s === 'Posted' ? <CheckCircle size={13} /> : s === 'Draft' ? <Clock size={13} /> : <Calendar size={13} />}
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Zap({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
