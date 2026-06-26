import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Eye, Clock } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import EmptyState from '@/components/ui/EmptyState';

const COLORS = ['#9333ea', '#3b82f6', '#06b6d4', '#8b5cf6', '#ec4899'];

export default function AnalyticsPage() {
  const { analytics, report } = useApp();

  if (!analytics) {
    return (
      <EmptyState
        icon={<BarChart3 size={40} color="#9333ea" />}
        title="No analytics data yet"
        description="Run a profile analysis first to generate your simulated analytics dashboard."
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
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #9333ea, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BarChart3 size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Analytics Dashboard</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <p style={{ color: '#6060a0', fontSize: 14 }}>Simulated insights for {report?.profile.businessName}</p>
          <span style={{ padding: '3px 10px', borderRadius: 8, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', fontSize: 11, fontWeight: 600, color: '#fbbf24' }}>
            📊 Demo Data
          </span>
        </div>
      </div>

      {/* Key metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Reach (30d)', value: analytics.totalReach.toLocaleString(), icon: Eye, color: '#9333ea', change: '+12.4%' },
          { label: 'Avg Engagement Rate', value: `${analytics.avgEngagement}%`, icon: TrendingUp, color: '#3b82f6', change: '+2.1%' },
          { label: 'Saved Ideas', value: analytics.savedIdeasCount.toString(), icon: Users, color: '#06b6d4', change: '+5' },
          { label: 'Posts Completed', value: analytics.completedPosts.toString(), icon: BarChart3, color: '#10b981', change: `${analytics.completedPosts} this month` },
        ].map(metric => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(14,14,26,0.8)',
              border: `1px solid ${metric.color}20`,
              borderRadius: 16, padding: '20px 18px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${metric.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <metric.icon size={16} color={metric.color} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '2px 8px', borderRadius: 6 }}>
                {metric.change}
              </span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: metric.color, letterSpacing: '-0.02em', lineHeight: 1 }}>{metric.value}</div>
            <div style={{ fontSize: 11, color: '#6060a0', marginTop: 6 }}>{metric.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Follower Growth */}
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>Follower Growth</div>
          <div style={{ fontSize: 12, color: '#6060a0', marginBottom: 20 }}>Last 30 days</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={analytics.followerGrowth}>
              <defs>
                <linearGradient id="followerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#9333ea" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: '#4040a0', fontSize: 10 }} tickLine={false} axisLine={false}
                interval={6} />
              <YAxis tick={{ fill: '#4040a0', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: '#0e0e1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#f0f0ff', fontSize: 12 }}
                labelStyle={{ color: '#a0a0c0' }}
              />
              <Area type="monotone" dataKey="followers" stroke="#9333ea" strokeWidth={2} fill="url(#followerGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Content Performance Pie */}
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>Content Performance</div>
          <div style={{ fontSize: 12, color: '#6060a0', marginBottom: 16 }}>By format</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={analytics.contentPerformance} dataKey="score" nameKey="type" cx="50%" cy="50%" outerRadius={60} innerRadius={35}>
                {analytics.contentPerformance.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0e0e1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#f0f0ff', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {analytics.contentPerformance.map((item, i) => (
              <div key={item.type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                  <span style={{ fontSize: 11, color: '#a0a0c0' }}>{item.type}</span>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: COLORS[i % COLORS.length] }}>{item.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engagement chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>Engagement Rate</div>
          <div style={{ fontSize: 12, color: '#6060a0', marginBottom: 20 }}>% per post, last 30 days</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={analytics.engagement.filter((_, i) => i % 3 === 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: '#4040a0', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#4040a0', fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#0e0e1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#f0f0ff', fontSize: 12 }} />
              <Bar dataKey="rate" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Best posting times */}
        <div style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>Best Posting Times</div>
          <div style={{ fontSize: 12, color: '#6060a0', marginBottom: 20 }}>When your audience is most active</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {analytics.bestPostingTimes.map((time, i) => {
              const effectiveness = [95, 78, 65][i];
              return (
                <div key={time}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Clock size={13} color="#3b82f6" />
                      <span style={{ fontSize: 13, color: '#a0a0c0' }}>{time}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#3b82f6' }}>{effectiveness}% effective</span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${effectiveness}%` }}
                      transition={{ delay: i * 0.2 + 0.5, duration: 0.8 }}
                      style={{ height: '100%', background: 'linear-gradient(90deg, #3b82f6, #06b6d4)', borderRadius: 3 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
