import { useResume } from '../context/ResumeContext';
import { motion } from 'framer-motion';

function ModernTemplate({ resume }) {
  const p = resume.personal;
  return (
    <div style={{ background: '#fff', width: '210mm', minHeight: '297mm', display: 'flex', fontSize: '10pt', fontFamily: 'Arial, sans-serif', color: '#222' }}>
      {/* Left sidebar */}
      <div style={{ width: '35%', background: '#1e1b4b', color: '#fff', padding: '24px 18px' }}>
        <div style={{ marginBottom: '24px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 800, marginBottom: '12px' }}>
            {p.name?.[0] || 'A'}
          </div>
          <h1 style={{ fontSize: '16pt', fontWeight: 800, marginBottom: '4px', color: '#fff' }}>{p.name}</h1>
          <p style={{ fontSize: '10pt', color: '#a5b4fc' }}>{p.title}</p>
        </div>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#a5b4fc', marginBottom: '10px', borderBottom: '1px solid rgba(165,180,252,0.3)', paddingBottom: '6px' }}>Contact</h3>
          {[{ label: p.email }, { label: p.phone }, { label: p.location }, { label: p.linkedin }, { label: p.github }].filter(i => i.label).map((item, i) => (
            <p key={i} style={{ fontSize: '8pt', color: '#e0e7ff', marginBottom: '5px', wordBreak: 'break-all' }}>{item.label}</p>
          ))}
        </div>
        <div>
          <h3 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#a5b4fc', marginBottom: '10px', borderBottom: '1px solid rgba(165,180,252,0.3)', paddingBottom: '6px' }}>Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {resume.skills.map(skill => (
              <span key={skill} style={{ padding: '3px 8px', background: 'rgba(99,102,241,0.4)', borderRadius: '4px', fontSize: '7pt', color: '#e0e7ff' }}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
      {/* Right main */}
      <div style={{ flex: 1, padding: '24px 20px' }}>
        {p.summary && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '11pt', fontWeight: 800, color: '#1e1b4b', borderBottom: '2px solid #6366f1', paddingBottom: '5px', marginBottom: '8px' }}>Summary</h2>
            <p style={{ fontSize: '9pt', lineHeight: 1.6, color: '#374151' }}>{p.summary}</p>
          </div>
        )}
        {resume.experience.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '11pt', fontWeight: 800, color: '#1e1b4b', borderBottom: '2px solid #6366f1', paddingBottom: '5px', marginBottom: '10px' }}>Experience</h2>
            {resume.experience.map(exp => (
              <div key={exp.id} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: '10pt' }}>{exp.role}</strong>
                  <span style={{ fontSize: '8pt', color: '#6b7280' }}>{exp.duration}</span>
                </div>
                <p style={{ fontSize: '9pt', color: '#6366f1', marginBottom: '4px' }}>{exp.company}</p>
                <p style={{ fontSize: '8pt', color: '#374151', lineHeight: 1.6 }}>{exp.description}</p>
              </div>
            ))}
          </div>
        )}
        {resume.education.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '11pt', fontWeight: 800, color: '#1e1b4b', borderBottom: '2px solid #6366f1', paddingBottom: '5px', marginBottom: '10px' }}>Education</h2>
            {resume.education.map(edu => (
              <div key={edu.id} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: '10pt' }}>{edu.degree}</strong>
                  <span style={{ fontSize: '8pt', color: '#6b7280' }}>{edu.duration}</span>
                </div>
                <p style={{ fontSize: '9pt', color: '#6366f1' }}>{edu.institution}</p>
              </div>
            ))}
          </div>
        )}
        {resume.projects.length > 0 && (
          <div>
            <h2 style={{ fontSize: '11pt', fontWeight: 800, color: '#1e1b4b', borderBottom: '2px solid #6366f1', paddingBottom: '5px', marginBottom: '10px' }}>Projects</h2>
            {resume.projects.map(proj => (
              <div key={proj.id} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: '10pt' }}>{proj.name}</strong>
                  <span style={{ fontSize: '8pt', color: '#6b7280' }}>{proj.tech}</span>
                </div>
                <p style={{ fontSize: '8pt', color: '#374151', lineHeight: 1.6 }}>{proj.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MinimalTemplate({ resume }) {
  const p = resume.personal;
  return (
    <div style={{ background: '#fff', width: '210mm', minHeight: '297mm', padding: '32px', fontFamily: 'Georgia, serif', color: '#111' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '2px solid #111', paddingBottom: '16px' }}>
        <h1 style={{ fontSize: '22pt', fontWeight: 800, letterSpacing: '-1px', marginBottom: '4px' }}>{p.name}</h1>
        <p style={{ fontSize: '11pt', color: '#555', marginBottom: '6px' }}>{p.title}</p>
        <p style={{ fontSize: '8pt', color: '#777' }}>{[p.email, p.phone, p.location, p.linkedin].filter(Boolean).join(' · ')}</p>
      </div>
      {p.summary && <div style={{ marginBottom: '20px' }}><p style={{ fontSize: '9pt', lineHeight: 1.8, color: '#333', fontStyle: 'italic' }}>{p.summary}</p></div>}
      {resume.experience.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '11pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px', color: '#111' }}>Experience</h2>
          {resume.experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: '10pt' }}>{exp.role} — {exp.company}</strong>
                <span style={{ fontSize: '9pt', color: '#777' }}>{exp.duration}</span>
              </div>
              <p style={{ fontSize: '9pt', color: '#444', lineHeight: 1.7, marginTop: '4px' }}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}
      {resume.skills.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '11pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>Skills</h2>
          <p style={{ fontSize: '9pt', color: '#333', lineHeight: 1.8 }}>{resume.skills.join(' · ')}</p>
        </div>
      )}
      {resume.education.length > 0 && (
        <div>
          <h2 style={{ fontSize: '11pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>Education</h2>
          {resume.education.map(edu => (
            <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '10pt' }}><strong>{edu.degree}</strong> — {edu.institution}</span>
              <span style={{ fontSize: '9pt', color: '#777' }}>{edu.duration}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CreativeTemplate({ resume }) {
  const p = resume.personal;
  return (
    <div style={{ background: '#0f0720', width: '210mm', minHeight: '297mm', fontFamily: 'Arial, sans-serif', color: '#fff' }}>
      <div style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', padding: '28px 28px 40px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
        <h1 style={{ fontSize: '22pt', fontWeight: 900, marginBottom: '4px', letterSpacing: '-1px' }}>{p.name}</h1>
        <p style={{ fontSize: '12pt', color: '#c4b5fd', marginBottom: '10px' }}>{p.title}</p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[p.email, p.phone, p.location].filter(Boolean).map((item, i) => (
            <span key={i} style={{ fontSize: '8pt', color: '#ddd6fe' }}>{item}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: '24px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div>
          {p.summary && <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a78bfa', marginBottom: '8px' }}>About</h2>
            <p style={{ fontSize: '8pt', lineHeight: 1.7, color: '#d1d5db' }}>{p.summary}</p>
          </div>}
          {resume.skills.length > 0 && <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a78bfa', marginBottom: '8px' }}>Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {resume.skills.map(s => <span key={s} style={{ padding: '3px 8px', background: 'rgba(139,92,246,0.25)', border: '1px solid rgba(139,92,246,0.4)', borderRadius: '4px', fontSize: '7pt', color: '#c4b5fd' }}>{s}</span>)}
            </div>
          </div>}
          {resume.education.length > 0 && <div>
            <h2 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a78bfa', marginBottom: '8px' }}>Education</h2>
            {resume.education.map(e => <div key={e.id} style={{ marginBottom: '10px' }}>
              <p style={{ fontSize: '9pt', fontWeight: 700 }}>{e.degree}</p>
              <p style={{ fontSize: '8pt', color: '#a78bfa' }}>{e.institution}</p>
              <p style={{ fontSize: '7pt', color: '#6b7280' }}>{e.duration}</p>
            </div>)}
          </div>}
        </div>
        <div>
          {resume.experience.length > 0 && <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a78bfa', marginBottom: '8px' }}>Experience</h2>
            {resume.experience.map(e => <div key={e.id} style={{ marginBottom: '14px', paddingLeft: '10px', borderLeft: '2px solid #6366f1' }}>
              <p style={{ fontSize: '9pt', fontWeight: 700 }}>{e.role}</p>
              <p style={{ fontSize: '8pt', color: '#a78bfa' }}>{e.company} · {e.duration}</p>
              <p style={{ fontSize: '7pt', color: '#9ca3af', lineHeight: 1.6, marginTop: '4px' }}>{e.description}</p>
            </div>)}
          </div>}
          {resume.projects.length > 0 && <div>
            <h2 style={{ fontSize: '9pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a78bfa', marginBottom: '8px' }}>Projects</h2>
            {resume.projects.map(proj => <div key={proj.id} style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '9pt', fontWeight: 700 }}>{proj.name}</p>
              <p style={{ fontSize: '7pt', color: '#a78bfa', marginBottom: '2px' }}>{proj.tech}</p>
              <p style={{ fontSize: '7pt', color: '#9ca3af', lineHeight: 1.6 }}>{proj.description}</p>
            </div>)}
          </div>}
        </div>
      </div>
    </div>
  );
}

export default function ResumePreview() {
  const { resume, activeTemplate } = useResume();

  const templates = { modern: ModernTemplate, minimal: MinimalTemplate, creative: CreativeTemplate };
  const Template = templates[activeTemplate] || ModernTemplate;

  return (
    <motion.div id="resume-preview"
      initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}
      style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', transform: 'scale(0.65)', transformOrigin: 'top center', width: '210mm', margin: '0 auto' }}>
      <Template resume={resume} />
    </motion.div>
  );
}
