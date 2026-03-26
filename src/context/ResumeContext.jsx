import { createContext, useContext, useState } from 'react';

const defaultResume = {
  personal: { name: 'Amandeep Singh', title: 'Full Stack Developer', email: 'amandeepsiingh22@gmail.com', phone: '+44 7700 900000', location: 'London, UK', linkedin: 'linkedin.com/in/aman1999', github: 'github.com/nullcoderxxi', summary: 'Full-stack MERN developer with 3+ years of experience building scalable web applications. MSc Project Management, BPP University London.' },
  experience: [
    { id: 1, company: 'Tech Startup London', role: 'Full Stack Developer', duration: '2022 - Present', description: 'Built and deployed 5+ production React/Node.js applications serving 10k+ users. Reduced API response time by 40% through Redis caching.' },
    { id: 2, company: 'Freelance', role: 'MERN Stack Developer', duration: '2021 - 2022', description: 'Delivered 8 client projects including e-commerce platforms and SaaS dashboards using React, Node.js, and MongoDB.' },
  ],
  education: [
    { id: 1, institution: 'BPP University London', degree: 'MSc Project Management', duration: '2022 - 2023' },
    { id: 2, institution: 'IIT Delhi', degree: 'BTech Computer Science', duration: '2017 - 2021' },
  ],
  skills: ['React.js', 'Node.js', 'MongoDB', 'GraphQL', 'TypeScript', 'Docker', 'AWS', 'Redis', 'Next.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS'],
  projects: [
    { id: 1, name: 'DevBlog CMS', description: 'Full-stack blog platform with GraphQL API, JWT auth, and Three.js animations.', tech: 'React, GraphQL, MongoDB', link: '#' },
    { id: 2, name: 'StockPulse', description: 'Real-time stock dashboard with Recharts, live market data simulation.', tech: 'React, Recharts, Framer Motion', link: '#' },
  ],
};

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resume, setResume] = useState(defaultResume);
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [activeSection, setActiveSection] = useState('personal');

  const updatePersonal = (data) => setResume(r => ({ ...r, personal: { ...r.personal, ...data } }));
  const updateExperience = (items) => setResume(r => ({ ...r, experience: items }));
  const updateEducation = (items) => setResume(r => ({ ...r, education: items }));
  const updateSkills = (skills) => setResume(r => ({ ...r, skills }));
  const updateProjects = (items) => setResume(r => ({ ...r, projects: items }));

  const score = (() => {
    let s = 0;
    if (resume.personal.name) s += 10;
    if (resume.personal.summary?.length > 50) s += 15;
    if (resume.experience.length > 0) s += 20;
    if (resume.education.length > 0) s += 15;
    if (resume.skills.length >= 5) s += 20;
    if (resume.projects.length > 0) s += 20;
    return s;
  })();

  return (
    <ResumeContext.Provider value={{ resume, activeTemplate, setActiveTemplate, activeSection, setActiveSection, updatePersonal, updateExperience, updateEducation, updateSkills, updateProjects, score }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => useContext(ResumeContext);
