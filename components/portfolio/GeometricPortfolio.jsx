import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Code, Palette, Zap, Menu, X, Download, Send } from 'lucide-react';

export default function GeometricPortfolio({ data }) {
  const [activeSection, setActiveSection] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef(null);
  // Use window scroll for animation
  const scrollY = useMotionValue(0);
  useEffect(() => {
    const handleScroll = () => {
      scrollY.set(window.scrollY / (document.body.scrollHeight - window.innerHeight));
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);
  const y1 = useTransform(scrollY, [0, 1], [0, -100]);
  const y2 = useTransform(scrollY, [0, 1], [0, -200]);
  const rotate = useTransform(scrollY, [0, 1], [0, 360]);

  // Extract data
  const {
    name = 'Your Name',
    headline = 'CREATIVE DEVELOPER',
    summary = '',
    about = '',
    skills = [],
    projects = [],
    email = '',
    phone = '',
    linkedin = '',
    github = '',
    profileImage = '',
  } = data || {};

  const sections = [
    { label: 'Intro', id: 'intro' },
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'work' },
    { label: 'Contact', id: 'contact' },
  ];

  // AI-like skill categorization
  const skillCategoryMap = [
    { title: 'Frontend Development', keywords: [/react/i, /vue/i, /angular/i, /html/i, /css/i, /javascript/i, /typescript/i, /sass/i, /tailwind/i, /next/i, /redux/i, /bootstrap/i] },
    { title: 'Backend Development', keywords: [/node/i, /express/i, /django/i, /flask/i, /spring/i, /java/i, /python/i, /php/i, /ruby/i, /rest/i, /graphql/i, /mongo/i, /mysql/i, /postgre/i, /api/i, /c#|dotnet/i, /go/i, /fastapi/i] },
    { title: 'DevOps & Cloud', keywords: [/docker/i, /kubernetes/i, /aws/i, /azure/i, /gcp/i, /ci\/?cd/i, /jenkins/i, /terraform/i, /linux/i, /nginx/i, /heroku/i, /cloud/i] },
    { title: 'Testing & QA', keywords: [/jest/i, /mocha/i, /chai/i, /cypress/i, /testing/i, /qa/i, /unit test/i, /integration test/i, /selenium/i] },
    { title: 'Design & UX', keywords: [/figma/i, /adobe/i, /photoshop/i, /illustrator/i, /ui/i, /ux/i, /design/i, /responsive/i, /user/i, /xd/i, /sketch/i] },
    { title: 'Data & Analytics', keywords: [/sql/i, /excel/i, /tableau/i, /powerbi/i, /data/i, /analytics/i, /pandas/i, /numpy/i, /matplotlib/i, /statistics/i, /machine learning/i, /ml/i, /ai/i, /deep learning/i, /tensorflow/i, /keras/i, /scikit/i] },
    { title: 'Mobile Development', keywords: [/android/i, /ios/i, /react native/i, /flutter/i, /swift/i, /kotlin/i, /mobile/i] },
    { title: 'Project Management', keywords: [/agile/i, /scrum/i, /kanban/i, /jira/i, /trello/i, /project/i, /management/i, /leadership/i, /planning/i] },
    { title: 'Version Control', keywords: [/git/i, /github/i, /gitlab/i, /bitbucket/i, /svn/i] },
    { title: 'Security', keywords: [/security/i, /auth/i, /oauth/i, /jwt/i, /encryption/i, /pentest/i, /vulnerability/i] },
    { title: 'Other', keywords: [] },
  ];
  // Categorize skills
  const categorizedSkills = {};
  const usedSkills = new Set();
  (skills || []).forEach(skill => {
    let found = false;
    for (const cat of skillCategoryMap) {
      if (cat.keywords.some(re => re.test(skill))) {
        if (!categorizedSkills[cat.title]) categorizedSkills[cat.title] = [];
        categorizedSkills[cat.title].push(skill);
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
  const skillCategories = Object.entries(categorizedSkills)
    .filter(([_, arr]) => arr.length > 0)
    .map(([title, items]) => ({ title, items }));

  // Add custom styles (scoped)
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .geometric-portfolio-root html {
        scroll-behavior: smooth;
      }
      .geometric-portfolio-root ::-webkit-scrollbar { width: 6px; }
      .geometric-portfolio-root ::-webkit-scrollbar-track { background: #f1f1f1; }
      .geometric-portfolio-root ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 3px; }
      .geometric-portfolio-root ::-webkit-scrollbar-thumb:hover { background: #a1a1a1; }
      .geometric-portfolio-root * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  return (
    <div className="geometric-portfolio-root min-h-full bg-neutral-50 text-neutral-900 overflow-hidden font-sans w-full relative" ref={containerRef}>
      {/* Floating Navigation */}
      <motion.nav
        className="absolute top-4 right-4 z-50"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-14 h-14 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white shadow-lg border-0 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {isMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-5 w-5" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-5 w-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="absolute top-16 right-0 bg-white rounded-2xl shadow-xl border border-neutral-200 p-6 min-w-48"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  className="block w-full text-left py-3 px-4 rounded-lg hover:bg-neutral-100 transition-colors border-0 bg-transparent"
                  onClick={() => {
                    setActiveSection(index);
                    setIsMenuOpen(false);
                    const el = document.getElementById(section.id);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {section.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Geometric Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div className="absolute bottom-40 right-8 w-16 h-16 bg-rose-400 rounded-full opacity-20" style={{ y: y2 }} />
        <motion.div className="absolute top-20 left-8 w-20 h-20 border-2 border-amber-400" style={{ y: y1, rotate }} />
      </div>

      {/* Hero Section */}
      <section id="intro" className="min-h-[400px] flex items-center px-4 md:px-8 lg:px-12">
        <div className="w-full">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div className="w-12 h-1 bg-amber-400" initial={{ width: 0 }} animate={{ width: 48 }} transition={{ duration: 0.8, delay: 0.5 }} />
                  <span className="text-sm uppercase tracking-wider text-neutral-600">Portfolio 2024</span>
                </div>
              </motion.div>
              <motion.h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-none mb-6" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
                <span className="block">{name.split(' ')[0]}</span>
                <motion.span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.6 }}>
                  {name.split(' ').slice(1).join(' ') || 'Portfolio'}
                </motion.span>
              </motion.h1>
              <motion.div className="space-y-4 max-w-lg" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}>
                <p className="text-base text-neutral-600 leading-relaxed">{headline || summary || about}</p>
                <div className="flex gap-4">
                  <a href="#work" className="bg-neutral-900 hover:bg-neutral-800 text-white px-8 py-3 rounded-full group border-0 flex items-center">
                    View Work
                    <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                  <a href={data.resumeUrl || '#'} className="border border-neutral-300 px-8 py-3 rounded-full bg-transparent hover:bg-neutral-100 text-neutral-900 flex items-center">
                    <Download className="mr-2 h-4 w-4" />
                    Resume
                  </a>
                </div>
              </motion.div>
            </div>
            {/* Right Column */}
            <div className="lg:col-span-5">
              <motion.div className="relative" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 1 }}>
                <div className="aspect-square bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-3xl relative overflow-hidden">
                  <motion.div className="absolute inset-0" animate={{ background: [
                    'linear-gradient(45deg, rgba(251,191,36,0.2), rgba(251,113,133,0.2))',
                    'linear-gradient(225deg, rgba(251,191,36,0.2), rgba(251,113,133,0.2))',
                    'linear-gradient(45deg, rgba(251,191,36,0.2), rgba(251,113,133,0.2))',
                  ] }} transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }} />
                  <div className="absolute bottom-8 left-8 text-neutral-500">
                    <span className="text-sm">{profileImage ? <img src={profileImage} alt={name} className="rounded-full w-16 h-16 object-cover" /> : 'Your photo here'}</span>
                  </div>
                </div>
                {/* Floating elements */}
                <motion.div className="absolute top-2 right-2 w-12 h-12 bg-amber-400 rounded-2xl" animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }} />
                <motion.div className="absolute bottom-2 left-2 w-10 h-10 bg-rose-400 rounded-full" animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1 }} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {skillCategories.length > 0 && (
        <section id="about" className="py-8 px-4 md:px-8 lg:px-12">
          <div className="w-full">
            <motion.div className="grid md:grid-cols-3 gap-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} viewport={{ once: true }}>
              {skillCategories.map((cat, index) => (
                <motion.div key={cat.title} className="group" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.2 }} viewport={{ once: true }}>
                  <div className="p-8 border-0 bg-white shadow-sm hover:shadow-lg transition-all duration-500 group-hover:-translate-y-2 rounded-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-rose-400 rounded-2xl flex items-center justify-center mb-6">
                      {/* Optionally, use icons based on category */}
                      <span className="text-white text-2xl font-bold">{cat.title[0]}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{cat.title}</h3>
                    <p className="text-neutral-600">{cat.items.join(', ')}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {(projects.length > 0 || (data.experience && data.experience.length > 0)) && (
        <section id="work" className="py-8 px-4 md:px-8 lg:px-12 bg-neutral-100">
          <div className="w-full">
            <motion.div className="mb-16" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}>
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                Selected
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">Projects</span>
              </h2>
            </motion.div>
            <div className="space-y-16">
              {projects.map((project, index) => (
                <motion.div key={project.title || index} className="group cursor-pointer" initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: index * 0.1 }} viewport={{ once: true }} whileHover={{ y: -10 }}>
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8">
                      <div className="aspect-video bg-gradient-to-br from-neutral-200 to-neutral-300 rounded-2xl relative overflow-hidden group-hover:shadow-2xl transition-all duration-500">
                        <motion.div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-rose-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-4 right-4 text-neutral-500 text-sm">Project Preview</div>
                      </div>
                    </div>
                    <div className="lg:col-span-4 space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-neutral-500">{project.year || ''}</span>
                        <motion.div className="w-8 h-1 bg-amber-400" initial={{ width: 0 }} whileInView={{ width: 32 }} transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }} />
                      </div>
                      <h3 className="text-3xl font-bold group-hover:text-amber-600 transition-colors">{project.title}</h3>
                      <p className="text-neutral-600 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {(project.tech || project.technologies || []).map((tech) => (
                          <span key={tech} className="px-3 py-1 bg-white rounded-full text-sm text-neutral-700 border border-neutral-200">{tech}</span>
                        ))}
                      </div>
                      {project.url && (
                        <motion.a href={project.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-neutral-900 font-medium group-hover:gap-4 transition-all">
                          View Project
                          <ArrowUpRight className="h-4 w-4" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* Experience Section under Projects */}
              {data.experience && data.experience.length > 0 && (
                <div className="pt-12">
                  <h2 className="text-4xl font-bold mb-8">Experience</h2>
                  <div className="space-y-10">
                    {data.experience.map((exp, i) => {
                      const achievements = Array.isArray(exp.achievements) ? exp.achievements.filter(a => a && a.trim()) : [];
                      const descPoints = exp.description
                        ? exp.description.split(/\n|\r|\u2022|\-|(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean)
                        : [];
                      const details = [...achievements, ...descPoints.filter(pt => !achievements.includes(pt))];
                      return (
                        <div key={exp.title + exp.company + i} className="bg-white rounded-2xl shadow p-8">
                          <h3 className="text-2xl font-semibold mb-2">{exp.title}</h3>
                          <div className="text-amber-500 mb-1 font-medium">{exp.company}</div>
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
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-8 px-4 md:px-8 lg:px-12">
        <div className="w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}>
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                Let's Create
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">Together</span>
              </h2>
              <p className="text-xl text-neutral-600 mb-8 leading-relaxed">Ready to bring your ideas to life? I'm always excited to work on new projects and collaborate with creative minds.</p>
              <div className="space-y-4">
                {email && (
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-amber-400 rounded-full" />
                    <span className="text-neutral-600">{email}</span>
                  </div>
                )}
                {phone && (
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-rose-400 rounded-full" />
                    <span className="text-neutral-600">{phone}</span>
                  </div>
                )}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }} viewport={{ once: true }}>
              <div className="p-8 bg-white shadow-lg border-0 rounded-2xl">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Name" className="w-full p-4 border border-neutral-200 rounded-xl focus:outline-none focus:border-amber-400 transition-colors" />
                    <input type="email" placeholder="Email" className="w-full p-4 border border-neutral-200 rounded-xl focus:outline-none focus:border-amber-400 transition-colors" />
                  </div>
                  <input type="text" placeholder="Subject" className="w-full p-4 border border-neutral-200 rounded-xl focus:outline-none focus:border-amber-400 transition-colors" />
                  <textarea placeholder="Message" rows={5} className="w-full p-4 border border-neutral-200 rounded-xl focus:outline-none focus:border-amber-400 transition-colors resize-none" />
                  <button type="submit" className="w-full bg-gradient-to-r from-amber-400 to-rose-400 hover:from-amber-500 hover:to-rose-500 text-white py-4 rounded-xl text-lg font-medium border-0 flex items-center justify-center">
                    Send Message
                    <Send className="ml-2 h-5 w-5" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-4 md:px-8 lg:px-12 bg-neutral-900 text-white">
        <div className="w-full">
          <motion.div className="flex flex-col md:flex-row justify-between items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}>
            <div className="mb-4 md:mb-0">
              <p className="text-neutral-400">© 2024 {name}. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              {[github && 'GitHub', linkedin && 'LinkedIn', 'Twitter', 'Dribbble'].filter(Boolean).map((social, index) => (
                <motion.a key={social} href="#" className="text-neutral-400 hover:text-white transition-colors" whileHover={{ y: -2 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
                  {social}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
} 