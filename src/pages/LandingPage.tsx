import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, AtSign, Zap, TrendingUp, Users, Calendar,
  BarChart3, Target, Globe, CheckCircle, ArrowRight, Star
} from 'lucide-react';

const features = [
  { icon: AtSign, title: 'AI Profile Analysis', desc: 'Deep analysis of your Instagram presence, audience, and content performance.', color: '#9333ea' },
  { icon: Zap, title: 'Viral Hook Generator', desc: 'Generate scroll-stopping hooks that capture attention in the first 3 seconds.', color: '#3b82f6' },
  { icon: Sparkles, title: 'Content Ideas', desc: '20+ tailored content ideas for Reels, Posts, and Stories every month.', color: '#06b6d4' },
  { icon: Users, title: 'Competitor Intelligence', desc: 'Analyze what your competitors are doing and find your strategic advantage.', color: '#8b5cf6' },
  { icon: TrendingUp, title: 'Trending Topics', desc: 'Stay ahead of trends with AI-powered trend detection for your niche.', color: '#ec4899' },
  { icon: Globe, title: 'Holiday Opportunities', desc: 'Never miss a relevant holiday or event with a pre-built content calendar.', color: '#f59e0b' },
  { icon: Calendar, title: 'Content Calendar', desc: 'A 30-day, ready-to-execute content calendar built around your business.', color: '#10b981' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Track your growth, engagement, and content performance in one place.', color: '#ef4444' },
];

const plans = [
  {
    name: 'Free', price: '$0', period: '', color: '#6060a0',
    features: ['3 profile analyses', '20 content ideas', 'Basic strategy report', 'Viral hook generator', '7-day content calendar'],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro', price: '$29', period: '/month', color: '#9333ea', popular: true,
    features: ['Unlimited analyses', 'Advanced AI insights', 'Full 30-day calendar', 'Competitor intelligence', 'Trend tracking', 'Caption generator', 'Priority support'],
    cta: 'Start Pro Trial',
  },
  {
    name: 'Agency', price: '$99', period: '/month', color: '#3b82f6',
    features: ['Multiple clients', 'Team collaboration', 'White-label reports', 'Bulk profile analysis', 'API access', 'Dedicated account manager', 'Custom integrations'],
    cta: 'Contact Sales',
  },
];

const stats = [
  { value: '12,400+', label: 'Profiles Analyzed' },
  { value: '94%', label: 'See Growth in 30 Days' },
  { value: '3.2M+', label: 'Content Ideas Generated' },
  { value: '4.9/5', label: 'User Rating' },
];

export default function LandingPage() {
  const [url, setUrl] = useState('');
  const navigate = useNavigate();
  const formRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = () => {
    if (url.trim()) {
      navigate('/app/analysis', { state: { instagramUrl: url } });
    } else {
      formRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ background: '#080810', minHeight: '100vh', color: '#f0f0ff', fontFamily: 'Inter, sans-serif' }}>
      {/* Nav */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 60px', borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,16,0.8)', backdropFilter: 'blur(20px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(147,51,234,0.4)',
          }}>
            <Sparkles size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.03em' }}>Sajix AI</span>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button
            onClick={() => navigate('/app')}
            style={{ padding: '9px 20px', borderRadius: 9, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a0c0', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
          >
            Sign In
          </button>
          <button
            onClick={handleAnalyze}
            style={{ padding: '9px 20px', borderRadius: 9, background: 'linear-gradient(135deg, #9333ea, #3b82f6)', border: 'none', color: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
          >
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '100px 60px 80px', textAlign: 'center', maxWidth: 860, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 20,
            background: 'rgba(147,51,234,0.12)', border: '1px solid rgba(147,51,234,0.25)',
            color: '#c084fc', fontSize: 12, fontWeight: 600, marginBottom: 32,
            letterSpacing: '0.03em',
          }}>
            <Sparkles size={12} /> Powered by Generative AI · No API key required
          </div>

          <h1 style={{
            fontSize: 64, fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.03em',
            marginBottom: 24, color: '#f0f0ff',
          }}>
            Turn Any Instagram Profile Into A{' '}
            <span style={{
              background: 'linear-gradient(135deg, #c084fc 0%, #818cf8 50%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Complete Content Strategy
            </span>
          </h1>

          <p style={{ fontSize: 20, color: '#a0a0c0', lineHeight: 1.6, marginBottom: 48, maxWidth: 620, margin: '0 auto 48px' }}>
            Sajix AI analyzes your social media presence and generates content ideas, viral hooks, trend opportunities, competitor insights, and a monthly content calendar.
          </p>

          {/* Hero input */}
          <div style={{ display: 'flex', gap: 10, maxWidth: 540, margin: '0 auto 20px', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <AtSign size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6060a0' }} />
                <input
                  type="text"
                  placeholder="instagram.com/yourbusiness"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
                  style={{ width: '100%', padding: '14px 16px 14px 40px', fontSize: 15, borderRadius: 12 }}
                />
              </div>
              <button
                onClick={handleAnalyze}
                className="btn-gradient"
                style={{ padding: '14px 28px', borderRadius: 12, fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 8 }}
              >
                Analyze Profile <ArrowRight size={16} />
              </button>
            </div>
            <p style={{ fontSize: 12, color: '#4040a0', textAlign: 'center' }}>Free • No credit card required • Results in 5 seconds</p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 64, flexWrap: 'wrap' }}
        >
          {stats.map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 800, background: 'linear-gradient(135deg, #c084fc, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 13, color: '#6060a0', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Mock UI Preview */}
      <section style={{ padding: '0 60px 100px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            borderRadius: 20,
            border: '1px solid rgba(147,51,234,0.2)',
            background: 'rgba(14,14,26,0.8)',
            padding: '24px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 0 80px rgba(147,51,234,0.1), 0 0 40px rgba(59,130,246,0.05)',
          }}
        >
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }} />
          </div>
          <div style={{ display: 'flex', gap: 16, height: 300 }}>
            {/* Fake sidebar */}
            <div style={{ width: 160, background: 'rgba(8,8,16,0.6)', borderRadius: 12, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Dashboard', 'Analysis', 'Content', 'Hooks', 'Calendar', 'Analytics'].map(item => (
                <div key={item} style={{
                  padding: '7px 10px', borderRadius: 8,
                  background: item === 'Analysis' ? 'rgba(147,51,234,0.2)' : 'transparent',
                  color: item === 'Analysis' ? '#c084fc' : '#4040a0',
                  fontSize: 12, fontWeight: item === 'Analysis' ? 600 : 400,
                }}>
                  {item}
                </div>
              ))}
            </div>
            {/* Fake content area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 12, flex: 1 }}>
                {[
                  { label: 'Engagement Score', value: '87%', color: '#9333ea' },
                  { label: 'Growth Potential', value: '94%', color: '#3b82f6' },
                  { label: 'Content Quality', value: '79%', color: '#06b6d4' },
                ].map(card => (
                  <div key={card.label} style={{ flex: 1, background: 'rgba(22,22,42,0.6)', borderRadius: 10, padding: 16, border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: 10, color: '#6060a0', marginBottom: 8 }}>{card.label}</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: card.color }}>{card.value}</div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, marginTop: 12 }}>
                      <div style={{ height: '100%', width: card.value, background: `linear-gradient(90deg, ${card.color}, transparent)`, borderRadius: 2, opacity: 0.8 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ flex: 1, background: 'rgba(22,22,42,0.6)', borderRadius: 10, padding: 16, border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: 11, color: '#6060a0', marginBottom: 10 }}>AI Strategy Report — Tony's Pizza · Columbus, Ohio</div>
                <div style={{ fontSize: 12, color: '#a0a0c0', lineHeight: 1.7 }}>
                  Tony's Pizza appears to be a local restaurant in Columbus, Ohio. The recommended strategy is to focus on behind-the-scenes food content, customer reactions, local community posts, and limited-time offers to drive growth and engagement...
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 60px', background: 'rgba(14,14,26,0.5)' }} ref={formRef}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
              Everything you need to{' '}
              <span style={{ background: 'linear-gradient(135deg, #c084fc, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                dominate Instagram
              </span>
            </h2>
            <p style={{ fontSize: 17, color: '#6060a0', maxWidth: 500, margin: '0 auto' }}>
              8 powerful AI tools in one platform. No experience needed.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                whileHover={{ y: -4, borderColor: feature.color + '44' }}
                style={{
                  padding: '24px 20px',
                  borderRadius: 16,
                  background: 'rgba(16,16,28,0.8)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  cursor: 'default',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: feature.color + '20',
                  border: `1px solid ${feature.color}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16,
                }}>
                  <feature.icon size={20} color={feature.color} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', marginBottom: 8 }}>{feature.title}</div>
                <div style={{ fontSize: 12, color: '#6060a0', lineHeight: 1.6 }}>{feature.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '100px 60px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
              Simple, transparent pricing
            </h2>
            <p style={{ fontSize: 17, color: '#6060a0' }}>Start free. Upgrade when you're ready.</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, alignItems: 'start' }}>
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{
                  padding: '32px 28px',
                  borderRadius: 20,
                  background: plan.popular ? 'rgba(147,51,234,0.08)' : 'rgba(14,14,26,0.8)',
                  border: plan.popular ? '1px solid rgba(147,51,234,0.35)' : '1px solid rgba(255,255,255,0.07)',
                  position: 'relative',
                  boxShadow: plan.popular ? '0 0 40px rgba(147,51,234,0.15)' : 'none',
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                    padding: '4px 16px', borderRadius: 20,
                    background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
                    fontSize: 11, fontWeight: 700, color: 'white', whiteSpace: 'nowrap',
                  }}>
                    ⭐ Most Popular
                  </div>
                )}
                <div style={{ fontSize: 14, fontWeight: 700, color: plan.color, marginBottom: 8 }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 24 }}>
                  <span style={{ fontSize: 40, fontWeight: 900, color: '#f0f0ff', letterSpacing: '-0.02em' }}>{plan.price}</span>
                  <span style={{ fontSize: 14, color: '#6060a0' }}>{plan.period}</span>
                </div>
                <ul style={{ listStyle: 'none', marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#a0a0c0' }}>
                      <CheckCircle size={14} color={plan.color} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={handleAnalyze}
                  style={{
                    width: '100%', padding: '12px', borderRadius: 12,
                    background: plan.popular ? 'linear-gradient(135deg, #9333ea, #3b82f6)' : 'rgba(255,255,255,0.06)',
                    border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.1)',
                    color: plan.popular ? 'white' : '#a0a0c0',
                    fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 60px 100px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          style={{
            maxWidth: 700, margin: '0 auto',
            padding: '60px 40px',
            borderRadius: 24,
            background: 'linear-gradient(135deg, rgba(147,51,234,0.15), rgba(59,130,246,0.1), rgba(6,182,212,0.08))',
            border: '1px solid rgba(147,51,234,0.2)',
          }}
        >
          <Star size={32} color="#c084fc" style={{ marginBottom: 20 }} />
          <h2 style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Ready to grow your Instagram?
          </h2>
          <p style={{ fontSize: 16, color: '#a0a0c0', marginBottom: 32 }}>
            Join 12,000+ businesses using Sajix AI to build their social media strategy.
          </p>
          <button
            onClick={handleAnalyze}
            className="btn-gradient"
            style={{
              padding: '16px 48px', borderRadius: 14,
              fontSize: 16, fontWeight: 700,
              display: 'inline-flex', alignItems: 'center', gap: 10,
            }}
          >
            Analyze Your Profile for Free <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '24px 60px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={14} color="#9333ea" />
          <span style={{ fontSize: 13, color: '#4040a0', fontWeight: 600 }}>Sajix AI</span>
          <span style={{ fontSize: 12, color: '#2020a0' }}>© 2024 All rights reserved</span>
        </div>
        <div style={{ fontSize: 12, color: '#2020a0' }}>Privacy · Terms · Contact</div>
      </footer>
    </div>
  );
}
