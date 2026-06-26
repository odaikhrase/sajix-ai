import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Palette, Bell, Crown, Save } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface SettingsData {
  businessName: string;
  industry: string;
  location: string;
  email: string;
  notifications: boolean;
  weeklyReport: boolean;
  plan: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useLocalStorage<SettingsData>('sajix_settings_detail', {
    businessName: '',
    industry: '',
    location: '',
    email: '',
    notifications: true,
    weeklyReport: true,
    plan: 'Free',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (key: keyof SettingsData, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const sections = [
    {
      icon: User, title: 'Business Profile', color: '#9333ea',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Field label="Business Name">
            <input value={settings.businessName} onChange={e => update('businessName', e.target.value)} placeholder="Your business name" style={{ width: '100%', padding: '10px 14px', fontSize: 14, borderRadius: 10 }} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Field label="Industry">
              <input value={settings.industry} onChange={e => update('industry', e.target.value)} placeholder="e.g. Restaurant" style={{ width: '100%', padding: '10px 14px', fontSize: 14, borderRadius: 10 }} />
            </Field>
            <Field label="Location">
              <input value={settings.location} onChange={e => update('location', e.target.value)} placeholder="City, State" style={{ width: '100%', padding: '10px 14px', fontSize: 14, borderRadius: 10 }} />
            </Field>
          </div>
          <Field label="Email Address">
            <input value={settings.email} onChange={e => update('email', e.target.value)} type="email" placeholder="you@example.com" style={{ width: '100%', padding: '10px 14px', fontSize: 14, borderRadius: 10 }} />
          </Field>
        </div>
      ),
    },
    {
      icon: Palette, title: 'Appearance', color: '#3b82f6',
      content: (
        <div>
          <div style={{ display: 'flex', gap: 12 }}>
            {['Dark Mode', 'System Default'].map(theme => (
              <div
                key={theme}
                style={{
                  padding: '16px 24px', borderRadius: 12, cursor: 'pointer',
                  background: theme === 'Dark Mode' ? 'rgba(147,51,234,0.15)' : 'rgba(255,255,255,0.03)',
                  border: theme === 'Dark Mode' ? '1px solid rgba(147,51,234,0.35)' : '1px solid rgba(255,255,255,0.07)',
                  color: theme === 'Dark Mode' ? '#c084fc' : '#6060a0',
                  fontSize: 13, fontWeight: 600,
                }}
              >
                {theme === 'Dark Mode' ? '🌙' : '⚙️'} {theme}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      icon: Bell, title: 'Notification Preferences', color: '#06b6d4',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { key: 'notifications' as keyof SettingsData, label: 'In-app notifications', desc: 'Get notified about saves, completions, and updates' },
            { key: 'weeklyReport' as keyof SettingsData, label: 'Weekly performance summary', desc: 'Receive a weekly digest of your content performance' },
          ].map(item => (
            <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#f0f0ff', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: '#6060a0' }}>{item.desc}</div>
              </div>
              <Toggle
                checked={settings[item.key] as boolean}
                onChange={v => update(item.key, v)}
              />
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: Crown, title: 'Subscription Plan', color: '#f59e0b',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ padding: '20px', borderRadius: 14, background: 'rgba(147,51,234,0.08)', border: '1px solid rgba(147,51,234,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#f0f0ff' }}>Free Plan</div>
                <div style={{ fontSize: 12, color: '#6060a0' }}>Limited features</div>
              </div>
              <div style={{ padding: '6px 14px', borderRadius: 8, background: 'rgba(147,51,234,0.2)', border: '1px solid rgba(147,51,234,0.3)', fontSize: 13, fontWeight: 700, color: '#c084fc' }}>
                Active
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#6060a0', marginBottom: 12 }}>3 analyses remaining · 20/20 content ideas used</div>
            <button style={{
              width: '100%', padding: '12px', borderRadius: 10,
              background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
              border: 'none', color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>
              ⚡ Upgrade to Pro – $29/month
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6060a0, #9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Settings size={18} color="white" />
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Settings</h1>
          </div>
          <p style={{ color: '#6060a0', fontSize: 14 }}>Manage your account and preferences</p>
        </div>
        <button
          onClick={handleSave}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 20px', borderRadius: 10,
            background: saved ? 'rgba(16,185,129,0.15)' : 'linear-gradient(135deg, #9333ea, #3b82f6)',
            border: saved ? '1px solid rgba(16,185,129,0.3)' : 'none',
            color: saved ? '#34d399' : 'white',
            fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease',
          }}
        >
          <Save size={14} />
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 720 }}>
        {sections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ background: 'rgba(14,14,26,0.8)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 28 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: `${section.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <section.icon size={15} color={section.color} />
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#f0f0ff' }}>{section.title}</div>
            </div>
            {section.content}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#a0a0c0', marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
        background: checked ? 'linear-gradient(135deg, #9333ea, #3b82f6)' : 'rgba(255,255,255,0.1)',
        position: 'relative', transition: 'all 0.2s ease',
        border: '1px solid rgba(255,255,255,0.1)',
        flexShrink: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%', background: 'white',
        position: 'absolute', top: 2,
        left: checked ? 22 : 2,
        transition: 'left 0.2s ease',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}
