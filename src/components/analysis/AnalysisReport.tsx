import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, TrendingUp, Target, Clock, RotateCcw, ChevronRight, Star } from 'lucide-react';
import type { AnalysisReport } from '@/types';

interface Props {
  report: AnalysisReport;
  onNewAnalysis: () => void;
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: '#a0a0c0' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>{value}</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${color}, ${color}88)`, borderRadius: 3 }}
        />
      </div>
    </div>
  );
}

export default function AnalysisReport({ report, onNewAnalysis }: Props) {
  const { profile, scores, contentPillars, strengths, weaknesses, opportunities, postingStrategy, nextSteps } = report;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 12, color: '#9333ea', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 6 }}>
            AI Strategy Report
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4 }}>
            {profile.businessName}
          </h1>
          <div style={{ fontSize: 14, color: '#6060a0' }}>
            {profile.industry} · {profile.location} · Generated {new Date(report.createdAt).toLocaleDateString()}
          </div>
        </div>
        <button
          onClick={onNewAnalysis}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 18px', borderRadius: 10,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            color: '#a0a0c0', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}
        >
          <RotateCcw size={14} /> New Analysis
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Score cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
          {[
            { label: 'Engagement Score', value: scores.engagement, color: '#9333ea', icon: '🎯' },
            { label: 'Consistency', value: scores.consistency, color: '#3b82f6', icon: '📅' },
            { label: 'Growth Potential', value: scores.growthPotential, color: '#06b6d4', icon: '📈' },
            { label: 'Content Quality', value: scores.contentQuality, color: '#8b5cf6', icon: '✨' },
            { label: 'Audience Fit', value: scores.audienceAlignment, color: '#10b981', icon: '🎭' },
          ].map(score => (
            <motion.div
              key={score.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                background: 'rgba(14,14,26,0.8)',
                border: `1px solid ${score.color}22`,
                borderRadius: 16, padding: '20px 16px', textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 8 }}>{score.icon}</div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ fontSize: 32, fontWeight: 900, color: score.color, letterSpacing: '-0.02em', lineHeight: 1 }}
              >
                {score.value}
              </motion.div>
              <div style={{ fontSize: 10, color: '#6060a0', marginTop: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {score.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          {/* Business Overview */}
          <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 28 }}>
            <SectionTitle icon="🏢" title="Business Overview" />
            <p style={{ fontSize: 14, color: '#a0a0c0', lineHeight: 1.8, marginBottom: 20 }}>{report.overview}</p>

            <SectionTitle icon="🎯" title="Target Audience Insight" />
            <p style={{ fontSize: 14, color: '#a0a0c0', lineHeight: 1.8 }}>{report.targetAudienceInsight}</p>
          </div>

          {/* Scores detail */}
          <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 28 }}>
            <SectionTitle icon="📊" title="Performance Scores" />
            <ScoreBar label="Engagement Score" value={scores.engagement} color="#9333ea" />
            <ScoreBar label="Consistency Score" value={scores.consistency} color="#3b82f6" />
            <ScoreBar label="Growth Potential" value={scores.growthPotential} color="#06b6d4" />
            <ScoreBar label="Content Quality" value={scores.contentQuality} color="#8b5cf6" />
            <ScoreBar label="Audience Alignment" value={scores.audienceAlignment} color="#10b981" />

            <div style={{
              marginTop: 20, padding: '14px 16px', borderRadius: 12,
              background: 'rgba(147,51,234,0.08)', border: '1px solid rgba(147,51,234,0.15)',
            }}>
              <div style={{ fontSize: 12, color: '#9333ea', fontWeight: 600, marginBottom: 4 }}>Overall Rating</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={i <= 4 ? '#f59e0b' : 'none'} color="#f59e0b" />)}
                <span style={{ fontSize: 13, color: '#a0a0c0', marginLeft: 4 }}>4.0 / 5.0</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Pillars */}
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 28 }}>
          <SectionTitle icon="🏛️" title="Content Pillars" />
          <p style={{ fontSize: 13, color: '#6060a0', marginBottom: 20 }}>These 5 pillars form the foundation of your Instagram content strategy.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
            {contentPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                style={{
                  padding: '20px 16px',
                  borderRadius: 14,
                  background: 'rgba(147,51,234,0.05)',
                  border: '1px solid rgba(147,51,234,0.12)',
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>{pillar.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#f0f0ff', marginBottom: 8, lineHeight: 1.3 }}>{pillar.title}</div>
                <div style={{ fontSize: 11, color: '#6060a0', lineHeight: 1.6, marginBottom: 12 }}>{pillar.description}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {pillar.examples.slice(0, 2).map(ex => (
                    <div key={ex} style={{ fontSize: 10, color: '#4040a0', background: 'rgba(255,255,255,0.03)', borderRadius: 6, padding: '4px 8px' }}>
                      → {ex}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SWOT + Opportunities */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: 16, padding: 24 }}>
            <SectionTitle icon="💪" title="Strengths" color="#10b981" />
            {strengths.map(s => (
              <div key={s} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <CheckCircle size={13} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: '#a0a0c0', lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 16, padding: 24 }}>
            <SectionTitle icon="⚠️" title="Areas to Improve" color="#ef4444" />
            {weaknesses.map(w => (
              <div key={w} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <AlertCircle size={13} color="#f87171" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: '#a0a0c0', lineHeight: 1.5 }}>{w}</span>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: 16, padding: 24 }}>
            <SectionTitle icon="🚀" title="Growth Opportunities" color="#3b82f6" />
            {opportunities.slice(0, 5).map(o => (
              <div key={o} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <TrendingUp size={13} color="#60a5fa" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: '#a0a0c0', lineHeight: 1.5 }}>{o}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Posting Strategy */}
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 28 }}>
          <SectionTitle icon="📅" title="Recommended Posting Strategy" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 11, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Frequency</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#f0f0ff', padding: '10px 14px', background: 'rgba(147,51,234,0.08)', borderRadius: 10, border: '1px solid rgba(147,51,234,0.15)' }}>
                {postingStrategy.frequency}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Best Times</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {postingStrategy.bestTimes.map(t => (
                  <div key={t} style={{ fontSize: 13, color: '#a0a0c0', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={12} color="#3b82f6" /> {t}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Priority Formats</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {postingStrategy.formats.map(f => (
                  <div key={f} style={{ fontSize: 13, color: '#a0a0c0', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <ChevronRight size={12} color="#06b6d4" /> {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p style={{ fontSize: 14, color: '#6060a0', lineHeight: 1.7, padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, borderLeft: '3px solid #9333ea' }}>
            {postingStrategy.description}
          </p>
        </div>

        {/* Next Steps */}
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 28 }}>
          <SectionTitle icon="✅" title="Recommended Next Steps" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {nextSteps.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{
                  display: 'flex', gap: 12, alignItems: 'flex-start',
                  padding: '14px 16px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 800, color: 'white', flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                <span style={{ fontSize: 13, color: '#a0a0c0', lineHeight: 1.5 }}>{step}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SectionTitle({ icon, title, color }: { icon: string; title: string; color?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      <h3 style={{ fontSize: 15, fontWeight: 700, color: color || '#f0f0ff', letterSpacing: '-0.01em' }}>{title}</h3>
    </div>
  );
}
