import React, { useState } from 'react';
import { motion } from 'framer-motion';
// import Lottie from 'lottie-react'; // Uncomment if you add Lottie files
// import sampleLottie from '../../public/lottie/sample.json'; // Example

// Icons (Lucide, Heroicons, etc.)
import { Sun, Moon, Github, Linkedin, Mail, Instagram, Download, Home, User, Briefcase, FileText, Send } from 'lucide-react';

// Typewriter effect (simple custom or use a library)
const Typewriter = ({ text }) => {
  const [displayed, setDisplayed] = React.useState('');
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayed}</span>;
};

export default function MinimalistClassy({ data, theme }) {
  // Dark mode state
  const [dark, setDark] = useState(false);
  // Add state for expanded experience
  const [expandedExp, setExpandedExp] = useState(null);
  // Add state for expanded project
  const [expandedProject, setExpandedProject] = useState(null);
  // Placeholder data
  const name = data?.name || 'Your Name';
  const creativeTitle = data?.headline || 'Software Alchemist';
  const tagline = data?.summary || 'Building elegant solutions for complex problems.';
  const projects = data?.projects || [
    { title: 'Project One', desc: 'A cool project.', tags: ['React', 'API'], image: '', url: '#' },
    { title: 'Project Two', desc: 'Another cool project.', tags: ['Next.js', 'UI'], image: '', url: '#' },
    { title: 'Project Three', desc: 'Yet another project.', tags: ['Node', 'Cloud'], image: '', url: '#' },
  ];
  const about = data?.about || 'I am a passionate developer with a love for minimal, beautiful design.';
  const experience = data?.experience || [
    { title: 'Senior Dev', company: 'Tech Co', period: '2022–Now', desc: 'Leading frontend team.', achievements: ['Managed a team of 5 frontend developers.', 'Led the development of a new user dashboard with 90% user satisfaction.', 'Implemented a robust CI/CD pipeline for faster deployments.'] },
    { title: 'Developer', company: 'Web Studio', period: '2020–2022', desc: 'Built web apps.', achievements: ['Developed a responsive e-commerce website using Next.js and Tailwind CSS.', 'Optimized performance by 40% through code splitting and lazy loading.', 'Collaborated with designers to implement a modern UI/UX design system.'] },
  ];
  const skills = data?.skills || ['React', 'Next.js', 'Node.js', 'UI/UX', 'Cloud'];
  const socials = [
    { icon: <Github />, url: '#' },
    { icon: <Linkedin />, url: '#' },
    { icon: <Mail />, url: '#' },
    { icon: <Instagram />, url: '#' },
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' } }),
  };
  const slideDown = {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };
  const slideInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };
  const slideInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  // Dark mode classes
  const darkClass = dark ? 'dark bg-[#111] text-white' : 'bg-white text-[#111]';

  // CSS variables for theme colors
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.style.setProperty('--bg-main', '#111111');
      root.style.setProperty('--text-main', '#EDEDED');
      root.style.setProperty('--text-secondary', '#AFAFAF');
      root.style.setProperty('--card-bg', '#1C1C1C');
      root.style.setProperty('--border', '#2C2C2C');
      root.style.setProperty('--shadow', '0 2px 16px rgba(255,255,255,0.05)');
      root.style.setProperty('--button-hover', '#1A1A1A');
    } else {
      root.style.setProperty('--bg-main', '#F5F5F5');
      root.style.setProperty('--text-main', '#1A1A1A');
      root.style.setProperty('--text-secondary', '#5A5A5A');
      root.style.setProperty('--card-bg', '#FFFFFF');
      root.style.setProperty('--border', '#DDDDDD');
      root.style.setProperty('--shadow', '0 2px 16px rgba(0,0,0,0.03)');
      root.style.setProperty('--button-hover', '#EAEAEA');
    }
    root.style.setProperty('--accent', '#D4AF37');
    root.style.setProperty('--accent-hover', '#B28D1B');
    root.style.setProperty('--button-text', '#FFFFFF');
  }, [dark]);

  return (
    <div className={`min-h-screen font-inter transition-colors duration-500`} style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      {/* Navbar */}
      <motion.nav initial="hidden" animate="visible" variants={slideDown} className="sticky top-0 z-50 w-full px-8 py-4 flex items-center justify-between bg-opacity-80 backdrop-blur border-b" style={{ background: 'var(--bg-main)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-4">
          <span className="font-bold text-xl tracking-tight font-playfair" style={{ color: 'var(--accent)' }}>[Logo]</span>
          <a href="#home" className="px-3 py-1 transition-colors flex items-center hover:text-[var(--accent-secondary)]"><Home className="w-4 h-4 mr-1" />Home</a>
          <a href="#projects" className="px-3 py-1 transition-colors flex items-center hover:text-[var(--accent-secondary)]"><Briefcase className="w-4 h-4 mr-1" />Projects</a>
          <a href="#about" className="px-3 py-1 transition-colors flex items-center hover:text-[var(--accent-secondary)]"><User className="w-4 h-4 mr-1" />About</a>
          <a href="#cv" className="px-3 py-1 transition-colors flex items-center hover:text-[var(--accent-secondary)]"><FileText className="w-4 h-4 mr-1" />CV</a>
          <a href="#contact" className="px-3 py-1 transition-colors flex items-center hover:text-[var(--accent-secondary)]"><Send className="w-4 h-4 mr-1" />Contact</a>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setDark(d => !d)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center min-h-[60vh] py-24 text-center overflow-hidden" style={{ background: 'var(--bg-main)' }}>
        {/* Animated background (could use Lottie or CSS blobs/fog) */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          {/* <Lottie animationData={sampleLottie} loop autoplay className="w-full h-full opacity-40" /> */}
          <div className="absolute w-full h-full bg-gradient-to-br from-blue-50 via-white to-pink-50 opacity-60 animate-pulse-slow" />
        </div>
        <motion.h1 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-5xl md:text-7xl font-playfair font-bold mb-4">
          Hi, I’m {name}
        </motion.h1>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1} className="text-2xl md:text-3xl font-semibold mb-4" style={{ color: 'var(--accent)' }}>
          <Typewriter text={creativeTitle} />
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={2} className="text-lg max-w-2xl mx-auto mb-8 text-gray-700 dark:text-gray-300">
          {tagline}
        </motion.p>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={3} className="flex gap-4 justify-center">
          <a href="#projects" className="px-6 py-3 rounded-lg font-semibold shadow transition-all" style={{ background: 'var(--accent)', color: 'var(--button-text)' }} onMouseOver={e => e.currentTarget.style.background = 'var(--accent-hover)'} onMouseOut={e => e.currentTarget.style.background = 'var(--accent)'}>View Projects</a>
          <a href="#cv" className="px-6 py-3 rounded-lg border-2 font-semibold transition-all flex items-center gap-2" style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--card-bg)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-hover)'} onMouseOut={e => e.currentTarget.style.color = 'var(--accent)'}><Download className="w-5 h-5" />Download CV</a>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 md:px-16 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl font-playfair font-bold mb-12 text-center" style={{ color: 'var(--accent)' }}>Projects</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((proj, i) => {
            const isExpanded = expandedProject === i;
            // Find the most relevant experience for this project
            let matchedExp = null;
            if (experience && experience.length > 0) {
              matchedExp = experience.find(exp =>
                (proj.company && exp.company && proj.company === exp.company) ||
                (proj.title && exp.title && proj.title.toLowerCase().includes(exp.title.toLowerCase()))
              );
            }
            return (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                custom={i + 1}
                whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(0,0,0,0.10)' }}
                className="group rounded-2xl border p-6 flex flex-col gap-4 transition-all overflow-hidden relative cursor-pointer" style={{ background: 'var(--card-bg)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
                onClick={() => setExpandedProject(isExpanded ? null : i)}
              >
                <div className="h-32 rounded-xl mb-4 flex items-center justify-center" style={{ background: dark ? '#181818' : '#F5F5F5' }}>
                  {/* <Lottie animationData={sampleLottie} loop autoplay className="w-20 h-20" /> */}
                  <span className="text-gray-400">[Image]</span>
                </div>
                <h3 className="font-bold text-xl mb-1" style={{ color: 'var(--text-main)' }}>{proj.title}</h3>
                <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>{proj.description || proj.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.tags && proj.tags.map((tag, j) => (
                    <span key={j} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'var(--accent)', color: 'var(--button-text)' }}>{tag}</span>
                  ))}
                </div>
                <div className="absolute inset-0 transition-all" style={{ background: isExpanded ? 'var(--accent)10' : 'transparent' }} />
                <motion.div
                  initial={false}
                  animate={isExpanded ? { height: 'auto', opacity: 1, marginTop: 16 } : { height: 0, opacity: 0, marginTop: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  {isExpanded && (
                    <div className="pt-2">
                      <div className="font-semibold text-blue-600 mb-1">Roles & Responsibilities:</div>
                      {matchedExp && matchedExp.achievements && matchedExp.achievements.length > 0 ? (
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 text-sm mb-2">
                          {matchedExp.achievements.map((ach, k) => (
                            <li key={k}>{ach}</li>
                          ))}
                        </ul>
                      ) : (
                        <div className="text-gray-400 text-xs">No roles/responsibilities found for this project.</div>
                      )}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 md:px-16 max-w-5xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft} className="text-4xl font-playfair font-bold mb-12" style={{ color: 'var(--accent)' }}>About Me</motion.h2>
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft} className="flex-shrink-0">
            <div className="w-40 h-40 rounded-full bg-gray-200 dark:bg-gray-800 border-4 border-blue-200 dark:border-blue-800 shadow-lg mb-4 flex items-center justify-center">
              {/* <Lottie animationData={sampleLottie} loop autoplay className="w-24 h-24" /> */}
              <span className="text-5xl text-gray-400">👤</span>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight} className="flex-1">
            <p className="text-lg text-gray-800 dark:text-gray-200 mb-8">{about}</p>
            <div className="mb-8">
              <h3 className="font-semibold text-blue-600 mb-4">Experience</h3>
              <div className="space-y-4">
                {experience.map((exp, i) => {
                  const isExpanded = expandedExp === i;
                  // Use achievements if present, otherwise split description into bullet points
                  const details = Array.isArray(exp.achievements) && exp.achievements.length > 0
                    ? exp.achievements
                    : (exp.desc ? exp.desc.split(/\n|\.|\u2022|\-/).map(s => s.trim()).filter(Boolean) : []);
                  return (
                    <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={i + 1} className="rounded-xl p-4 border cursor-pointer transition-shadow hover:shadow-lg" style={{ background: 'var(--card-bg)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }} onClick={() => setExpandedExp(isExpanded ? null : i)}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold" style={{ color: 'var(--text-main)' }}>{exp.title}</span>
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{exp.period}</span>
                      </div>
                      <div className="text-sm mb-1" style={{ color: 'var(--text-main)', opacity: 0.85 }}>{exp.company}</div>
                      <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{exp.desc}</div>
                      {/* Detailed list of work experience details */}
                      {details.length > 0 && (
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 text-sm mt-2">
                          {details.map((point, k) => (
                            <li key={k}>{point}</li>
                          ))}
                        </ul>
                      )}
                      <motion.div
                        initial={false}
                        animate={isExpanded ? { height: 'auto', opacity: 1, marginTop: 16 } : { height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        {isExpanded && (
                          <div className="pt-2">
                            {/* Show description as bullet points when expanded */}
                            {exp.description && (
                              <ul className="mb-2 list-disc pl-6 text-base font-medium" style={{ color: dark ? '#fff' : '#222' }}>
                                {exp.description.split(/(?<=[.!?])\s+/).filter(Boolean).map((sentence, idx) => (
                                  <li key={idx}>{sentence.trim()}</li>
                                ))}
                              </ul>
                            )}
                            <div className="font-semibold text-blue-600 mb-1">Roles & Responsibilities:</div>
                            {exp.achievements && exp.achievements.length > 0 ? (
                              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 text-sm mb-2">
                                {exp.achievements.map((ach, k) => (
                                  <li key={k}>{ach}</li>
                                ))}
                              </ul>
                            ) : (
                              <div className="text-gray-400 text-xs">No roles/responsibilities listed for this experience.</div>
                            )}
                          </div>
                        )}
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-blue-600 mb-4">Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <motion.span key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={i + 1} className="px-4 py-2 rounded-full text-sm font-semibold shadow border" style={{ background: 'var(--accent)', color: 'var(--button-text)', borderColor: 'var(--accent)' }}>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 md:px-16 max-w-3xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl font-playfair font-bold mb-12 text-center" style={{ color: 'var(--accent)' }}>Contact</motion.h2>
        <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="flex flex-col gap-6 rounded-2xl p-8 border shadow-lg" style={{ background: 'var(--card-bg)', borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}>
          <input type="text" placeholder="Your Name" className="px-4 py-3 rounded-lg border" style={{ borderColor: 'var(--border)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
          <input type="email" placeholder="Your Email" className="px-4 py-3 rounded-lg border" style={{ borderColor: 'var(--border)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
          <textarea placeholder="Your Message" rows={4} className="px-4 py-3 rounded-lg border" style={{ borderColor: 'var(--border)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
          <button type="submit" className="px-6 py-3 rounded-lg font-semibold shadow transition-all" style={{ background: 'var(--accent)', color: 'var(--button-text)' }} onMouseOver={e => e.currentTarget.style.background = 'var(--accent-hover)'} onMouseOut={e => e.currentTarget.style.background = 'var(--accent)'}>Send Message</button>
        </motion.form>
        <div className="flex justify-center gap-6 mt-8">
          {socials.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="text-2xl transition-colors" style={{ color: 'var(--accent)' }}>
              {s.icon}
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t mt-12" style={{ color: 'var(--text-main)', borderColor: 'var(--border)' }}>
        <div className="flex justify-center gap-4 mb-2">
          {socials.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block" style={{ color: 'var(--accent)' }}>
              {s.icon}
            </a>
          ))}
        </div>
        <div>© 2025 {name} – Built with <span style={{ color: 'var(--accent-hover)' }}>❤️</span></div>
      </footer>
    </div>
  );
} 