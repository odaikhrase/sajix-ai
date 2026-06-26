import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Search, Zap, TrendingUp, Users, Calendar,
  BarChart3, Bookmark, Settings, AtSign, Sparkles, ChevronRight
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/app' },
  { icon: AtSign, label: 'Profile Analysis', path: '/app/analysis' },
  { icon: Sparkles, label: 'Content Ideas', path: '/app/content' },
  { icon: Zap, label: 'Viral Hooks', path: '/app/hooks' },
  { icon: TrendingUp, label: 'Trends', path: '/app/trends' },
  { icon: Users, label: 'Competitors', path: '/app/competitors' },
  { icon: Calendar, label: 'Calendar', path: '/app/calendar' },
  { icon: BarChart3, label: 'Analytics', path: '/app/analytics' },
  { icon: Bookmark, label: 'Saved', path: '/app/saved' },
  { icon: Settings, label: 'Settings', path: '/app/settings' },
];

export default function Sidebar() {
  const { hasAnalysis, report } = useApp();
  const location = useLocation();

  return (
    <aside style={{
      width: 240,
      minWidth: 240,
      height: '100vh',
      background: 'rgba(10, 10, 18, 0.95)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      backdropFilter: 'blur(20px)',
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(147, 51, 234, 0.4)',
          }}>
            <Sparkles size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: '-0.02em', color: '#f0f0ff' }}>Sajix AI</div>
            <div style={{ fontSize: 10, color: '#6060a0', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Social Strategy</div>
          </div>
        </div>
      </div>

      {/* Business info if analysis exists */}
      {hasAnalysis && report && (
        <div style={{ padding: '12px 16px', margin: '12px 12px 0', borderRadius: 10, background: 'rgba(147, 51, 234, 0.08)', border: '1px solid rgba(147, 51, 234, 0.15)' }}>
          <div style={{ fontSize: 10, color: '#9333ea', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Active Profile</div>
          <div style={{ fontSize: 13, color: '#f0f0ff', fontWeight: 600 }}>{report.profile.businessName}</div>
          <div style={{ fontSize: 11, color: '#6060a0' }}>{report.profile.industry} · {report.profile.location}</div>
        </div>
      )}

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = path === '/app'
            ? location.pathname === '/app'
            : location.pathname.startsWith(path);

          return (
            <NavLink key={path} to={path} style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ x: 2 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 9,
                  marginBottom: 2,
                  background: isActive ? 'rgba(147, 51, 234, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(147, 51, 234, 0.2)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={16} color={isActive ? '#c084fc' : '#4040a0'} />
                <span style={{
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#e0c0ff' : '#6060a0',
                  flex: 1,
                }}>
                  {label}
                </span>
                {isActive && <ChevronRight size={12} color="#9333ea" />}
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* Upgrade CTA */}
      <div style={{ padding: '12px 12px 20px' }}>
        <div style={{
          padding: '14px 16px',
          borderRadius: 12,
          background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.15), rgba(59, 130, 246, 0.1))',
          border: '1px solid rgba(147, 51, 234, 0.2)',
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#c084fc', marginBottom: 4 }}>⚡ Free Plan</div>
          <div style={{ fontSize: 11, color: '#6060a0', marginBottom: 10, lineHeight: 1.5 }}>Upgrade to unlock unlimited analyses and advanced AI insights.</div>
          <button style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 8,
            background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
            border: 'none',
            color: 'white',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
          }}>
            Upgrade to Pro
          </button>
        </div>
      </div>
    </aside>
  );
}
