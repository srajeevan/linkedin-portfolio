import React, { useEffect, useRef, useState } from 'react';
import { Home as HomeIcon, Phone as ContactIcon, Calendar as BackgroundIcon, Award as PortfolioIcon, X as CloseIcon, Mail, Github, Linkedin, Facebook, User, MessageSquare } from 'lucide-react';

export default function OsamaModern({ data }) {
  // Only use fields from provided data
  const {
    name,
    headline,
    profileImage,
    location,
    city,
    residence,
    age,
    languages = [],
    programmingLanguages = [],
    skills = [],
    tools = [],
    email,
    phone,
    resume,
    github,
    linkedin,
    twitter,
    instagram,
    codepen,
    about,
    stats = [],
    recommendations = [],
    experience = [],
    education = [],
    projects = [],
  } = data || {};

  // Animation on scroll
  const fadeRefs = useRef([]);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);
  let fadeIdx = 0;
  const fadeRef = (delay = 0) => (el) => {
    if (el) {
      el.classList.add('fade-in');
      el.style.animationDelay = `${delay}ms`;
    }
    fadeRefs.current[fadeIdx++] = el;
  };
  fadeIdx = 0;

  // Typewriter animation for latest job title only
  let animatedText = '';
  if (Array.isArray(experience) && experience.length > 0) {
    animatedText = experience[0]?.title || experience[0]?.position || '';
  }
  if (!animatedText) {
    animatedText = headline || '';
  }
  const [typedText, setTypedText] = useState('');
  React.useEffect(() => {
    let i = 0;
    setTypedText('');
    const interval = setInterval(() => {
      setTypedText((prev) => prev + animatedText[i]);
      i++;
      if (i >= animatedText.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, [animatedText]);

  // Social links: always show icons, clickable only if link present
  const socialLinks = [
    { name: 'GitHub', url: github, icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.686-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.699 1.028 1.593 1.028 2.686 0 3.847-2.338 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .267.18.577.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" /></svg>
    ) },
    { name: 'LinkedIn', url: linkedin, icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 8a6 6 0 016 6v6h-4v-6a2 2 0 00-4 0v6h-4v-6a6 6 0 016-6z" /><circle cx="8" cy="8" r="2" /></svg>
    ) },
    { name: 'Twitter', url: twitter, icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4.36a9.09 9.09 0 01-2.88 1.1A4.52 4.52 0 0016.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.69 5.4 4.07 3.7 1.64 1.15c-.38.65-.6 1.4-.6 2.2 0 1.52.77 2.86 1.95 3.65A4.48 4.48 0 01.96 6v.06c0 2.13 1.52 3.91 3.54 4.31-.37.1-.76.16-1.16.16-.28 0-.55-.03-.81-.08.55 1.72 2.15 2.97 4.05 3A9.05 9.05 0 010 19.54a12.8 12.8 0 006.92 2.03c8.3 0 12.85-6.87 12.85-12.85 0-.2 0-.39-.01-.58A9.22 9.22 0 0023 3z" /></svg>
    ) },
    { name: 'Instagram', url: instagram, icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" /></svg>
    ) },
    { name: 'CodePen', url: codepen, icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 22 7 22 17 12 22 2 17 2 7 12 2" /><line x1="12" y1="22" x2="12" y2="15" /><polyline points="22 7 12 12 2 7" /><polyline points="2 17 12 12 22 17" /></svg>
    ) },
  ];

  // Sidebar nav items (move inside component)
  const navItems = [
    { label: 'Home', icon: <HomeIcon className="w-6 h-6 mr-3" />, href: '#home' },
    { label: 'Contact', icon: <ContactIcon className="w-6 h-6 mr-3" />, href: '#contact' },
    { label: 'Background', icon: <BackgroundIcon className="w-6 h-6 mr-3" />, href: '#background' },
    { label: 'Portfolio', icon: <PortfolioIcon className="w-6 h-6 mr-3" />, href: '#portfolio' },
  ];
  // Fix: define activeNav state before use
  const [activeNav, setActiveNav] = useState('Home');

  // Ref for contact section
  const contactRef = useRef(null);
  // Show/hide contact section
  const [showContact, setShowContact] = useState(false);
  // Update sidebar nav click to show contact section and scroll to it
  const handleNavClick = (label) => {
    setActiveNav(label);
    if (label === 'Contact') {
      setShowContact(true);
      setTimeout(() => {
        if (contactRef.current) {
          contactRef.current.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      setShowContact(false);
    }
  };

  // --- Skill extraction and experience calculation ---
  // Helper: parse date string to Date object
  function parseDate(dateStr) {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return isNaN(d) ? null : d;
  }

  // Helper: calculate years between two dates
  function yearsBetween(start, end) {
    if (!start || !end) return 0;
    return Math.max(0, (end - start) / (1000 * 60 * 60 * 24 * 365.25));
  }

  // Collect all skills from skills array (string or {name})
  let extractedSkills = Array.isArray(skills)
    ? skills.map(s => (typeof s === 'string' ? s : s.name || s)).filter(Boolean)
    : [];

  // Collect all technologies from projects
  let projectSkills = [];
  if (Array.isArray(projects)) {
    projects.forEach(project => {
      if (Array.isArray(project.technologies)) {
        project.technologies.forEach(tech => {
          if (tech && typeof tech === 'string') projectSkills.push(tech);
        });
      }
      // Optionally, extract keywords from project.description (not implemented for simplicity)
    });
  }

  // Merge and deduplicate all skills
  let allSkills = Array.from(new Set([...extractedSkills, ...projectSkills]));

  // Calculate years of experience for each skill
  const now = new Date();
  function calcSkillYears(skill) {
    let totalYears = 0;
    if (Array.isArray(experience)) {
      experience.forEach(exp => {
        // Check if skill is mentioned in title, description, or achievements
        const fields = [exp.title, exp.description, ...(Array.isArray(exp.achievements) ? exp.achievements : [])];
        const found = fields.some(f => f && typeof f === 'string' && f.toLowerCase().includes(skill.toLowerCase()));
        if (found) {
          const start = parseDate(exp.startDate);
          const end = parseDate(exp.endDate) || now;
          totalYears += yearsBetween(start, end);
        }
      });
    }
    return totalYears;
  }

  // For progress bar: map 0-10 years to 0-100%
  function yearsToPercent(years) {
    if (!years || years <= 0) return 10;
    if (years >= 10) return 100;
    return Math.round((years / 10) * 100);
  }

  // Sidebar rendering
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Enhanced Navbar with avatar and animated text */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 border-b border-gray-800 px-16 py-6 flex items-center justify-between shadow-[0_2px_16px_0_rgba(0,0,0,0.25)] backdrop-blur-md" style={{minHeight: '90px', marginLeft: '20rem'}}>
        <div className="flex items-center gap-5">
          {/* Avatar */}
          {profileImage ? (
            <img src={profileImage} alt="avatar" className="w-14 h-14 rounded-full border-2 border-green-400 shadow-md bg-gray-900 object-cover" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-blue-400 flex items-center justify-center text-2xl font-bold text-black">👤</div>
          )}
          {/* Logo */}
          <div className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent select-none" style={{letterSpacing: '-0.03em'}}>Portfolio</div>
        </div>
        {/* Animated Headline */}
        <div className="flex-1 flex justify-center">
          <span className="text-xl md:text-2xl font-bold text-white whitespace-nowrap">
            {typedText}<span className="blinking-cursor">|</span>
          </span>
        </div>
        {/* Remove nav links from top navbar */}
      </nav>
      {/* Sidebar */}
      <aside className="w-80 min-h-screen bg-black/90 border-r-2 border-gray-900 flex flex-col items-center py-10 px-6 sticky top-0 z-10 mt-16">
        {/* Avatar */}
        {profileImage && (
          <img src={profileImage} alt={name} className="w-32 h-32 rounded-full border-4 border-gray-700 shadow-xl mb-6 object-cover" />
        )}
        {name && <h1 className="text-2xl font-bold mb-1 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent" ref={fadeRef(0)}>{name}</h1>}
        {headline && <div className="text-base text-gray-300 mb-4" ref={fadeRef(100)}>{headline}</div>}
        {/* Sidebar Navigation Menu */}
        <div className="w-full flex flex-col gap-3 mt-8 mb-10">
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={e => { e.preventDefault(); handleNavClick(item.label); }}
              className={`flex items-center px-6 py-3 rounded-2xl font-semibold text-lg transition-all duration-200 ${activeNav === item.label ? 'bg-green-400 text-black shadow-lg' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
              style={{marginBottom: '0.5rem'}}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </div>
        {/* Expertise and Competencies */}
        {allSkills.length > 0 && (
          <div className="w-full mb-8">
            <div className="text-base font-semibold text-white mb-4">Experties and Competencies</div>
            {allSkills.map((skill, idx) => {
              const years = calcSkillYears(skill);
              const percent = yearsToPercent(years);
              return (
                <div key={skill || idx} className="mb-3">
                  <div className="flex justify-between text-sm text-gray-200 mb-1">
                    <span>{skill}</span>
                    <span>{years > 0 ? `${percent}%` : ''}</span>
                  </div>
                  {years > 0 && (
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-2 bg-green-400 rounded-full" style={{ width: `${percent}%` }}></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {/* Tools */}
        {tools.length > 0 && (
          <div className="w-full mb-8">
            <div className="text-base font-semibold text-white mb-4">Tools</div>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, idx) => (
                <span key={tool.name || tool || idx} className="px-4 py-1 bg-gray-800 text-gray-200 rounded-full text-sm font-medium shadow-sm">{tool.name || tool}</span>
              ))}
            </div>
          </div>
        )}
        {/* Contact Info */}
        <div className="w-full border-t border-b border-gray-800 py-4 mb-4">
          {email && <div className="mb-2"><span className="font-semibold text-xs">Email Address</span><br /><a href={`mailto:${email}`} className="text-green-400 hover:underline text-sm">{email}</a></div>}
          {phone && <div><span className="font-semibold text-xs">Phone</span><br /><a href={`tel:${phone}`} className="text-green-400 hover:underline text-sm">{phone}</a></div>}
        </div>
        {/* Download Resume */}
        {resume && (
          <a href={resume} target="_blank" rel="noopener noreferrer" className="w-full mt-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg text-center font-semibold shadow hover:from-green-600 hover:to-blue-600 transition-all duration-300 flex items-center justify-center gap-2">
            Download Resume
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 4v12" /></svg>
          </a>
        )}
        {/* Social Links: always show icons, clickable only if link present */}
        <div className="flex gap-4 mt-8">
          {socialLinks.map(link => link.url ? (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors" aria-label={link.name}>{link.icon}</a>
          ) : (
            <span key={link.name} className="text-gray-700 cursor-not-allowed opacity-50" aria-label={link.name}>{link.icon}</span>
          ))}
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center py-20 px-4 md:px-12 bg-transparent" style={{minHeight: '100vh'}}>
        {/* Animated Intro */}
        {about && (
          <section id="about" className="w-full max-w-3xl mb-12 text-center fade-in" ref={fadeRef(0)}>
            <div className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent animate-pulse">Hello, Check This Out!</div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex-1">
                <div className="text-lg md:text-2xl font-bold text-white mb-2">
                  <span className="text-green-400">&lt;div&gt;</span> I am a {headline} <span className="text-green-400">&lt;/div&gt;</span>
                </div>
                <a href="#experience" className="inline-block mt-6 px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-semibold text-lg shadow transition-all duration-300">Explore</a>
              </div>
              {profileImage && (
                <img src={profileImage} alt={name} className="w-40 h-40 rounded-full shadow-2xl object-cover bg-gray-900 border-4 border-green-400" />
              )}
            </div>
          </section>
        )}
        {/* Experience Section */}
        {experience.length > 0 && (
          <section id="experience" className="w-full max-w-3xl mb-12 fade-in" ref={fadeRef(100)}>
            <div className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Experience</div>
            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <div key={idx} className="bg-gray-900/80 rounded-xl p-6 shadow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <div className="text-lg font-semibold text-green-300">{exp.title || exp.position}</div>
                    <div className="text-xs text-gray-400">
                      {exp.startDate && <span>{exp.startDate}</span>}
                      {exp.startDate && exp.endDate && ' - '}
                      {exp.endDate && <span>{exp.endDate}</span>}
                    </div>
                  </div>
                  {exp.company && <div className="text-gray-400 mb-1">{exp.company}</div>}
                  {exp.description && (
                    <ul className="list-disc list-inside pl-0 text-gray-200 text-sm mt-2 ml-4" style={{paddingLeft: 0}}>
                      {exp.description.split(/(?<=[.!?])\s+/).filter(Boolean).map((sentence, i) => (
                        <li key={i} style={{textIndent: '-1.5em', paddingLeft: '1.5em'}}> {sentence.trim()} </li>
                      ))}
                    </ul>
                  )}
                  {Array.isArray(exp.achievements) && exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside text-gray-300 mt-2 ml-4">
                      {exp.achievements.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
        {/* Projects Section */}
        {projects.length > 0 && (
          <section id="projects" className="w-full max-w-3xl mb-12 fade-in" ref={fadeRef(200)}>
            <div className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Projects</div>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <div key={idx} className="bg-gray-900/80 rounded-xl p-6 shadow flex flex-col">
                  <div className="text-lg font-semibold text-green-300 mb-1">{project.title || project.name}</div>
                  {project.description && (
                    <ul className="list-disc list-inside pl-0 text-gray-200 text-sm mb-2 ml-4" style={{paddingLeft: 0}}>
                      {project.description.split(/(?<=[.!?])\s+/).filter(Boolean).map((sentence, i) => (
                        <li key={i} style={{textIndent: '-1.5em', paddingLeft: '1.5em'}}> {sentence.trim()} </li>
                      ))}
                    </ul>
                  )}
                  {Array.isArray(project.achievements) && project.achievements.length > 0 && (
                    <ul className="list-disc list-inside text-gray-300 mb-2 ml-4">
                      {project.achievements.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-green-900/40 text-green-200 rounded text-xs">{tech}</span>
                      ))}
                    </div>
                  )}
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-auto text-green-400 hover:underline text-xs">View Project</a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
        {/* Education Section */}
        {education.length > 0 && (
          <section id="education" className="w-full max-w-3xl mb-12 fade-in" ref={fadeRef(300)}>
            <div className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Education</div>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-gray-900/80 rounded-xl p-6 shadow">
                  <div className="text-lg font-semibold text-green-300 mb-1">{edu.degree || edu.title}</div>
                  {edu.institution && <div className="text-gray-400 mb-1">{edu.institution || edu.school}</div>}
                  {(edu.startDate || edu.endDate) && (
                    <div className="text-xs text-gray-400 mb-2">
                      {edu.startDate && <span>{edu.startDate}</span>}
                      {edu.startDate && edu.endDate && ' - '}
                      {edu.endDate && <span>{edu.endDate}</span>}
                    </div>
                  )}
                  {edu.description && <div className="text-gray-200 text-sm mt-2">{edu.description}</div>}
                </div>
              ))}
            </div>
          </section>
        )}
        {/* Stats Cards */}
        {stats.length > 0 && (
          <section className="w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, idx) => (
              <div key={stat.label} className="bg-gray-900/80 rounded-xl p-6 flex flex-col items-center shadow-lg fade-in" ref={fadeRef(400 + idx * 50)}>
                {stat.icon && <span className="mb-2 text-2xl">{stat.icon}</span>}
                <span className="text-2xl font-bold text-green-400">{stat.value}</span>
                <span className="text-xs text-gray-400 text-center mt-1">{stat.label}</span>
              </div>
            ))}
          </section>
        )}
        {/* Tools Grid */}
        {tools.length > 0 && (
          <section className="w-full max-w-3xl mb-12">
            <div className="text-lg font-semibold text-gray-200 mb-4">Tools & Technologies</div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {tools.map((tool, idx) => (
                <div key={tool.name || tool} className="flex flex-col items-center fade-in" ref={fadeRef(500 + idx * 30)}>
                  <span className="text-xs text-gray-400 mb-1">{tool.name || tool}</span>
                  <span className="text-xs text-gray-300 text-center">{tool.name || tool}</span>
                </div>
              ))}
            </div>
          </section>
        )}
        {/* Recommendations */}
        {recommendations.length > 0 && (
          <section className="w-full max-w-3xl mb-12">
            <div className="text-lg font-semibold text-gray-200 mb-4">Recommendations</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map((rec, idx) => (
                <div key={rec.author} className="bg-gray-900/80 rounded-xl p-6 shadow fade-in" ref={fadeRef(600 + idx * 50)}>
                  <div className="flex items-center mb-3">
                    {rec.avatar && <img src={rec.avatar} alt={rec.author} className="w-10 h-10 rounded-full mr-3" />}
                    <span className="font-semibold text-green-400">{rec.author}</span>
                  </div>
                  <p className="text-gray-200 text-sm">{rec.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {/* Contact Section (only visible when Contact is active) */}
        {showContact && (
          <section ref={contactRef} id="contact" className="w-full max-w-4xl mt-20 mb-12">
            <div className="text-xl font-bold mb-6 text-white">Contact Information</div>
            <div className="bg-[#181818] rounded-xl p-6 flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-6">
              <div className="flex-1 flex flex-col gap-2 text-sm text-white">
                <div><span className="font-semibold">Country:</span> <span className="text-gray-400">{data.country || ''}</span></div>
                <div><span className="font-semibold">City:</span> <span className="text-gray-400">{data.city || data.location || ''}</span></div>
                <div><span className="font-semibold">Company:</span> <span className="text-gray-400">{(data.experience && data.experience[0]?.company) || ''}</span></div>
              </div>
              <div className="flex-1 flex flex-col gap-2 text-sm text-white">
                <div><span className="font-semibold">Email:</span> <span className="text-gray-400">{data.email || ''}</span></div>
                <div><span className="font-semibold">Linkedin:</span> <span className="text-gray-400">{data.linkedin || ''}</span></div>
                <div><span className="font-semibold">Phone:</span> <span className="text-gray-400">{data.phone || ''}</span></div>
              </div>
            </div>
            {/* Social Icons Row (only clickable if user data is available) */}
            <div className="bg-[#181818] rounded-xl p-4 flex justify-center gap-10 mb-8">
              {data.email ? (
                <a href={`mailto:${data.email}`} className="text-white hover:text-green-400 text-2xl"><Mail /></a>
              ) : (
                <span className="text-gray-700 opacity-50 text-2xl cursor-not-allowed"><Mail /></span>
              )}
              {data.github ? (
                <a href={data.github} className="text-white hover:text-green-400 text-2xl" target="_blank" rel="noopener noreferrer"><Github /></a>
              ) : (
                <span className="text-gray-700 opacity-50 text-2xl cursor-not-allowed"><Github /></span>
              )}
              {data.linkedin ? (
                <a href={data.linkedin} className="text-white hover:text-green-400 text-2xl" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
              ) : (
                <span className="text-gray-700 opacity-50 text-2xl cursor-not-allowed"><Linkedin /></span>
              )}
              {data.facebook ? (
                <a href={data.facebook} className="text-white hover:text-green-400 text-2xl" target="_blank" rel="noopener noreferrer"><Facebook /></a>
              ) : (
                <span className="text-gray-700 opacity-50 text-2xl cursor-not-allowed"><Facebook /></span>
              )}
              {data.upwork ? (
                <a href={data.upwork} className="text-white hover:text-green-400 text-2xl" target="_blank" rel="noopener noreferrer"><span style={{fontWeight: 'bold', fontSize: '1.5rem'}}>Up</span></a>
              ) : (
                <span className="text-gray-700 opacity-50 text-2xl cursor-not-allowed"><span style={{fontWeight: 'bold', fontSize: '1.5rem'}}>Up</span></span>
              )}
            </div>
            {/* Contact Form */}
            <div className="mb-8">
              <div className="text-lg font-bold mb-4 text-white">Get In Touch</div>
              <form className="bg-[#181818] rounded-xl p-6 flex flex-col gap-4">
                <div className="flex items-center bg-[#111] rounded-lg px-4 py-3 text-white"><User className="w-5 h-5 mr-3 text-gray-400" /><input type="text" placeholder="Name" className="bg-transparent outline-none flex-1 text-white" /></div>
                <div className="flex items-center bg-[#111] rounded-lg px-4 py-3 text-white"><Mail className="w-5 h-5 mr-3 text-gray-400" /><input type="email" placeholder="Email" className="bg-transparent outline-none flex-1 text-white" /></div>
                <div className="flex items-start bg-[#111] rounded-lg px-4 py-3 text-white"><MessageSquare className="w-5 h-5 mr-3 text-gray-400 mt-1" /><textarea placeholder="Message" className="bg-transparent outline-none flex-1 text-white min-h-[80px] resize-none" /></div>
                <button type="button" className="mt-2 px-6 py-2 bg-green-400 text-black font-bold rounded-lg hover:bg-green-500 transition-all w-fit">SEND MESSAGE</button>
              </form>
            </div>
            {/* Footer */}
            <footer className="w-full flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 mt-8 border-t border-gray-800 pt-4">
              <span>© 2023 All Rights Reserved.</span>
              <span>Made with <span className="text-red-500">♥</span> by Osama</span>
              <span><Mail className="inline w-4 h-4 mr-1" />{data.email || ''}</span>
            </footer>
          </section>
        )}
      </main>
      {/* Animations */}
      <style jsx>{`
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s, transform 0.8s;
        }
        .fade-in-visible {
          opacity: 1 !important;
          transform: none !important;
        }
        .blinking-cursor {
          display: inline-block;
          width: 1ch;
          animation: blink 1s steps(1) infinite;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
} 