import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  actionPath: string;
}

export default function EmptyState({ icon, title, description, actionLabel, actionPath }: Props) {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '80px 40px', textAlign: 'center', height: '60vh',
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 24,
        background: 'rgba(147,51,234,0.1)', border: '1px solid rgba(147,51,234,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24,
      }}>
        {icon}
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#f0f0ff', marginBottom: 10, letterSpacing: '-0.01em' }}>{title}</h2>
      <p style={{ fontSize: 14, color: '#6060a0', maxWidth: 360, lineHeight: 1.7, marginBottom: 28 }}>{description}</p>
      <button
        onClick={() => navigate(actionPath)}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 28px', borderRadius: 12,
          background: 'linear-gradient(135deg, #9333ea, #3b82f6)',
          border: 'none', color: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer',
        }}
      >
        <Sparkles size={15} />
        {actionLabel}
      </button>
    </div>
  );
}
