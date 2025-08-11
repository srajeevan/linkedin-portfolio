import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Github, Linkedin, Mail, ExternalLink, User, Briefcase, MessageCircle, Download, MapPin, Calendar, Award, Sun, Moon,
} from 'lucide-react';

export default function EditorialPortfolio({ data }) {
  const [activeSection, setActiveSection] = useState('about');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();

  // Smooth parallax effects
  const sidebarY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Extract data
  const {
    name = 'Your Name',
    headline = '',
    summary = '',
    about = '',
    skills = [],
    projects = [],
    experience = [],
    email = '',
    phone = '',
    linkedin: linkedinUrl = '',
    github: githubUrl = '',
    location = '',
    profileImage = '',
  } = data || {};

  const sections = [
    { id: 'about', label: 'About', icon: User },
    { id: 'work', label: 'Work', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: MessageCircle },
  ];

  // Theme classes
  const themeClasses = {
    background: isDarkMode ? 'bg-slate-900' : 'bg-stone-50',
    text: isDarkMode ? 'text-slate-100' : 'text-stone-900',
    textSecondary: isDarkMode ? 'text-slate-400' : 'text-stone-600',
    textMuted: isDarkMode ? 'text-slate-500' : 'text-stone-500',
    sidebar: isDarkMode ? 'bg-slate-800 shadow-2xl' : 'bg-white shadow-xl',
    card: isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-stone-100',
    cardHover: isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-stone-50',
    border: isDarkMode ? 'border-slate-700' : 'border-stone-100',
    input: isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-100' : 'bg-white border-stone-200 text-stone-900',
    inputFocus: 'focus:border-emerald-400',
    button: isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-stone-100 hover:bg-stone-200',
    activeNav: isDarkMode ? 'bg-slate-700 text-slate-100' : 'bg-stone-100 text-stone-900',
    inactiveNav: isDarkMode
      ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-100'
      : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900',
  };

  // Detect if in preview (customize) mode
  const isPreview = typeof window !== 'undefined' && window.self !== window.top;

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      if (!isPreview) {
        localStorage.setItem('darkMode', (!prev).toString());
      }
      return !prev;
    });
  };

  // Load dark mode preference
  useEffect(() => {
    if (isPreview) {
      setIsDarkMode(false); // Always start in light mode in preview
    } else {
      const savedMode = localStorage.getItem('darkMode');
      if (savedMode) {
        setIsDarkMode(savedMode === 'true');
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDarkMode(prefersDark);
      }
    }
  }, [isPreview]);

  // Add custom styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      html { scroll-behavior: smooth; }
      body { font-family: 'Inter', sans-serif; transition: background-color 0.3s ease, color 0.3s ease; }
      .font-display { font-family: 'Playfair Display', serif; }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: ${isDarkMode ? '#1e293b' : '#f8f9fa'}; }
      ::-webkit-scrollbar-thumb { background: ${isDarkMode ? '#64748b' : '#6b7280'}; border-radius: 2px; }
      ::-webkit-scrollbar-thumb:hover { background: ${isDarkMode ? '#475569' : '#4b5563'}; }
      * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      @keyframes gradient-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
      .animate-gradient { background-size: 200% 200%; animation: gradient-shift 8s ease infinite; }
      .theme-transition { transition: all 0.3s ease; }
    `;
    document.head.appendChild(style);
    setIsLoaded(true);
    return () => { if (document.head.contains(style)) document.head.removeChild(style); };
  }, [isDarkMode]);

  if (!isLoaded) {
    return (
      <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center theme-transition`}>
        <motion.div
          className={`w-8 h-8 border-2 ${isDarkMode ? 'border-slate-400 border-t-transparent' : 'border-stone-400 border-t-transparent'} rounded-full`}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        />
      </div>
    );
  }

  // Social links
  const socials = [
    githubUrl && { icon: Github, href: githubUrl, label: 'GitHub' },
    linkedinUrl && { icon: Linkedin, href: linkedinUrl, label: 'LinkedIn' },
    email && { icon: Mail, href: `mailto:${email}`, label: 'Email' },
  ].filter(Boolean);

  // AI-like skill categorization
  const skillCategoryMap = [
    { category: 'Frontend Development', keywords: [/react/i, /vue/i, /angular/i, /html/i, /css/i, /javascript/i, /typescript/i, /sass/i, /tailwind/i, /next/i, /redux/i, /bootstrap/i] },
    { category: 'Backend Development', keywords: [/node/i, /express/i, /django/i, /flask/i, /spring/i, /java/i, /python/i, /php/i, /ruby/i, /rest/i, /graphql/i, /mongo/i, /mysql/i, /postgre/i, /api/i, /c#|dotnet/i, /go/i, /fastapi/i] },
    { category: 'DevOps & Cloud', keywords: [/docker/i, /kubernetes/i, /aws/i, /azure/i, /gcp/i, /ci\/?cd/i, /jenkins/i, /terraform/i, /linux/i, /nginx/i, /heroku/i, /cloud/i] },
    { category: 'Testing & QA', keywords: [/jest/i, /mocha/i, /chai/i, /cypress/i, /testing/i, /qa/i, /unit test/i, /integration test/i, /selenium/i] },
    { category: 'Design & UX', keywords: [/figma/i, /adobe/i, /photoshop/i, /illustrator/i, /ui/i, /ux/i, /design/i, /responsive/i, /user/i, /xd/i, /sketch/i] },
    { category: 'Data & Analytics', keywords: [/sql/i, /excel/i, /tableau/i, /powerbi/i, /data/i, /analytics/i, /pandas/i, /numpy/i, /matplotlib/i, /statistics/i, /machine learning/i, /ml/i, /ai/i, /deep learning/i, /tensorflow/i, /keras/i, /scikit/i] },
    { category: 'Mobile Development', keywords: [/android/i, /ios/i, /react native/i, /flutter/i, /swift/i, /kotlin/i, /mobile/i] },
    { category: 'Project Management', keywords: [/agile/i, /scrum/i, /kanban/i, /jira/i, /trello/i, /project/i, /management/i, /leadership/i, /planning/i] },
    { category: 'Version Control', keywords: [/git/i, /github/i, /gitlab/i, /bitbucket/i, /svn/i] },
    { category: 'Security', keywords: [/security/i, /auth/i, /oauth/i, /jwt/i, /encryption/i, /pentest/i, /vulnerability/i] },
    { category: 'Other', keywords: [] },
  ];
  // Categorize skills
  const categorizedSkills = {};
  const usedSkills = new Set();
  (skills || []).forEach(skill => {
    let found = false;
    for (const cat of skillCategoryMap) {
      if (cat.keywords.some(re => re.test(skill))) {
        if (!categorizedSkills[cat.category]) categorizedSkills[cat.category] = [];
        categorizedSkills[cat.category].push(skill);
        usedSkills.add(skill);
        found = true;
        break;
      }
    }
    if (!found) {
      if (!categorizedSkills['Other']) categorizedSkills['Other'] = [];
      categorizedSkills['Other'].push(skill);
      usedSkills.add(skill);
    }
  });
  // Remove empty categories
  const skillGroups = Object.entries(categorizedSkills)
    .filter(([_, arr]) => arr.length > 0)
    .map(([category, skills]) => ({ category, skills }));

  return (
    <div className={`min-h-screen ${themeClasses.background} ${themeClasses.text} overflow-x-hidden theme-transition`} ref={containerRef}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <motion.aside
          className={`w-80 ${themeClasses.sidebar} flex flex-col theme-transition`}
          style={{ y: sidebarY, position: 'relative', left: 'unset', top: 'unset', height: 'auto', zIndex: 'unset' }}
          initial={{ x: 0 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Theme Toggle */}
          <div className="absolute top-4 right-4">
            <motion.button
              onClick={toggleDarkMode}
              className={`w-10 h-10 ${themeClasses.button} rounded-xl flex items-center justify-center theme-transition`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <AnimatePresence mode="wait">
                {isDarkMode ? (
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Sun className="w-4 h-4 text-amber-400" />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Moon className={`w-4 h-4 ${themeClasses.textSecondary}`} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
          {/* Profile Section */}
          <div className={`p-8 border-b ${themeClasses.border} theme-transition`}>
            <motion.div className="relative mb-6" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
              <div className={`w-24 h-24 ${isDarkMode ? 'bg-gradient-to-br from-slate-700 to-slate-600' : 'bg-gradient-to-br from-stone-200 to-stone-300'} rounded-2xl relative overflow-hidden mx-auto theme-transition`}>
                {profileImage ? (
                  <img src={profileImage} alt={name} className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-emerald-500">{name.split(' ').map(n => n[0]).join('')}</div>
                )}
              </div>
            </motion.div>
            <motion.div className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
              <h1 className={`font-display text-2xl font-semibold mb-2 ${themeClasses.text}`}>{name}</h1>
              <p className={`${themeClasses.textSecondary} text-sm mb-4`}>{headline}</p>
              {location && (
                <div className={`flex items-center justify-center gap-2 text-xs ${themeClasses.textMuted} mb-4`}>
                  <MapPin className="w-3 h-3" />
                  <span>{location}</span>
                </div>
              )}
              <motion.div className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-amber-400 mx-auto" initial={{ width: 0 }} animate={{ width: 64 }} transition={{ delay: 0.8, duration: 0.8 }} />
            </motion.div>
          </div>
          {/* Navigation */}
          <nav className="flex-1 p-6">
            <motion.div className="space-y-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-left theme-transition ${activeSection === section.id ? themeClasses.activeNav : themeClasses.inactiveNav}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <section.icon className="w-4 h-4" />
                  <span className="font-medium">{section.label}</span>
                  {activeSection === section.id && (
                    <motion.div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full" layoutId="activeIndicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                </motion.button>
              ))}
            </motion.div>
          </nav>
          {/* Social Links */}
          <motion.div className={`p-6 border-t ${themeClasses.border} theme-transition`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}>
            <div className="flex justify-center gap-4">
              {socials.map((social, index) => (
                <motion.a key={social.label} href={social.href} className={`w-10 h-10 ${themeClasses.button} rounded-xl flex items-center justify-center transition-colors theme-transition`} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + index * 0.1, duration: 0.4 }}>
                  <social.icon className={`w-4 h-4 ${themeClasses.textSecondary}`} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.aside>
        {/* Main Content */}
        <main className="flex-1">
          <motion.div className="min-h-screen" style={{ y: contentY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <AnimatePresence mode="wait">
              {/* About Section */}
              {activeSection === 'about' && (
                <motion.section key="about" className="p-12 lg:p-16" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.6 }}>
                  <div className="max-w-4xl">
                    <motion.div className="mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                      <h2 className={`font-display text-5xl lg:text-6xl font-semibold mb-6 leading-tight ${themeClasses.text}`}>About Me</h2>
                      <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-amber-400 mb-8" />
                    </motion.div>
                    <motion.div className="prose prose-lg max-w-none mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
                      <p className={`text-xl leading-relaxed ${themeClasses.textSecondary} mb-6`}>{about || summary}</p>
                    </motion.div>
                    {/* Skills Grid */}
                    {skillGroups.length > 0 && (
                      <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
                        {skillGroups.map((skillGroup, index) => (
                          <motion.div key={skillGroup.category} className={`${themeClasses.card} p-6 rounded-2xl shadow-sm border theme-transition`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }} whileHover={{ y: -4 }}>
                            <h3 className={`font-semibold ${themeClasses.text} mb-3`}>{skillGroup.category}</h3>
                            <div className="space-y-2">
                              {skillGroup.skills.map((skill) => (
                                <div key={skill} className={`text-sm ${themeClasses.textSecondary}`}>{skill}</div>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.section>
              )}
              {/* Work Section */}
              {activeSection === 'work' && (
                <motion.section key="work" className="p-12 lg:p-16" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.6 }}>
                  <div className="max-w-5xl">
                    <motion.div className="mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                      <h2 className={`font-display text-5xl lg:text-6xl font-semibold mb-6 leading-tight ${themeClasses.text}`}>Selected Projects</h2>
                      <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-amber-400 mb-8" />
                    </motion.div>
                    <div className="space-y-12">
                      {projects.map((project, index) => (
                        <motion.div key={project.title || index} className="group" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}>
                          <div className={`overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 ${themeClasses.card} theme-transition p-8 rounded-2xl`}>
                            <div className="flex flex-col md:flex-row gap-8">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-4">
                                  <span className={`text-sm ${themeClasses.textMuted}`}>{project.year || ''}</span>
                                  <div className={`w-1 h-1 ${isDarkMode ? 'bg-slate-600' : 'bg-stone-300'} rounded-full`} />
                                  <span className={`text-sm ${themeClasses.textMuted}`}>{project.category || ''}</span>
                                </div>
                                <h3 className={`font-display text-3xl font-semibold mb-4 group-hover:text-emerald-600 transition-colors ${themeClasses.text}`}>{project.title}</h3>
                                <p className={`${themeClasses.textSecondary} leading-relaxed mb-6`}>{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                  {(project.tags || project.technologies || []).map((tag) => (
                                    <span key={tag} className={`px-3 py-1 ${isDarkMode ? 'bg-slate-700 text-slate-300' : 'bg-stone-100 text-stone-700'} text-sm rounded-full theme-transition`}>{tag}</span>
                                  ))}
                                </div>
                                {project.url && (
                                  <motion.a href={project.url} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 ${themeClasses.text} font-medium group-hover:gap-4 transition-all`} whileHover={{ x: 4 }}>
                                    View Project
                                    <ExternalLink className="w-4 h-4" />
                                  </motion.a>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                      {/* Experience Section under Projects */}
                      {experience && experience.length > 0 && (
                        <div className="pt-12">
                          <h2 className="text-4xl font-bold mb-8">Experience</h2>
                          <div className="space-y-10">
                            {experience.map((exp, i) => {
                              const achievements = Array.isArray(exp.achievements) ? exp.achievements.filter(a => a && a.trim()) : [];
                              const descPoints = exp.description
                                ? exp.description.split(/\n|\r|\u2022|\-|(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean)
                                : [];
                              const details = [...achievements, ...descPoints.filter(pt => !achievements.includes(pt))];
                              return (
                                <div key={exp.title + exp.company + i} className={`bg-white rounded-2xl shadow p-8 ${isDarkMode ? 'bg-slate-800' : ''}`}>
                                  <h3 className="text-2xl font-semibold mb-2">{exp.title}</h3>
                                  <div className="text-emerald-500 mb-1 font-medium">{exp.company}</div>
                                  <div className="text-neutral-500 text-sm mb-2">{exp.duration || `${exp.startDate || ''}${exp.endDate ? ' - ' + exp.endDate : ''}`}</div>
                                  <ul className="list-disc ml-6 text-neutral-700">
                                    {details.map((point, j) => (
                                      <li key={j} className="mb-1">{point}</li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.section>
              )}
              {/* Contact Section */}
              {activeSection === 'contact' && (
                <motion.section key="contact" className="p-12 lg:p-16" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.6 }}>
                  <div className="max-w-4xl">
                    <motion.div className="mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                      <h2 className={`font-display text-5xl lg:text-6xl font-semibold mb-6 leading-tight ${themeClasses.text}`}>Contact</h2>
                      <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-amber-400 mb-8" />
                    </motion.div>
                    <div className="grid lg:grid-cols-2 gap-12">
                      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6 }}>
                        <h3 className={`font-display text-2xl font-semibold mb-6 ${themeClasses.text}`}>Get in Touch</h3>
                        <div className="space-y-6 mb-8">
                          {email && (
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 ${themeClasses.button} rounded-xl flex items-center justify-center theme-transition`}><Mail className={`w-5 h-5 ${themeClasses.textSecondary}`} /></div>
                              <div><div className={`text-sm ${themeClasses.textMuted}`}>Email</div><div className={`font-medium ${themeClasses.text}`}>{email}</div></div>
                            </div>
                          )}
                          {location && (
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 ${themeClasses.button} rounded-xl flex items-center justify-center theme-transition`}><MapPin className={`w-5 h-5 ${themeClasses.textSecondary}`} /></div>
                              <div><div className={`text-sm ${themeClasses.textMuted}`}>Location</div><div className={`font-medium ${themeClasses.text}`}>{location}</div></div>
                            </div>
                          )}
                        </div>
                        <motion.div className={`${isDarkMode ? 'bg-gradient-to-r from-emerald-900/20 to-amber-900/20' : 'bg-gradient-to-r from-emerald-50 to-amber-50'} p-6 rounded-2xl theme-transition`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}>
                          <div className="flex items-center gap-3 mb-3"><Award className="w-5 h-5 text-emerald-600" /><span className={`font-medium ${themeClasses.text}`}>Available for Freelance</span></div>
                          <p className={`text-sm ${themeClasses.textSecondary}`}>Currently accepting new projects. Let's discuss your next big idea!</p>
                        </motion.div>
                      </motion.div>
                      <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
                        <div className={`${themeClasses.card} shadow-sm border-0 p-8 theme-transition rounded-2xl`}>
                          <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div><label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Name</label><input type="text" className={`w-full p-3 border rounded-xl focus:outline-none ${themeClasses.input} ${themeClasses.inputFocus} transition-colors theme-transition`} placeholder="Your name" /></div>
                              <div><label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Email</label><input type="email" className={`w-full p-3 border rounded-xl focus:outline-none ${themeClasses.input} ${themeClasses.inputFocus} transition-colors theme-transition`} placeholder="your@email.com" /></div>
                            </div>
                            <div><label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Subject</label><input type="text" className={`w-full p-3 border rounded-xl focus:outline-none ${themeClasses.input} ${themeClasses.inputFocus} transition-colors theme-transition`} placeholder="Project inquiry" /></div>
                            <div><label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Message</label><textarea rows={5} className={`w-full p-3 border rounded-xl focus:outline-none ${themeClasses.input} ${themeClasses.inputFocus} transition-colors resize-none theme-transition`} placeholder="Tell me about your project..." /></div>
                            <button className="w-full bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white py-3 rounded-xl font-medium border-0 flex items-center justify-center"><ArrowRight className="ml-2 w-4 h-4" />Send Message</button>
                          </form>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </div>
  );
} 