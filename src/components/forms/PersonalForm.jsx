import { motion } from 'framer-motion';
import { useResume } from '../../context/ResumeContext';

const inputStyle = {
  width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '10px', padding: '10px 14px', color: '#fff', fontSize: '13px', outline: 'none',
  boxSizing: 'border-box', fontFamily: 'inherit', transition: 'border-color 0.2s',
};

const Field = ({ label, name, value, onChange, type = 'text', multiline }) => (
  <div style={{ marginBottom: '14px' }}>
    <label style={{ display: 'block', color: '#a0aec0', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>{label}</label>
    {multiline
      ? <textarea value={value} onChange={e => onChange(name, e.target.value)} rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={e => e.target.style.borderColor = '#6366f1'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
      : <input type={type} value={value} onChange={e => onChange(name, e.target.value)}
          style={inputStyle}
          onFocus={e => e.target.style.borderColor = '#6366f1'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
    }
  </div>
);

export default function PersonalForm() {
  const { resume, updatePersonal } = useResume();
  const p = resume.personal;
  const set = (name, value) => updatePersonal({ [name]: value });

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
        <Field label="Full Name" name="name" value={p.name} onChange={set} />
        <Field label="Job Title" name="title" value={p.title} onChange={set} />
        <Field label="Email" name="email" value={p.email} onChange={set} type="email" />
        <Field label="Phone" name="phone" value={p.phone} onChange={set} />
        <Field label="Location" name="location" value={p.location} onChange={set} />
        <Field label="LinkedIn" name="linkedin" value={p.linkedin} onChange={set} />
      </div>
      <Field label="GitHub" name="github" value={p.github} onChange={set} />
      <Field label="Professional Summary" name="summary" value={p.summary} onChange={set} multiline />
    </motion.div>
  );
}
