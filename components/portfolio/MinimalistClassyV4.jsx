import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Mail, Instagram } from 'lucide-react';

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

export default function MinimalistClassyV4({ data, theme }) {
  const [dark, setDark] = useState(false);
  // Color palette
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.style.setProperty('--bg-main', '#0A0A0A');
      root.style.setProperty('--header-bg', '#0A0A0A');
      root.style.setProperty('--text-main', '#EEEEEE');
      root.style.setProperty('--accent', '#D3CBB8');
      root.style.setProperty('--muted', '#999999');
      root.style.setProperty('--card-bg', '#121212');
      root.style.setProperty('--shadow', '0 4px 32px rgba(255,255,255,0.03)');
    } else {
      root.style.setProperty('--bg-main', '#FDFDF9');
      root.style.setProperty('--header-bg', '#FDFDF9');
      root.style.setProperty('--text-main', '#1B1B1B');
      root.style.setProperty('--accent', '#B29470');
      root.style.setProperty('--muted', '#6E6E6E');
      root.style.setProperty('--card-bg', '#FFFFFF');
      root.style.setProperty('--shadow', '0 4px 32px rgba(0,0,0,0.03)');
    }
  }, [dark]);

  // Data
  const name = data?.name || 'Your Name';
  const headline = data?.headline || 'Editorial Designer & Developer';
  const location = data?.location || 'Remote';
  const summary = data?.summary || 'Design is the silent ambassador of your brand.';
  const projects = data?.projects || [];
  const about = data?.about || summary;
  const experience = data?.experience || [];
  const skills = data?.skills || [];
  const services = [
    'Web Design',
    'Creative Direction',
    'Brand Identity',
    'Art & Typography',
  ];
  const socials = [
    { icon: <Instagram />, url: '#' },
    { icon: <Github />, url: '#' },
    { icon: <Linkedin />, url: '#' },
    { icon: <Mail />, url: '#' },
  ];

  // Animations
  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5, ease: 'easeInOut' } }),
  };
  const floatCard = {
    hidden: { opacity: 0, y: 40, scale: 0.98 },
    visible: (i = 1) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.18, duration: 0.7, ease: 'easeInOut' } }),
    hover: { y: -8, scale: 1.03, boxShadow: '0 8px 32px rgba(0,0,0,0.06)' },
  };

  // Fonts
  const headingFont = 'Cormorant Garamond, Lora, serif';
  const bodyFont = 'Space Grotesk, Satoshi, General Sans, sans-serif';
  const monoFont = 'JetBrains Mono, DM Mono, monospace';

  return (
    <div className="min-h-screen transition-colors duration-500" style={{ background: 'var(--bg-main)', color: 'var(--text-main)', fontFamily: bodyFont }}>
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full flex items-center justify-between px-8 py-6 border-b" style={{ background: 'var(--header-bg)', borderColor: 'var(--muted)' }}>
        <div className="flex items-center gap-8">
          <span className="text-2xl font-serif font-bold tracking-tight" style={{ fontFamily: headingFont }}>{name}</span>
          <nav className="hidden md:flex gap-6 text-lg">
            <a href="#projects" className="hover:underline underline-offset-4 transition-all">Projects</a>
            <a href="#studio" className="hover:underline underline-offset-4 transition-all">Studio</a>
            <a href="#notes" className="hover:underline underline-offset-4 transition-all">Notes</a>
            <a href="#contact" className="hover:underline underline-offset-4 transition-all">✉</a>
          </nav>
        </div>
        <button onClick={() => setDark(d => !d)} className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors ml-4">
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </header>

      {/* Hero Section */}
      <section id="hero" className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-24 relative">
        <motion.h1 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-[56px] md:text-[64px] font-serif font-bold mb-6 leading-tight" style={{ fontFamily: headingFont }}>
          <Typewriter text={summary} />
        </motion.h1>
        <div className="text-xl md:text-2xl font-medium mb-4 flex flex-col items-center gap-2" style={{ color: 'var(--accent)' }}>
          <span>{name} / {headline} / {location}</span>
        </div>
        <div className="mt-8 animate-bounce text-[var(--muted)]">↓ Scroll Down</div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 px-4 md:px-16 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-4xl font-serif font-bold mb-16 text-center" style={{ color: 'var(--accent)', fontFamily: headingFont }}>Featured Projects</motion.h2>
        <div className="grid md:grid-cols-2 gap-12">
          {projects.slice(0, 2).map((proj, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={floatCard}
              custom={i + 1}
              whileHover="hover"
              className="rounded-3xl border p-8 flex flex-col gap-4 transition-all overflow-hidden relative bg-[var(--card-bg)] shadow-lg group cursor-pointer"
              style={{ borderColor: 'var(--muted)', boxShadow: 'var(--shadow)' }}
            >
              <div className="h-56 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative bg-gray-100 dark:bg-gray-900">
                <span className="text-gray-400 text-6xl">🖼️</span>
              </div>
              <h3 className="font-serif font-bold text-2xl mb-1" style={{ color: 'var(--text-main)', fontFamily: headingFont }}>{proj.title}</h3>
              <div className="text-base font-medium mb-1" style={{ color: 'var(--accent)' }}>{proj.role || headline}</div>
              <p className="mb-2 text-lg text-[var(--muted)]">{proj.description}</p>
              <a href={proj.url || '#'} className="mt-2 text-[var(--accent)] underline underline-offset-4 font-mono text-base hover:decoration-2 transition-all" style={{ fontFamily: monoFont }}>Read Case Study →</a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 px-4 md:px-16 max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center border-b" style={{ borderColor: 'var(--muted)' }}>
        <div className="flex-1 flex flex-col items-center md:items-start">
          <div className="w-48 h-64 rounded-3xl bg-gradient-to-br from-[var(--muted)] to-[var(--card-bg)] flex items-center justify-center shadow-lg overflow-hidden mb-8">
            <span className="text-7xl text-[var(--accent)]">🧑‍🎨</span>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <h3 className="text-3xl font-serif font-bold mb-2" style={{ color: 'var(--accent)', fontFamily: headingFont }}>About Me</h3>
          <p className="text-lg text-[var(--text-main)] mb-2" style={{ fontFamily: bodyFont }}>{about}</p>
          <div className="text-base text-[var(--muted)] mb-2">Notable clients: <span className="font-semibold text-[var(--accent)]">Acme Corp, Design Studio, Artify</span></div>
          <blockquote className="italic border-l-4 pl-4 text-lg text-[var(--muted)]" style={{ borderColor: 'var(--accent)' }}>“I seek silence in design.”</blockquote>
        </div>
      </section>

      {/* Studio / Services Section */}
      <section id="studio" className="py-24 px-4 md:px-16 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-4xl font-serif font-bold mb-12 text-center" style={{ color: 'var(--accent)', fontFamily: headingFont }}>Studio / Services</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={i + 1}
              whileHover={{ scale: 0.97, background: 'var(--card-bg)', textDecoration: 'underline' }}
              className="rounded-2xl border p-8 flex items-center justify-center text-2xl font-serif font-semibold bg-[var(--card-bg)] shadow-md cursor-pointer transition-all hover:underline hover:decoration-[var(--accent)]"
              style={{ borderColor: 'var(--muted)', fontFamily: headingFont }}
            >
              ✶ {service}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 md:px-16 max-w-3xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-4xl font-serif font-bold mb-8 text-center" style={{ color: 'var(--accent)', fontFamily: headingFont }}>Contact Me</motion.h2>
        <div className="text-xl text-center mb-8 font-serif italic" style={{ color: 'var(--muted)' }}>“Let’s build something beautiful together.”</div>
        <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex flex-col gap-6 rounded-2xl p-8 border shadow-lg bg-[var(--card-bg)]" style={{ borderColor: 'var(--muted)' }}>
          <input type="text" placeholder="Your Name" className="px-4 py-3 rounded-lg border focus:shadow-lg transition-all text-lg" style={{ borderColor: 'var(--muted)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)', fontFamily: bodyFont }} />
          <input type="email" placeholder="Your Email" className="px-4 py-3 rounded-lg border focus:shadow-lg transition-all text-lg" style={{ borderColor: 'var(--muted)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)', fontFamily: bodyFont }} />
          <textarea placeholder="Your Message" rows={4} className="px-4 py-3 rounded-lg border focus:shadow-lg transition-all text-lg" style={{ borderColor: 'var(--muted)', background: dark ? '#181818' : '#fff', color: 'var(--text-main)', fontFamily: bodyFont }} />
          <button type="submit" className="px-6 py-3 rounded-lg font-semibold shadow transition-all bg-[var(--accent)] text-white hover:scale-105 text-lg" style={{ fontFamily: bodyFont }}>Send →</button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t mt-12" style={{ color: 'var(--text-main)', borderColor: 'var(--muted)', fontFamily: monoFont }}>
        <div className="flex justify-center gap-6 mb-2">
          {socials.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block" style={{ color: 'var(--accent)' }}>
              {s.icon}
            </a>
          ))}
        </div>
        <div>© {new Date().getFullYear()} {name} – Portfolio of Works</div>
        <div className="text-sm mt-2">Built with <span style={{ color: 'var(--accent)' }}>Vite + Tailwind + Framer Motion</span></div>
      </footer>
    </div>
  );
} 