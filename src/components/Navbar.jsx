import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useWindowSize from '../hooks/useWindowSize';

export default function Navbar({ onExport }) {
  const [scrolled, setScrolled] = useState(false);
  const { isMobile } = useWindowSize();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 24px',
        background: scrolled ? 'rgba(8,12,20,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
        transition: 'all 0.3s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🤖</div>
        <span style={{ fontWeight: 800, fontSize: '17px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          AI Resume Builder
        </span>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        {!isMobile && (
          <span style={{ color: '#4a5568', fontSize: '13px' }}>Build · Preview · Export</span>
        )}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onExport}
          style={{ padding: '8px 18px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
        >
          ⬇ Export PDF
        </motion.button>
      </div>
    </motion.nav>
  );
}
