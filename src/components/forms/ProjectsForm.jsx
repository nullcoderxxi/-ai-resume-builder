import { motion, AnimatePresence } from 'framer-motion';
import { useResume } from '../../context/ResumeContext';

const inputStyle = {
  width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '13px', outline: 'none',
  boxSizing: 'border-box', fontFamily: 'inherit', marginBottom: '8px',
};

export default function ProjectsForm() {
  const { resume, updateProjects } = useResume();
  const items = resume.projects;

  const update = (id, field, value) => updateProjects(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  const add = () => updateProjects([...items, { id: Date.now(), name: '', description: '', tech: '', link: '' }]);
  const remove = (id) => updateProjects(items.filter(i => i.id !== id));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <AnimatePresence>
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: '#8b5cf6', fontSize: '12px', fontWeight: 700 }}>Project {i + 1}</span>
              <motion.button whileHover={{ scale: 1.1 }} onClick={() => remove(item.id)}
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '6px', padding: '2px 8px', color: '#ef4444', fontSize: '12px', cursor: 'pointer' }}>
                Remove
              </motion.button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 10px' }}>
              <input placeholder="Project Name" value={item.name} onChange={e => update(item.id, 'name', e.target.value)} style={inputStyle} />
              <input placeholder="Tech Stack" value={item.tech} onChange={e => update(item.id, 'tech', e.target.value)} style={inputStyle} />
            </div>
            <textarea placeholder="Description..." value={item.description} onChange={e => update(item.id, 'description', e.target.value)} rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            <input placeholder="Link (optional)" value={item.link} onChange={e => update(item.id, 'link', e.target.value)} style={{ ...inputStyle, marginBottom: 0 }} />
          </motion.div>
        ))}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={add}
        style={{ width: '100%', padding: '12px', background: 'rgba(139,92,246,0.1)', border: '1px dashed rgba(139,92,246,0.4)', borderRadius: '10px', color: '#8b5cf6', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
        + Add Project
      </motion.button>
    </motion.div>
  );
}
