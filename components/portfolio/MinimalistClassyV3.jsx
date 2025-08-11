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
    }, 40);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayed}</span>;
};

export default function MinimalistClassyV3({ data, theme }) {
  const [dark, setDark] = useState(false);
  // Color palette
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.style.setProperty('--bg-main', '#0D0D0D');
      root.style.setProperty('--sidebar-bg', '#1A1A1A');
      root.style.setProperty('--text-main', '#ECECEC');
      root.style.setProperty('--text-muted', '#9A9A9A');
      root.style.setProperty('--accent', '#CBBF8D');
      root.style.setProperty('--hover', '#F0F0F0');
      root.style.setProperty('--border', '#2E2E2E');
      root.style.setProperty('--card-bg', '#161616');
    } else {
      root.style.setProperty('--bg-main', '#FAFAFA');
      root.style.setProperty('--sidebar-bg', '#FFFFFF');
      root.style.setProperty('--text-main', '#1C1C1C');
      root.style.setProperty('--text-muted', '#7A7A7A');
      root.style.setProperty('--accent', '#88816D');
      root.style.setProperty('--hover', '#3E3E3E');
      root.style.setProperty('--border', '#E5E5E5');
      root.style.setProperty('--card-bg', '#FDFDFD');
    }
  }, [dark]);

  // Data
  const name = data?.name || 'Your Name';
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const headline = data?.headline || 'Minimalist Engineer';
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
    visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5, ease: 'easeInOut' } }),
  };
  const slideInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: (i = 1) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeInOut' } }),
  };
  const slideInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: (i = 1) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeInOut' } }),
  };

  // Sidebar nav links
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen font-inter transition-colors duration-500" style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      {/* Side Fixed Navbar */}
      <aside className="fixed top-0 left-0 h-full w-20 md:w-56 flex flex-col items-center md:items-start px-2 md:px-6 py-8 bg-[var(--sidebar-bg)] border-r border-[var(--border)] z-50" style={{ fontFamily: 'Space Grotesk, DM Serif Display, sans-serif', letterSpacing: '-0.5px' }}>
        <div className="mb-8 flex flex-col items-center md:items-start w-full">
          <div className="w-12 h-12 rounded-full bg-[var(--accent)] flex items-center justify-center text-white text-2xl font-bold mb-4">{initials}</div>
          <nav className="flex flex-col gap-2 w-full">
            {navLinks.map((link, i) => (
              <a key={i} href={link.href} className="px-2 py-2 rounded-lg font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors text-base md:text-lg">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-auto flex flex-col gap-4 items-center md:items-start w-full">
          <button onClick={() => setDark(d => !d)} className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors">
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* Main Content (split layout) */}
      <main className="md:ml-56 ml-20">
        {/* HERO SECTION */}
        <section id="home" className="min-h-[80vh] flex flex-col md:flex-row items-center justify-center px-6 py-24 gap-12 border-b border-[var(--border)]" style={{ fontFamily: 'Space Grotesk, DM Serif Display, sans-serif' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft} className="flex-1 flex flex-col items-start justify-center max-w-xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4" style={{ color: 'var(--text-main)' }}><Typewriter text={name} /></h1>
            <h2 className="text-xl md:text-2xl font-medium mb-4" style={{ color: 'var(--accent)' }}>{headline}</h2>
            <p className="text-base md:text-lg mb-8 text-[var(--text-muted)]">{summary}</p>
            <a href="#portfolio" className="px-6 py-3 rounded-lg font-semibold shadow transition-all bg-[var(--accent)] text-white hover:scale-105">→ View Work</a>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight} className="flex-1 flex items-center justify-center">
            {/* Abstract image/portrait placeholder */}
            <div className="w-64 h-64 rounded-3xl bg-gradient-to-br from-[var(--accent)] to-[var(--card-bg)] flex items-center justify-center shadow-lg overflow-hidden">
              <span className="text-7xl text-[var(--hover)]">🧑‍💻</span>
            </div>
          </motion.div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="min-h-[60vh] flex flex-col md:flex-row items-stretch px-6 py-24 gap-12 border-b border-[var(--border)]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft} className="flex-1 flex flex-col justify-center">
            {/* Project cards slider (show 1 at a time) */}
            {projects.length > 0 ? (
              <div className="w-full max-w-md mx-auto">
                {projects.slice(0, 1).map((proj, i) => (
                  <motion.div key={i} className="rounded-2xl border p-6 mb-6 bg-[var(--card-bg)] shadow-lg group transition-all hover:scale-[1.02]" style={{ borderColor: 'var(--border)' }} whileHover={{ scale: 1.03 }}>
                    <div className="h-40 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative bg-gray-100 dark:bg-gray-900">
                      <span className="text-gray-400 text-5xl">🖼️</span>
                    </div>
                    <h3 className="font-bold text-xl mb-1" style={{ color: 'var(--text-main)' }}>{proj.title}</h3>
                    <p className="mb-2 text-[var(--text-muted)]">{proj.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies && proj.technologies.map((tag, j) => (
                        <span key={j} className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent)] text-white">{tag}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-[var(--text-muted)]">No projects yet.</div>
            )}
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight} className="flex-1 flex flex-col justify-center">
            {/* Project details (auto change on hover/click) */}
            {projects.length > 0 ? (
              <div className="w-full max-w-md mx-auto p-6 rounded-2xl bg-[var(--card-bg)] border shadow-lg" style={{ borderColor: 'var(--border)' }}>
                <h4 className="text-lg font-semibold mb-2" style={{ color: 'var(--accent)' }}>{projects[0].title}</h4>
                <p className="text-base text-[var(--text-main)] mb-4">{projects[0].description}</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {projects[0].technologies && projects[0].technologies.map((tag, j) => (
                    <span key={j} className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent)] text-white">{tag}</span>
                  ))}
                </div>
                <a href={projects[0].url || '#'} className="text-[var(--accent)] underline text-sm">View Project →</a>
              </div>
            ) : null}
          </motion.div>
        </section>

        {/* EXPERTISE SECTION */}
        <section id="expertise" className="min-h-[60vh] flex flex-col md:flex-row items-stretch px-6 py-24 gap-12 border-b border-[var(--border)]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft} className="flex-1 flex flex-col justify-center">
            <h3 className="font-semibold text-[var(--accent)] mb-4">Experience Timeline</h3>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i + 1} className="rounded-xl p-4 border transition-shadow hover:shadow-lg bg-[var(--card-bg)]" style={{ borderColor: 'var(--border)' }}>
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
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight} className="flex-1 flex flex-col justify-center">
            <h3 className="font-semibold text-[var(--accent)] mb-4">Skills & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i + 1} className="px-4 py-2 rounded-full text-sm font-semibold shadow border" style={{ background: 'var(--accent)', color: '#fff', borderColor: 'var(--accent)' }}>
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="min-h-[40vh] flex flex-col md:flex-row items-stretch px-6 py-24 gap-12 border-b border-[var(--border)]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft} className="flex-1 flex flex-col justify-center">
            <blockquote className="italic text-lg text-[var(--text-muted)] mb-8">"Let's build something beautiful together."</blockquote>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight} className="flex-1 flex flex-col justify-center">
            <form className="flex flex-col gap-6 rounded-2xl p-8 border shadow-lg bg-[var(--card-bg)]" style={{ borderColor: 'var(--border)' }}>
              <input type="text" placeholder="Your Name" className="px-4 py-3 rounded-lg border focus:shadow-lg transition-all" style={{ borderColor: 'var(--border)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
              <input type="email" placeholder="Your Email" className="px-4 py-3 rounded-lg border focus:shadow-lg transition-all" style={{ borderColor: 'var(--border)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
              <textarea placeholder="Your Message" rows={4} className="px-4 py-3 rounded-lg border focus:shadow-lg transition-all" style={{ borderColor: 'var(--border)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)' }} />
              <button type="submit" className="px-6 py-3 rounded-lg font-semibold shadow transition-all bg-[var(--accent)] text-white hover:scale-105">Send Message</button>
            </form>
            <div className="flex justify-center gap-6 mt-8">
              {socials.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="text-2xl transition-colors" style={{ color: 'var(--accent)' }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 text-center border-t mt-12" style={{ color: 'var(--text-main)', borderColor: 'var(--border)' }}>
          <div className="flex justify-center gap-4 mb-2">
            {socials.map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block" style={{ color: 'var(--accent)' }}>
                {s.icon}
              </a>
            ))}
          </div>
          <div>© {new Date().getFullYear()} {name} – Crafted with <span style={{ color: 'var(--accent)' }}>❤️</span></div>
        </footer>
      </main>
    </div>
  );
} 