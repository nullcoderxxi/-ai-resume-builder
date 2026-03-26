import { motion } from 'framer-motion';
import { useResume } from '../context/ResumeContext';

const SECTIONS = [
  { id: 'personal', label: 'Personal Info', emoji: '👤' },
  { id: 'experience', label: 'Experience', emoji: '💼' },
  { id: 'education', label: 'Education', emoji: '🎓' },
  { id: 'skills', label: 'Skills', emoji: '⚡' },
  { id: 'projects', label: 'Projects', emoji: '🚀' },
];

export default function SectionNav() {
  const { activeSection, setActiveSection } = useResume();

  return (
    <div className="glass" style={{ padding: '12px', marginBottom: '16px' }}>
      {SECTIONS.map((s, i) => (
        <motion.button key={s.id}
          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
          whileHover={{ x: 4 }} whileTap={{ scale: 0.97 }}
          onClick={() => setActiveSection(s.id)}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 12px', borderRadius: '10px', border: 'none', cursor: 'pointer',
            background: activeSection === s.id ? 'rgba(99,102,241,0.2)' : 'transparent',
            color: activeSection === s.id ? '#818cf8' : '#718096',
            fontSize: '13px', fontWeight: activeSection === s.id ? 700 : 500,
            marginBottom: '2px', transition: 'all 0.2s',
          }}>
          <span>{s.emoji}</span>
          <span>{s.label}</span>
          {activeSection === s.id && (
            <motion.div layoutId="nav-indicator"
              style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#6366f1' }} />
          )}
        </motion.button>
      ))}
    </div>
  );
}
