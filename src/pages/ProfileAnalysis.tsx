import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { AtSign, Sparkles, MapPin, Target, Briefcase, Users, FileText, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { analyzeProfile, generateContentIdeas, generateHooks, generateCaptions, generateTrends, generateCompetitors, generateCalendar, generateAnalytics } from '@/lib/mockAI';
import type { BusinessProfile } from '@/types';
import AnalysisReport from '@/components/analysis/AnalysisReport';

const loadingMessages = [
  'Reading profile information...',
  'Understanding business category...',
  'Finding target audience...',
  'Generating content pillars...',
  'Creating viral hooks...',
  'Building content calendar...',
  'Analyzing competitor landscape...',
  'Preparing strategy report...',
];

const industries = [
  'Restaurant', 'Café / Coffee Shop', 'Gym / Fitness', 'Barber Shop',
  'Beauty Salon', 'Auto Repair', 'Cleaning Service', 'Real Estate',
  'Dentist', 'Clothing Brand', 'Retail Store', 'Nonprofit', 'Influencer',
  'Consulting', 'Photography', 'Law Firm', 'Medical Practice', 'Other',
];

const contentGoals = [
  'More followers', 'More engagement', 'More leads', 'More sales',
  'Brand awareness', 'Local visibility',
];

export default function ProfileAnalysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setReport, setIdeas, setHooks, setCaptions, setTrends, setCompetitors, setCalendar, setAnalytics, report, showToast } = useApp();

  const [form, setForm] = useState<BusinessProfile>({
    instagramUrl: (location.state as { instagramUrl?: string })?.instagramUrl || '',
    businessName: '',
    industry: '',
    location: '',
    targetAudience: '',
    description: '',
    products: '',
    contentGoal: 'More followers',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(0);
  const [showReport, setShowReport] = useState(false);

  // If there's already an analysis, show it
  useEffect(() => {
    if (report) setShowReport(true);
  }, []);

  const handleChange = (field: keyof BusinessProfile, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = async () => {
    if (!form.businessName || !form.industry || !form.location) {
      showToast('Please fill in Business Name, Industry, and Location', 'error');
      return;
    }

    setIsLoading(true);
    setShowReport(false);
    setLoadingMsg(0);

    // Cycle through loading messages
    const interval = setInterval(() => {
      setLoadingMsg(prev => {
        if (prev < loadingMessages.length - 1) return prev + 1;
        return prev;
      });
    }, 500);

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 4200));
    clearInterval(interval);

    // Generate all data
    const analysisReport = analyzeProfile(form);
    const contentIdeas = generateContentIdeas(form);
    const viralHooks = generateHooks(form);
    const captionData = generateCaptions(form);
    const trendData = generateTrends(form);
    const competitorData = generateCompetitors(form);
    const calendarData = generateCalendar(form);
    const analyticsData = generateAnalytics(form);

    setReport(analysisReport);
    setIdeas(contentIdeas);
    setHooks(viralHooks);
    setCaptions(captionData);
    setTrends(trendData);
    setCompetitors(competitorData);
    setCalendar(calendarData);
    setAnalytics(analyticsData);

    setIsLoading(false);
    setShowReport(true);
    showToast('Analysis complete! Your strategy report is ready.', 'success');
  };

  const handleNewAnalysis = () => {
    setShowReport(false);
    setForm({
      instagramUrl: '',
      businessName: '',
      industry: '',
      location: '',
      targetAudience: '',
      description: '',
      products: '',
      contentGoal: 'More followers',
    });
  };

  if (showReport && report) {
    return <AnalysisReport report={report} onNewAnalysis={handleNewAnalysis} />;
  }

  return (
    <div>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 200,
              background: 'rgba(8,8,16,0.95)',
              backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 32,
            }}
          >
            {/* Animated logo */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'linear-gradient(135deg, #9333ea, #3b82f6, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 40px rgba(147,51,234,0.5)',
              }}
            >
              <Sparkles size={32} color="white" />
            </motion.div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#f0f0ff', marginBottom: 12 }}>
                Sajix AI is analyzing your profile
              </div>
              <motion.div
                key={loadingMsg}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: 15, color: '#c084fc', fontWeight: 500 }}
              >
                {loadingMessages[loadingMsg]}
              </motion.div>
            </div>

            {/* Progress dots */}
            <div style={{ display: 'flex', gap: 8 }}>
              {loadingMessages.map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: i <= loadingMsg ? 1 : 0.2, scale: i === loadingMsg ? 1.3 : 1 }}
                  style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: i <= loadingMsg ? '#9333ea' : '#2020a0',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            {/* Progress bar */}
            <div style={{ width: 320, height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div
                animate={{ width: `${((loadingMsg + 1) / loadingMessages.length) * 100}%` }}
                transition={{ duration: 0.4 }}
                style={{ height: '100%', background: 'linear-gradient(90deg, #9333ea, #3b82f6, #06b6d4)', borderRadius: 2 }}
              />
            </div>

            <div style={{ fontSize: 12, color: '#4040a0' }}>
              Generating {form.industry || 'business'} strategy for {form.businessName || 'your brand'}...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AtSign size={18} color="white" />
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Profile Analysis</h1>
          </div>
          <p style={{ color: '#6060a0', fontSize: 14 }}>
            Fill in your business details and let Sajix AI build your complete Instagram strategy.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, maxWidth: 1100 }}>
          {/* Main form */}
          <div style={{
            background: 'rgba(14,14,26,0.8)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20, padding: 32,
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Instagram URL */}
              <FormField label="Instagram Profile URL" icon={<AtSign size={15} color="#9333ea" />}>
                <input
                  type="text"
                  placeholder="https://instagram.com/yourbusiness"
                  value={form.instagramUrl}
                  onChange={e => handleChange('instagramUrl', e.target.value)}
                  style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10 }}
                />
              </FormField>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {/* Business name */}
                <FormField label="Business Name *" icon={<Briefcase size={15} color="#3b82f6" />}>
                  <input
                    type="text"
                    placeholder="e.g. Tony's Pizza"
                    value={form.businessName}
                    onChange={e => handleChange('businessName', e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10 }}
                  />
                </FormField>

                {/* Industry */}
                <FormField label="Industry *" icon={<Target size={15} color="#06b6d4" />}>
                  <select
                    value={form.industry}
                    onChange={e => handleChange('industry', e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10, cursor: 'pointer' }}
                  >
                    <option value="">Select your industry</option>
                    {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                  </select>
                </FormField>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {/* Location */}
                <FormField label="Location *" icon={<MapPin size={15} color="#ec4899" />}>
                  <input
                    type="text"
                    placeholder="e.g. Columbus, Ohio"
                    value={form.location}
                    onChange={e => handleChange('location', e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10 }}
                  />
                </FormField>

                {/* Content Goal */}
                <FormField label="Content Goal" icon={<Target size={15} color="#f59e0b" />}>
                  <select
                    value={form.contentGoal}
                    onChange={e => handleChange('contentGoal', e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10, cursor: 'pointer' }}
                  >
                    {contentGoals.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </FormField>
              </div>

              {/* Target Audience */}
              <FormField label="Target Audience" icon={<Users size={15} color="#8b5cf6" />}>
                <input
                  type="text"
                  placeholder="e.g. Local families, young professionals aged 25–40"
                  value={form.targetAudience}
                  onChange={e => handleChange('targetAudience', e.target.value)}
                  style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10 }}
                />
              </FormField>

              {/* Products */}
              <FormField label="Main Products / Services" icon={<ShoppingBag size={15} color="#10b981" />}>
                <input
                  type="text"
                  placeholder="e.g. Wood-fired pizza, pasta, Italian desserts"
                  value={form.products}
                  onChange={e => handleChange('products', e.target.value)}
                  style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10 }}
                />
              </FormField>

              {/* Description */}
              <FormField label="Business Description" icon={<FileText size={15} color="#a0a0c0" />}>
                <textarea
                  placeholder="Briefly describe your business, what makes you unique, and what you want to achieve on Instagram..."
                  value={form.description}
                  onChange={e => handleChange('description', e.target.value)}
                  rows={4}
                  style={{ width: '100%', padding: '11px 14px', fontSize: 14, borderRadius: 10, resize: 'vertical', fontFamily: 'Inter, sans-serif' }}
                />
              </FormField>

              {/* Submit */}
              <button
                onClick={handleAnalyze}
                disabled={isLoading}
                style={{
                  padding: '16px 24px',
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, #9333ea, #3b82f6, #06b6d4)',
                  backgroundSize: '200% 200%',
                  border: 'none',
                  color: 'white',
                  fontSize: 16,
                  fontWeight: 700,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  opacity: isLoading ? 0.7 : 1,
                  transition: 'all 0.2s ease',
                }}
              >
                <Sparkles size={18} />
                Analyze Profile with AI
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Side info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              background: 'rgba(14,14,26,0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16, padding: 24,
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#f0f0ff', marginBottom: 16 }}>What you'll get</div>
              {[
                { label: 'Business Overview', color: '#9333ea' },
                { label: 'Content Pillars (5)', color: '#3b82f6' },
                { label: 'Strengths & Weaknesses', color: '#06b6d4' },
                { label: 'Growth Opportunities', color: '#8b5cf6' },
                { label: 'Posting Strategy', color: '#ec4899' },
                { label: 'AI Scores & Metrics', color: '#f59e0b' },
                { label: 'Next Steps Roadmap', color: '#10b981' },
                { label: '20+ Content Ideas', color: '#a855f7' },
                { label: 'Viral Hooks Library', color: '#3b82f6' },
                { label: '30-Day Calendar', color: '#06b6d4' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.color }} />
                  <span style={{ fontSize: 13, color: '#a0a0c0' }}>{item.label}</span>
                </div>
              ))}
            </div>

            <div style={{
              background: 'linear-gradient(135deg, rgba(147,51,234,0.1), rgba(59,130,246,0.08))',
              border: '1px solid rgba(147,51,234,0.2)',
              borderRadius: 16, padding: 20,
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#c084fc', marginBottom: 8 }}>💡 Pro Tip</div>
              <div style={{ fontSize: 12, color: '#6060a0', lineHeight: 1.7 }}>
                The more details you provide about your business, the more specific and useful your AI-generated strategy will be. Fill in all fields for best results.
              </div>
            </div>

            <div style={{
              background: 'rgba(14,14,26,0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16, padding: 20,
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#f0f0ff', marginBottom: 10 }}>⚡ Works best for</div>
              {['Restaurants & food businesses', 'Gyms & fitness studios', 'Barber shops & salons', 'Service businesses', 'Retail & e-commerce', 'Local service providers'].map(i => (
                <div key={i} style={{ fontSize: 12, color: '#6060a0', marginBottom: 6, paddingLeft: 8, borderLeft: '2px solid rgba(147,51,234,0.3)' }}>
                  {i}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function FormField({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        {icon}
        <label style={{ fontSize: 13, fontWeight: 600, color: '#a0a0c0' }}>{label}</label>
      </div>
      {children}
    </div>
  );
}
