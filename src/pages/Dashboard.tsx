import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, AtSign, Sparkles, Zap, TrendingUp, Users, Calendar, BarChart3, Bookmark, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const quickLinks = [
  { icon: AtSign, label: 'Profile Analysis', path: '/app/analysis', color: '#9333ea', desc: 'Analyze your Instagram profile' },
  { icon: Sparkles, label: 'Content Ideas', path: '/app/content', color: '#3b82f6', desc: 'Get 20+ tailored content ideas' },
  { icon: Zap, label: 'Viral Hooks', path: '/app/hooks', color: '#ec4899', desc: 'Generate scroll-stopping hooks' },
  { icon: TrendingUp, label: 'Trends', path: '/app/trends', color: '#06b6d4', desc: 'Discover trending topics' },
  { icon: Users, label: 'Competitors', path: '/app/competitors', color: '#8b5cf6', desc: 'Analyze the competition' },
  { icon: Calendar, label: 'Calendar', path: '/app/calendar', color: '#10b981', desc: 'View your content schedule' },
  { icon: BarChart3, label: 'Analytics', path: '/app/analytics', color: '#f59e0b', desc: 'Track your performance' },
  { icon: Bookmark, label: 'Saved', path: '/app/saved', color: '#6060a0', desc: 'Access your saved items' },
];

export default function Dashboard() {
  const { report, hasAnalysis, ideas, hooks, savedItems, calendar } = useApp();
  const navigate = useNavigate();

  const posted = calendar.filter(e => e.status === 'Posted').length;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* Welcome banner */}
      <div style={{
        padding: '32px 36px', borderRadius: 20, marginBottom: 28,
        background: 'linear-gradient(135deg, rgba(147,51,234,0.15), rgba(59,130,246,0.1), rgba(6,182,212,0.08))',
        border: '1px solid rgba(147,51,234,0.2)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 12, color: '#9333ea', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
            Welcome to Sajix AI
          </div>
          {hasAnalysis && report ? (
            <>
              <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 6 }}>
                {report.profile.businessName}
              </h1>
              <p style={{ color: '#6060a0', fontSize: 14 }}>
                {report.profile.industry} · {report.profile.location} · Strategy generated {new Date(report.createdAt).toLocaleDateString()}
              </p>
            </>
          ) : (
            <>
              <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 6 }}>
                Your AI Strategy Hub
              </h1>
              <p style={{ color: '#6060a0', fontSize: 14 }}>Start by analyzing your Instagram profile to unlock your complete strategy.</p>
            </>
          )}
        </div>
        <button
          onClick={() => navigate('/app/analysis')}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '14px 28px', borderRadius: 14,
            background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
            border: 'none', color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(147,51,234,0.3)',
            whiteSpace: 'nowrap',
          }}
        >
          <Sparkles size={16} />
          {hasAnalysis ? 'New Analysis' : 'Analyze Profile'}
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Stats row (only show if analysis exists) */}
      {hasAnalysis && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
          {[
            { label: 'Content Ideas', value: ideas.length, color: '#9333ea', icon: Sparkles },
            { label: 'Viral Hooks', value: hooks.length, color: '#3b82f6', icon: Zap },
            { label: 'Saved Items', value: savedItems.length, color: '#06b6d4', icon: Bookmark },
            { label: 'Posts Scheduled', value: calendar.length - posted, color: '#10b981', icon: Calendar },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'rgba(14,14,26,0.8)',
              border: `1px solid ${stat.color}18`,
              borderRadius: 16, padding: '20px 18px',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <stat.icon size={18} color={stat.color} />
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: '#6060a0', marginTop: 4 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI Scores (if report exists) */}
      {hasAnalysis && report && (
        <div style={{ marginBottom: 28, background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff' }}>AI Strategy Scores</div>
            <button onClick={() => navigate('/app/analysis')} style={{ fontSize: 12, color: '#9333ea', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>View Full Report →</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
            {Object.entries(report.scores).map(([key, value]) => {
              const labels: Record<string, string> = { engagement: 'Engagement', consistency: 'Consistency', growthPotential: 'Growth', contentQuality: 'Content', audienceAlignment: 'Audience' };
              const colors = ['#9333ea', '#3b82f6', '#06b6d4', '#8b5cf6', '#10b981'];
              const i = Object.keys(report.scores).indexOf(key);
              return (
                <div key={key} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: colors[i] }}>{value}</div>
                  <div style={{ fontSize: 10, color: '#6060a0', marginBottom: 6 }}>{labels[key]}</div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${value}%`, background: colors[i], borderRadius: 2, opacity: 0.8 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick links */}
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#f0f0ff', marginBottom: 16 }}>Quick Access</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {quickLinks.map((link, i) => (
            <motion.div
              key={link.path}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => navigate(link.path)}
              whileHover={{ y: -3, borderColor: `${link.color}33` }}
              style={{
                background: 'rgba(14,14,26,0.8)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14, padding: '20px 16px', cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${link.color}15`, border: `1px solid ${link.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                <link.icon size={17} color={link.color} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>{link.label}</div>
              <div style={{ fontSize: 11, color: '#6060a0', lineHeight: 1.5 }}>{link.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
