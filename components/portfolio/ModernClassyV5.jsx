import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Mail } from 'lucide-react';

const Typewriter = ({ text }) => {
  const [displayed, setDisplayed] = React.useState('');
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayed}</span>;
};

export default function ModernClassyV5({ data, theme }) {
  const [dark, setDark] = useState(false);
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.style.setProperty('--bg-main', '#0D0D0D');
      root.style.setProperty('--text-main', '#EAEAEA');
      root.style.setProperty('--accent-line', '#B9B3A9');
      root.style.setProperty('--link-hover', '#FFFFFF');
      root.style.setProperty('--card-border', '#2A2A2A');
      root.style.setProperty('--highlight', '#9D6C00');
    } else {
      root.style.setProperty('--bg-main', '#FCFCFC');
      root.style.setProperty('--text-main', '#1A1A1A');
      root.style.setProperty('--accent-line', '#7A6F52'); // was #B9B3A9, now darker for contrast
      root.style.setProperty('--link-hover', '#000000');
      root.style.setProperty('--card-border', '#DDDDDD');
      root.style.setProperty('--highlight', '#B29470'); // was #FFE9A3, now richer gold for contrast
    }
  }, [dark]);

  // Data
  const name = data?.name || 'YOURNAME™';
  const location = data?.location || 'Remote';
  const role = data?.headline || 'Creative Engineer';
  const stack = data?.skills?.slice(0, 3).join(' / ') || 'React / Node / TypeScript';
  const projects = data?.projects || [];
  const about = data?.about || 'I believe in slow thinking, fast execution.';
  const toolkit = data?.skills || ['React', 'Node', 'TypeScript', 'Next.js', 'Tailwind'];
  const achievements = [
    'AVAILABLE FOR FREELANCE 2025',
    'JAVASCRIPT LOVER',
    'TOOLS BUILDER',
    'REMOTE FIRST',
    'EXPERIENCE: 6+ YRS',
  ];
  const socials = [
    { icon: <Mail />, url: '#' },
    { icon: <Github />, url: '#' },
    { icon: <Linkedin />, url: '#' },
  ];

  // Animations
  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5, ease: 'easeInOut' } }),
  };
  const snapCard = {
    hidden: { opacity: 0, y: 40, scale: 0.98 },
    visible: (i = 1) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.18, duration: 0.7, ease: 'easeInOut' } }),
    hover: { scale: 1.03, borderColor: 'var(--highlight)' },
  };

  // Fonts
  const headingFont = 'Plus Jakarta Sans, sans-serif';
  const bodyFont = 'IBM Plex Sans, Sora, sans-serif';
  const monoFont = 'DM Mono, Geist Mono, monospace';

  return (
    <div className="min-h-screen transition-colors duration-500" style={{ background: 'var(--bg-main)', color: 'var(--text-main)', fontFamily: bodyFont }}>
      {/* Top Nav */}
      <header className="w-full flex items-center justify-between px-8 py-6 border-b" style={{ borderColor: 'var(--accent-line)' }}>
        <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: headingFont }}>{name}</span>
        <nav className="flex gap-8 text-lg">
          <a href="#experience" className="font-bold hover:underline underline-offset-4 transition-all">✳ Projects</a>
          <a href="#contact" className="font-bold hover:underline underline-offset-4 transition-all">✳ Contact</a>
        </nav>
        <button onClick={() => setDark(d => !d)} className="p-2 rounded-full hover:bg-[var(--card-border)] transition-colors ml-4">
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </header>

      {/* Landing Intro */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-24 border-b" style={{ borderColor: 'var(--accent-line)' }}>
        <motion.h1 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: headingFont, letterSpacing: '-0.5px' }}>
          CREATIVE ENGINEER
        </motion.h1>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={1} className="text-2xl md:text-4xl font-bold mb-4" style={{ fontFamily: headingFont, color: 'var(--highlight)' }}>
          BUILDING USEFUL, BEAUTIFUL TOOLS.
        </motion.h2>
        <div className="text-lg md:text-xl font-medium mb-4" style={{ color: 'var(--accent-line)' }}>{location} / {role} / {stack}</div>
        <div className="mt-8 animate-bounce text-[var(--accent-line)]">↘</div>
      </section>

      {/* About Section (Split) */}
      <section className="py-24 px-4 md:px-16 max-w-6xl mx-auto flex flex-col md:flex-row gap-16 border-b" style={{ borderColor: 'var(--card-border)' }}>
        <div className="flex-1 flex flex-col items-start sticky top-32 self-start">
          <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: headingFont, color: 'var(--highlight)' }}>About</h3>
          {/* Location and Short Description */}
          <div className="flex items-center gap-3 mb-2 text-base font-mono" style={{ color: 'var(--accent-line)', fontFamily: monoFont }}>
            <span role="img" aria-label="Location">📍</span>
            <span>{location}</span>
          </div>
          {data?.summary && (
            <div className="mb-4 text-base text-[var(--accent-line)] font-mono" style={{ fontFamily: monoFont }}>
              {data.summary}
            </div>
          )}
          <p className="text-lg mb-6" style={{ fontFamily: bodyFont }}>{about}</p>
          <div className="text-base font-mono mb-2" style={{ fontFamily: monoFont, color: 'var(--accent-line)' }}>I believe in slow thinking, fast execution.</div>
        </div>
        {Array.isArray(data?.awards) && data.awards.length > 0 && (
          <div className="flex-1 flex flex-col gap-6">
            <h4 className="text-xl font-bold mb-2" style={{ fontFamily: headingFont }}>Timeline & Facts</h4>
            <div className="space-y-4">
              {data.awards.map((award, i) => (
                <div key={i} className="rounded-lg border p-4 bg-[var(--bg-main)]" style={{ borderColor: 'var(--card-border)' }}>
                  <div className="font-bold" style={{ color: 'var(--highlight)' }}>{award.name}</div>
                  <div className="text-base text-[var(--text-main)]">{award.description}</div>
                  <div className="text-xs text-[var(--accent-line)]">{award.date}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Projects Section (moved below About) */}
      <section id="projects" className="py-24 px-4 md:px-16 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-3xl font-bold mb-12" style={{ fontFamily: headingFont, color: 'var(--highlight)' }}>Projects</motion.h2>
        <div className="flex flex-col gap-10">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={snapCard}
              custom={i + 1}
              whileHover="hover"
              className="flex flex-col md:flex-row items-stretch gap-6 rounded-2xl border p-6 bg-white dark:bg-[#161616] shadow-md group cursor-pointer transition-all hover:border-[var(--highlight)]"
              style={{ borderColor: 'var(--card-border)', boxShadow: '0 2px 16px rgba(0,0,0,0.04)' }}
            >
              <div className="w-full md:w-64 h-40 rounded-xl flex-shrink-0 bg-gray-100 dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                <span className="text-gray-400 text-5xl">🖼️</span>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-2xl mb-1" style={{ fontFamily: headingFont }}>{proj.title}</h3>
                  <div className="text-base font-mono mb-1" style={{ fontFamily: monoFont, color: 'var(--accent-line)' }}>{proj.technologies?.join(' • ')}</div>
                  <p className="mb-2 text-lg text-[var(--text-main)]">{proj.description}</p>
                </div>
                <a href={proj.url || '#'} className="mt-2 text-[var(--highlight)] underline underline-offset-4 font-mono text-base hover:decoration-2 transition-all" style={{ fontFamily: monoFont }}>View Project →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 md:px-16 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-3xl font-bold mb-12" style={{ fontFamily: headingFont, color: 'var(--highlight)' }}>Experience</motion.h2>
        <div className="flex flex-col gap-8">
          {(data.experience || []).map((exp, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={snapCard}
              custom={i + 1}
              whileHover="hover"
              className="rounded-2xl border p-6 bg-white dark:bg-[#161616] shadow-md transition-all hover:border-[var(--highlight)]"
              style={{ borderColor: 'var(--card-border)', boxShadow: '0 2px 16px rgba(0,0,0,0.04)', color: 'var(--text-main)', background: 'var(--bg-main)', fontFamily: bodyFont }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-2" style={{ color: 'var(--text-main)', fontFamily: bodyFont }}>
                <span className="font-bold text-xl" style={{ fontFamily: headingFont, color: 'var(--text-main)' }}>{exp.title}</span>
                <span className="text-base font-mono" style={{ fontFamily: bodyFont, color: 'var(--text-main)' }}>{exp.company}</span>
                <div className="text-sm font-mono" style={{ fontFamily: bodyFont, color: 'var(--text-main)' }}>
                  {exp.startDate} - {exp.endDate || 'Present'}
                  {exp.location && <span className="ml-2">| {exp.location}</span>}
                </div>
              </div>
              {exp.description && (
                <ul className="list-disc pl-6 text-base mt-2" style={{ color: 'var(--text-main)', fontFamily: bodyFont }}>
                  {exp.description.split(/(?<=[.!?])\s+/).filter(Boolean).map((sentence, idx) => (
                    <li key={idx} style={{ fontFamily: bodyFont }}>{sentence.trim()}</li>
                  ))}
                </ul>
              )}
              {exp.achievements && exp.achievements.length > 0 && (
                <ul className="list-disc pl-6 text-base mt-2" style={{ color: 'var(--highlight)', fontFamily: bodyFont }}>
                  {exp.achievements.map((ach, idx) => (
                    <li key={idx} style={{ fontFamily: bodyFont }}>{ach}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Toolkit + Values */}
      <section className="py-24 px-4 md:px-16 max-w-6xl mx-auto border-b" style={{ borderColor: 'var(--card-border)' }}>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-3xl font-bold mb-8" style={{ fontFamily: headingFont, color: 'var(--highlight)' }}>Toolkit + Values</motion.h2>
        <div className="flex flex-wrap gap-4 mb-8">
          {toolkit.map((tool, i) => (
            <span key={i} className="px-4 py-2 rounded-lg border font-mono text-base bg-[var(--bg-main)]" style={{ borderColor: 'var(--card-border)', fontFamily: monoFont }}>{tool}</span>
          ))}
        </div>
        <div className="text-xl font-mono" style={{ fontFamily: monoFont, color: 'var(--accent-line)' }}>
          "I believe in slow thinking, fast execution."
        </div>
      </section>

      {/* Marquee Achievements */}
      <section className="w-full py-4 border-y bg-[var(--highlight)] text-[var(--bg-main)] font-mono text-lg overflow-x-hidden whitespace-nowrap" style={{ borderColor: 'var(--card-border)', fontFamily: monoFont }}>
        <div className="animate-marquee inline-block min-w-full">
          {achievements.map((a, i) => (
            <span key={i} className="mx-8">{a} •</span>
          ))}
        </div>
      </section>

      {/* Big CTA */}
      <section className="py-24 px-4 md:px-16 max-w-4xl mx-auto flex flex-col items-center gap-8">
        <h2 className="text-4xl font-bold mb-4 text-center" style={{ fontFamily: headingFont }}>Let’s work together</h2>
        <div className="flex gap-6">
          {socials.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full font-bold shadow transition-all bg-[var(--highlight)] text-[var(--bg-main)] hover:scale-105 text-lg flex items-center gap-2" style={{ fontFamily: bodyFont }}>{s.icon}</a>
          ))}
        </div>
      </section>

      {/* Thin Footer */}
      <footer className="py-4 text-center border-t mt-12 text-base font-mono" style={{ color: 'var(--accent-line)', borderColor: 'var(--card-border)', fontFamily: monoFont }}>
        © {new Date().getFullYear()} {name} | Powered by ☁ + ⚡ + ⌘
      </footer>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
} 