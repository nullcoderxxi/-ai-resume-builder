import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../context/ResumeContext';

const TIPS = [
  { id: 1, tip: 'Add measurable achievements (e.g. "reduced load time by 40%")', action: 'Boost Impact' },
  { id: 2, tip: 'Include your LinkedIn profile URL for recruiter visibility', action: 'Add Link' },
  { id: 3, tip: 'Add 3+ more skills — aim for 10+ to beat ATS filters', action: 'Add Skills' },
  { id: 4, tip: 'Start bullet points with strong action verbs: Built, Led, Optimised', action: 'Improve Wording' },
  { id: 5, tip: 'Add a personal project section to showcase side work', action: 'Add Project' },
  { id: 6, tip: 'Keep your summary to 2-3 sentences focused on value you bring', action: 'Edit Summary' },
];

export default function AIAssistant() {
  const [current, setCurrent] = useState(0);
  const [applied, setApplied] = useState([]);
  const { score } = useResume();

  useEffect(() => {
    const interval = setInterval(() => setCurrent(c => (c + 1) % TIPS.length), 4000);
    return () => clearInterval(interval);
  }, []);

  const tip = TIPS[current];
  const isApplied = applied.includes(tip.id);

  return (
    <div className="glass" style={{ padding: '20px', marginBottom: '16px', border: '1px solid rgba(99,102,241,0.2)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <span style={{ fontSize: '18px' }}>🤖</span>
        <span style={{ color: '#fff', fontSize: '13px', fontWeight: 700 }}>AI Assistant</span>
        <span style={{ marginLeft: 'auto', padding: '2px 8px', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '20px', color: '#818cf8', fontSize: '10px', fontWeight: 700 }}>LIVE</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={current}
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          style={{ marginBottom: '12px' }}>
          <p style={{ color: '#a0aec0', fontSize: '13px', lineHeight: 1.6 }}>
            <span style={{ color: '#818cf8' }}>✨ </span>{tip.tip}
          </p>
        </motion.div>
      </AnimatePresence>

      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
        onClick={() => !isApplied && setApplied(a => [...a, tip.id])}
        style={{
          width: '100%', padding: '8px', borderRadius: '8px', border: 'none',
          background: isApplied ? 'rgba(16,185,129,0.15)' : 'rgba(99,102,241,0.15)',
          border: isApplied ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(99,102,241,0.3)',
          color: isApplied ? '#10b981' : '#818cf8', fontSize: '12px', fontWeight: 700, cursor: 'pointer',
        }}>
        {isApplied ? '✓ Applied!' : `Apply: ${tip.action}`}
      </motion.button>

      <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginTop: '12px' }}>
        {TIPS.map((_, i) => (
          <div key={i} onClick={() => setCurrent(i)} style={{ width: '6px', height: '6px', borderRadius: '50%', background: i === current ? '#6366f1' : 'rgba(255,255,255,0.15)', cursor: 'pointer', transition: 'background 0.2s' }} />
        ))}
      </div>
    </div>
  );
}
