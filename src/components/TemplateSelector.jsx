import { motion } from 'framer-motion';
import { useResume } from '../context/ResumeContext';

const templates = [
  { id: 'modern', name: 'Modern', color: '#6366f1', preview: '▋' },
  { id: 'minimal', name: 'Minimal', color: '#10b981', preview: '▌' },
  { id: 'creative', name: 'Creative', color: '#8b5cf6', preview: '▍' },
];

export default function TemplateSelector() {
  const { activeTemplate, setActiveTemplate } = useResume();

  return (
    <div className="glass" style={{ padding: '16px 20px', marginBottom: '16px' }}>
      <p style={{ color: '#a0aec0', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>Template</p>
      <div style={{ display: 'flex', gap: '10px' }}>
        {templates.map(t => (
          <motion.button key={t.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTemplate(t.id)}
            style={{
              flex: 1, padding: '12px 8px', borderRadius: '10px', border: `2px solid ${activeTemplate === t.id ? t.color : 'rgba(255,255,255,0.08)'}`,
              background: activeTemplate === t.id ? `${t.color}15` : 'rgba(255,255,255,0.03)',
              color: activeTemplate === t.id ? t.color : '#718096',
              fontSize: '12px', fontWeight: 700, cursor: 'pointer',
              boxShadow: activeTemplate === t.id ? `0 0 16px ${t.color}40` : 'none',
              transition: 'all 0.2s',
            }}>
            <div style={{ fontSize: '20px', marginBottom: '4px' }}>{t.preview}</div>
            {t.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
