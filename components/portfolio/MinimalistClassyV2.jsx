import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Mail } from 'lucide-react';

// Typewriter effect (simple custom or use a library)
const Typewriter = ({ text }) => {
  const [displayed, setDisplayed] = React.useState('');
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayed}</span>;
};

export default function MinimalistClassyV2({ data, theme }) {
  const [dark, setDark] = useState(false);
  // Color palette
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.style.setProperty('--bg-main', '#121212');
      root.style.setProperty('--section-bg', '#1E1E1E');
      root.style.setProperty('--text-main', '#EAEAEA');
      root.style.setProperty('--text-muted', '#AAAAAA');
      root.style.setProperty('--accent', '#A58C5C');
      root.style.setProperty('--divider', '#2A2A2A');
      root.style.setProperty('--shadow', '0 2px 16px rgba(255,255,255,0.04)');
    } else {
      root.style.setProperty('--bg-main', '#F9F9F9');
      root.style.setProperty('--section-bg', '#FFFFFF');
      root.style.setProperty('--text-main', '#1A1A1A');
      root.style.setProperty('--text-muted', '#5A5A5A');
      root.style.setProperty('--accent', '#A58C5C');
      root.style.setProperty('--divider', '#E0E0E0');
      root.style.setProperty('--shadow', '0 2px 16px rgba(0,0,0,0.02)');
    }
  }, [dark]);

  // Data
  const name = data?.name || 'Your Name';
  const headline = data?.headline || 'Digital Artisan | Engineer | Minimalist';
  const summary = data?.summary || 'I build elegant, performant digital experiences.';
  const projects = data?.projects || [];
  const about = data?.about || summary;
  const experience = data?.experience || [];
  const skills = data?.skills || [];
  const socials = [
    { icon: <Github />, url: '#' },
    { icon: <Linkedin />, url: '#' },
    { icon: <Mail />, url: '#' },
  ];

  // Animations
  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' } }),
  };
  const slideIn = {
    hidden: { opacity: 0, x: 60 },
    visible: (i = 1) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.7, ease: 'easeOut' } }),
  };

  return (
    <div className="min-h-screen font-inter transition-colors duration-500" style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      {/* Fixed Top Nav */}
      <motion.nav initial="hidden" animate="visible" variants={fadeIn} className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex items-center justify-between bg-opacity-90 backdrop-blur border-b" style={{ background: 'var(--bg-main)', borderColor: 'var(--divider)' }}>
        <div className="flex items-center gap-4">
          <span className="font-bold text-xl tracking-tight font-playfair" style={{ color: 'var(--accent)' }}>[●]</span>
          <a href="#home" className="px-3 py-1 transition-colors font-medium hover:text-[var(--accent)]">Home</a>
          <a href="#work" className="px-3 py-1 transition-colors font-medium hover:text-[var(--accent)]">Work</a>
          <a href="#about" className="px-3 py-1 transition-colors font-medium hover:text-[var(--accent)]">About</a>
          <a href="#contact" className="px-3 py-1 transition-colors font-medium hover:text-[var(--accent)]">Contact</a>
        </div>
        <button onClick={() => setDark(d => !d)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center min-h-[80vh] py-32 text-center overflow-hidden" style={{ background: 'var(--bg-main)' }}>
        {/* Animated dot grid background (placeholder) */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute w-full h-full bg-gradient-to-br from-[#f9f9f9] via-[#f3ede2] to-[#e7e3d8] opacity-80 animate-pulse-slow" />
          {/* SVG dot grid or animated pattern can go here */}
        </div>
        <motion.h1 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-5xl md:text-7xl font-playfair font-bold mb-4">
          <Typewriter text={`Hi, I'm ${name}`} />
        </motion.h1>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={1} className="text-2xl md:text-3xl font-medium mb-6" style={{ color: 'var(--accent)' }}>
          <Typewriter text={headline} />
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={2} className="text-lg max-w-2xl mx-auto mb-8 text-[var(--text-muted)]">
          {summary}
        </motion.p>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={3} className="flex gap-4 justify-center">
          <a href="#" className="px-6 py-3 rounded-lg font-semibold shadow transition-all" style={{ background: 'var(--accent)', color: '#fff' }}>Download CV</a>
          <a href="#contact" className="px-6 py-3 rounded-lg border-2 font-semibold transition-all" style={{ borderColor: 'var(--accent)', color: 'var(--accent)', background: 'var(--section-bg)' }}>Get In Touch</a>
        </motion.div>
      </section>

      {/* Work/Projects Section */}
      <section id="work" className="py-24 px-4 md:px-16 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-4xl font-playfair font-bold mb-12 text-center" style={{ color: 'var(--accent)' }}>Work</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={slideIn}
              custom={i + 1}
              className="group rounded-2xl border p-6 flex flex-col gap-4 transition-all overflow-hidden relative cursor-pointer shadow-lg"
              style={{ background: 'var(--section-bg)', borderColor: 'var(--divider)', boxShadow: 'var(--shadow)' }}
            >
              <div className="h-40 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative bg-gray-100 dark:bg-gray-900">
                {/* Project image placeholder */}
                <span className="text-gray-400 text-5xl">🖼️</span>
                {/* Overlay CTA on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                  <span className="text-white font-semibold bg-[var(--accent)] px-4 py-2 rounded-lg shadow-lg">View Project →</span>
                </div>
              </div>
              <h3 className="font-bold text-xl mb-1 font-playfair" style={{ color: 'var(--text-main)' }}>{proj.title}</h3>
              <p className="mb-2 text-[var(--text-muted)]">{proj.description}</p>
              <div className="flex flex-wrap gap-2">
                {proj.technologies && proj.technologies.map((tag, j) => (
                  <span key={j} className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent)] text-white">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 md:px-16 max-w-5xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} className="text-4xl font-playfair font-bold mb-12 text-center" style={{ color: 'var(--accent)' }}>About Me</motion.h2>
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} className="flex-shrink-0">
            <div className="w-40 h-40 rounded-full bg-gray-200 dark:bg-gray-800 border-4 border-[var(--divider)] shadow-lg mb-4 flex items-center justify-center">
              {/* Profile image placeholder */}
              <span className="text-5xl text-gray-400">👤</span>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} className="flex-1">
            <p className="text-lg mb-8 text-[var(--text-muted)]">{about}</p>
            <div className="mb-8">
              <h3 className="font-semibold text-[var(--accent)] mb-4">Experience Timeline</h3>
              <div className="space-y-4">
                {experience.map((exp, i) => (
                  <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i + 1} className="rounded-xl p-4 border transition-shadow hover:shadow-lg" style={{ background: 'var(--section-bg)', borderColor: 'var(--divider)', boxShadow: 'var(--shadow)' }}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold" style={{ color: 'var(--text-main)' }}>{exp.title}</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{exp.period || exp.startDate}</span>
                    </div>
                    <div className="text-sm mb-1" style={{ color: 'var(--text-main)', opacity: 0.85 }}>{exp.company}</div>
                    <div className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>{exp.location}</div>
                    {exp.description && (
                      <ul className="list-disc pl-6 text-[var(--text-main)] text-sm mt-2">
                        {exp.description.split(/(?<=[.!?])\s+/).filter(Boolean).map((sentence, idx) => (
                          <li key={idx}>{sentence.trim()}</li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--accent)] mb-4">Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <motion.span key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i + 1} className="px-4 py-2 rounded-full text-sm font-semibold shadow border" style={{ background: 'var(--accent)', color: '#fff', borderColor: 'var(--accent)' }}>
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
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-4xl font-playfair font-bold mb-12 text-center" style={{ color: 'var(--accent)' }}>Contact</motion.h2>
        <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex flex-col gap-6 rounded-2xl p-8 border shadow-lg" style={{ background: 'var(--section-bg)', borderColor: 'var(--divider)', boxShadow: 'var(--shadow)' }}>
          <input type="text" placeholder="Your Name" className="px-4 py-3 rounded-lg border" style={{ borderColor: 'var(--divider)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
          <input type="email" placeholder="Your Email" className="px-4 py-3 rounded-lg border" style={{ borderColor: 'var(--divider)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
          <textarea placeholder="Your Message" rows={4} className="px-4 py-3 rounded-lg border" style={{ borderColor: 'var(--divider)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
          <button type="submit" className="px-6 py-3 rounded-lg font-semibold shadow transition-all" style={{ background: 'var(--accent)', color: '#fff' }}>Send Message</button>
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
      <footer className="py-8 text-center border-t mt-12" style={{ color: 'var(--text-main)', borderColor: 'var(--divider)' }}>
        <div className="flex justify-center gap-4 mb-2">
          {socials.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block" style={{ color: 'var(--accent)' }}>
              {s.icon}
            </a>
          ))}
        </div>
        <div>© 2025 {name} • Built with <span style={{ color: 'var(--accent)' }}>Minimalist Classy V2</span></div>
      </footer>
    </div>
  );
} 