import { motion } from 'framer-motion';
import { Users, Lightbulb } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import EmptyState from '@/components/ui/EmptyState';

export default function CompetitorsPage() {
  const { competitors, report } = useApp();

  if (competitors.length === 0) {
    return (
      <EmptyState
        icon={<Users size={40} color="#9333ea" />}
        title="No competitor data yet"
        description="Run a profile analysis to generate competitor intelligence for your industry."
        actionLabel="Analyze a Profile"
        actionPath="/app/analysis"
      />
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #8b5cf6, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Competitor Intelligence</h1>
        </div>
        <p style={{ color: '#6060a0', fontSize: 14 }}>
          Strategic analysis of {competitors.length} competitors in the {report?.profile.industry} space in {report?.profile.location}
        </p>
      </div>

      {/* Disclaimer */}
      <div style={{
        padding: '14px 18px', borderRadius: 12, marginBottom: 24,
        background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
        display: 'flex', alignItems: 'flex-start', gap: 10,
      }}>
        <Lightbulb size={16} color="#fbbf24" style={{ flexShrink: 0, marginTop: 1 }} />
        <div style={{ fontSize: 13, color: '#a0a0c0', lineHeight: 1.6 }}>
          <span style={{ fontWeight: 600, color: '#fbbf24' }}>Strategic Intelligence, Not Copying.</span> Use this data to find gaps in the market and opportunities where you can differentiate — not to replicate what competitors do.
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {competitors.map((comp, i) => (
          <motion.div
            key={comp.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ borderColor: 'rgba(139,92,246,0.25)' }}
            style={{
              background: 'rgba(14,14,26,0.8)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 18, padding: 28,
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 24, marginBottom: 20 }}>
              {/* Name + handle */}
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>{comp.name}</div>
                <div style={{ fontSize: 12, color: '#6060a0' }}>{comp.handle}</div>
                <div style={{ fontSize: 11, color: '#9333ea', fontWeight: 600, marginTop: 8 }}>
                  {report?.profile.location}
                </div>
              </div>

              {/* Stats */}
              {[
                { label: 'Est. Followers', value: comp.followers, color: '#3b82f6' },
                { label: 'Engagement Rate', value: comp.engagementRate, color: '#10b981' },
                { label: 'Posting Frequency', value: comp.postingFrequency, color: '#f59e0b' },
              ].map(stat => (
                <div key={stat.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 10, color: '#6060a0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>{stat.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {/* Strengths */}
              <div style={{ padding: '16px', borderRadius: 12, background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.12)' }}>
                <div style={{ fontSize: 11, color: '#10b981', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.04em' }}>What They Do Well</div>
                {comp.strengths.map(s => (
                  <div key={s} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#10b981', marginTop: 6, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.5 }}>{s}</span>
                  </div>
                ))}
              </div>

              {/* Strategy recommendation */}
              <div style={{ padding: '16px', borderRadius: 12, background: 'rgba(147,51,234,0.06)', border: '1px solid rgba(147,51,234,0.15)' }}>
                <div style={{ fontSize: 11, color: '#9333ea', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Your Strategy Recommendation</div>
                <div style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.7 }}>{comp.recommendation}</div>
              </div>
            </div>

            {/* Best content type badge */}
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, color: '#6060a0' }}>Best content type:</span>
              <span style={{
                padding: '4px 12px', borderRadius: 8,
                background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)',
                fontSize: 11, fontWeight: 600, color: '#60a5fa',
              }}>
                {comp.bestContentType}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
