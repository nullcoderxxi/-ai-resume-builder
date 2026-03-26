import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../../context/ResumeContext';

const inputStyle = {
  width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '13px', outline: 'none',
  boxSizing: 'border-box', fontFamily: 'inherit', marginBottom: '8px',
};

export default function ExperienceForm() {
  const { resume, updateExperience } = useResume();
  const items = resume.experience;

  const update = (id, field, value) => updateExperience(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  const add = () => updateExperience([...items, { id: Date.now(), company: '', role: '', duration: '', description: '' }]);
  const remove = (id) => updateExperience(items.filter(i => i.id !== id));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <AnimatePresence>
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px', marginBottom: '12px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: '#6366f1', fontSize: '12px', fontWeight: 700 }}>Experience {i + 1}</span>
              <motion.button whileHover={{ scale: 1.1 }} onClick={() => remove(item.id)}
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '6px', padding: '2px 8px', color: '#ef4444', fontSize: '12px', cursor: 'pointer' }}>
                Remove
              </motion.button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 10px' }}>
              <input placeholder="Company" value={item.company} onChange={e => update(item.id, 'company', e.target.value)} style={inputStyle} />
              <input placeholder="Role / Title" value={item.role} onChange={e => update(item.id, 'role', e.target.value)} style={inputStyle} />
            </div>
            <input placeholder="Duration (e.g. 2022 - Present)" value={item.duration} onChange={e => update(item.id, 'duration', e.target.value)} style={inputStyle} />
            <textarea placeholder="Description / achievements..." value={item.description} onChange={e => update(item.id, 'description', e.target.value)} rows={3}
              style={{ ...inputStyle, resize: 'vertical', marginBottom: 0 }} />
          </motion.div>
        ))}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={add}
        style={{ width: '100%', padding: '12px', background: 'rgba(99,102,241,0.1)', border: '1px dashed rgba(99,102,241,0.4)', borderRadius: '10px', color: '#818cf8', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
        + Add Experience
      </motion.button>
    </motion.div>
  );
}
