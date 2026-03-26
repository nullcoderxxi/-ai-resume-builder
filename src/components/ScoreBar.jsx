import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import useCountUp from '../hooks/useCountUp';
import { useResume } from '../context/ResumeContext';

export default function ScoreBar() {
  const { score } = useResume();
  const [ref, inView] = useInView({ triggerOnce: true });
  const count = useCountUp(inView ? score : 0, 1000);

  const color = score < 40 ? '#ef4444' : score < 70 ? '#f59e0b' : score < 90 ? '#10b981' : '#6366f1';
  const label = score < 40 ? 'Weak' : score < 70 ? 'Good' : score < 90 ? 'Strong' : 'Excellent';

  return (
    <motion.div ref={ref} className="glass" style={{ padding: '16px 20px', marginBottom: '16px' }}
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ color: '#a0aec0', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resume Score</span>
        <span style={{ color, fontSize: '14px', fontWeight: 800 }}>{count}% · {label}</span>
      </div>
      <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${color}, ${color}88)`, borderRadius: '3px', boxShadow: `0 0 8px ${color}60` }}
        />
      </div>
    </motion.div>
  );
}
