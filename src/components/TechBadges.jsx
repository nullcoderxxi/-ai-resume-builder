import { motion } from 'framer-motion';

const badges = [
  { name: 'React.js', color: '#61dafb' },
  { name: 'Vite', color: '#646cff' },
  { name: 'Three.js', color: '#ffffff' },
  { name: 'Framer Motion', color: '#ff0055' },
  { name: 'React Three Fiber', color: '#6366f1' },
  { name: 'Context API', color: '#10b981' },
  { name: 'html2pdf', color: '#f59e0b' },
];

export default function TechBadges() {
  return (
    <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
      style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(8,12,20,0.9)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '8px 24px', display: 'flex', gap: '12px', alignItems: 'center', overflowX: 'auto' }}>
      <span style={{ color: '#4a5568', fontSize: '11px', fontWeight: 700, flexShrink: 0 }}>BUILT WITH</span>
      {badges.map((b, i) => (
        <motion.span key={b.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.05 }}
          whileHover={{ scale: 1.1, y: -2 }}
          style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, color: b.color, background: `${b.color}15`, border: `1px solid ${b.color}30`, whiteSpace: 'nowrap', cursor: 'default' }}>
          {b.name}
        </motion.span>
      ))}
    </motion.div>
  );
}
