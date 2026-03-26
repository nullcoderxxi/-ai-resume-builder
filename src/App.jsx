import './index.css';
import { motion, AnimatePresence } from 'framer-motion';
import { ResumeProvider, useResume } from './context/ResumeContext';
import Navbar from './components/Navbar';
import SectionNav from './components/SectionNav';
import ScoreBar from './components/ScoreBar';
import TemplateSelector from './components/TemplateSelector';
import AIAssistant from './components/AIAssistant';
import ResumePreview from './components/ResumePreview';
import TechBadges from './components/TechBadges';
import PersonalForm from './components/forms/PersonalForm';
import ExperienceForm from './components/forms/ExperienceForm';
import EducationForm from './components/forms/EducationForm';
import SkillsForm from './components/forms/SkillsForm';
import ProjectsForm from './components/forms/ProjectsForm';
import HeroScene from './three/HeroScene';
import useWindowSize from './hooks/useWindowSize';

const SECTION_LABELS = {
  personal: '👤 Personal Info',
  experience: '💼 Experience',
  education: '🎓 Education',
  skills: '⚡ Skills',
  projects: '🚀 Projects',
};

function Builder() {
  const { activeSection } = useResume();
  const { isMobile, isTablet } = useWindowSize();

  const exportPDF = async () => {
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const element = document.getElementById('resume-preview');
      html2pdf().set({
        margin: 0,
        filename: 'resume-amandeep-singh.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }).from(element).save();
    } catch (e) {
      window.print();
    }
  };

  const forms = {
    personal: PersonalForm,
    experience: ExperienceForm,
    education: EducationForm,
    skills: SkillsForm,
    projects: ProjectsForm,
  };
  const ActiveForm = forms[activeSection];

  return (
    <div style={{ minHeight: '100vh', paddingTop: '60px', paddingBottom: '60px' }}>
      <Navbar onExport={exportPDF} />

      {/* Hero */}
      <div style={{ position: 'relative', padding: isMobile ? '40px 16px 30px' : '60px 24px 40px', textAlign: 'center', overflow: 'hidden' }}>
        <HeroScene />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 16px', borderRadius: '20px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8', fontSize: '12px', fontWeight: 700, marginBottom: '16px' }}>
            🤖 AI-Powered Resume Builder
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontSize: isMobile ? '28px' : '50px', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: '12px', letterSpacing: '-2px' }}>
            Build Your Perfect{' '}
            <span style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Resume
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ color: '#718096', fontSize: isMobile ? '14px' : '16px', maxWidth: '500px', margin: '0 auto' }}>
            AI suggestions · Live preview · 3 professional templates · Export PDF
          </motion.p>
        </div>
      </div>

      {/* Main builder grid */}
      <div style={{
        maxWidth: '1400px', margin: '0 auto',
        padding: isMobile ? '0 16px' : '0 24px',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : '260px 1fr 420px',
        gap: '20px',
        alignItems: 'start',
      }}>

        {/* Left sidebar */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <ScoreBar />
          <SectionNav />
          <TemplateSelector />
          {!isMobile && <AIAssistant />}
        </motion.div>

        {/* Form panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass"
          style={{ padding: '24px', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <h2 style={{ color: '#fff', fontSize: '16px', fontWeight: 800 }}>
              {SECTION_LABELS[activeSection]}
            </h2>
            <span style={{ marginLeft: 'auto', padding: '2px 10px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)', borderRadius: '20px', color: '#818cf8', fontSize: '11px', fontWeight: 700 }}>
              Live
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}>
              <ActiveForm />
            </motion.div>
          </AnimatePresence>

          {isMobile && (
            <div style={{ marginTop: '20px' }}>
              <AIAssistant />
            </div>
          )}
        </motion.div>

        {/* Preview panel — desktop only */}
        {!isMobile && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: '#a0aec0', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Live Preview</span>
              <span style={{ color: '#4a5568', fontSize: '11px' }}>A4 · Scaled 65%</span>
            </div>
            <div style={{ height: '640px', overflowY: 'auto', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', padding: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <ResumePreview />
            </div>
          </motion.div>
        )}
      </div>

      {/* Mobile preview */}
      {isMobile && (
        <div style={{ padding: '20px 16px 0' }}>
          <p style={{ color: '#a0aec0', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>
            Live Preview
          </p>
          <div style={{ overflowX: 'auto', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', padding: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <ResumePreview />
          </div>
        </div>
      )}

      <TechBadges />
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <Builder />
    </ResumeProvider>
  );
}
