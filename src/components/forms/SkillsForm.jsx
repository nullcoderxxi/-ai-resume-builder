import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../../context/ResumeContext';

export default function SkillsForm() {
  const { resume, updateSkills } = useResume();
  const [input, setInput] = useState('');

  const add = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault();
      if (!resume.skills.includes(input.trim())) updateSkills([...resume.skills, input.trim()]);
      setInput('');
    }
  };
  const remove = (skill) => updateSkills(resume.skills.filter(s => s !== skill));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', minHeight: '60px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px' }}>
        <AnimatePresence>
          {resume.skills.map(skill => (
            <motion.span key={skill} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 12px', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '20px', color: '#818cf8', fontSize: '12px', fontWeight: 600 }}>
              {skill}
              <span onClick={() => remove(skill)} style={{ cursor: 'pointer', opacity: 0.7, fontWeight: 800, fontSize: '14px' }}>×</span>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <input
        value={input} onChange={e => setInput(e.target.value)} onKeyDown={add}
        placeholder="Type a skill and press Enter..."
        style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '10px', padding: '10px 14px', color: '#fff', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }}
      />
      <p style={{ color: '#4a5568', fontSize: '11px', marginTop: '8px' }}>Press Enter to add · Click × to remove</p>
    </motion.div>
  );
}
