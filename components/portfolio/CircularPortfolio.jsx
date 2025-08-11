"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion"
import {
  Sun,
  Moon,
  Github,
  Linkedin,
  Mail,
  Code,
  Palette,
  Zap,
  User,
  Briefcase,
  MessageCircle,
  Star,
  Coffee,
  MapPin,
  Calendar,
  Send,
  ExternalLink,
  GraduationCap,
} from "lucide-react"

export default function CircularPortfolio({ portfolioData }) {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  // Mouse tracking for orbital effects
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-300, 300], [10, -10])
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10])

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      mouseX.set(x)
      mouseY.set(y)
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
  }

  // Theme configuration
  const theme = {
    bg: isDarkMode ? "bg-slate-900" : "bg-gray-50",
    cardBg: isDarkMode ? "bg-slate-800" : "bg-white",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-slate-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-slate-400" : "text-gray-500",
    border: isDarkMode ? "border-slate-700" : "border-gray-200",
    accent: "from-violet-500 to-purple-600",
    accentSecondary: "from-emerald-500 to-teal-600",
    shadow: isDarkMode ? "shadow-2xl shadow-black/20" : "shadow-2xl shadow-gray-900/10",
    glow: isDarkMode ? "shadow-violet-500/20" : "shadow-violet-500/10",
  }

  // Extract dynamic data from portfolioData
  const name = portfolioData?.name || "Your Name"
  const title = portfolioData?.headline || portfolioData?.title || "Full-Stack Developer"
  const location = portfolioData?.location || "Your Location"
  const summary = portfolioData?.summary || "Passionate developer creating innovative solutions."
  const skills = portfolioData?.skills || []
  const projects = portfolioData?.projects || []
  const experience = portfolioData?.experience || []
  const email = portfolioData?.email || "your.email@example.com"
  const linkedin = portfolioData?.linkedin || "#"
  const github = portfolioData?.github || "#"
  const about = summary

  // Navigation items
  // Adjust navigationItems angles for even spacing and no overlap
  const navigationItems = [
    { id: "about", label: "About", icon: User, angle: 90 },
    { id: "skills", label: "Skills", icon: Code, angle: 162 },
    { id: "projects", label: "Projects", icon: Briefcase, angle: 234 },
    { id: "education", label: "Education", icon: GraduationCap, angle: 306 },
    { id: "contact", label: "Contact", icon: MessageCircle, angle: 18 }, // Start just after top for even spacing
  ];

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    localStorage.setItem("circular-theme", (!isDarkMode).toString())
  }

  // Load theme and initialize
  useEffect(() => {
    const savedTheme = localStorage.getItem("circular-theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    } else {
      setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches)
    }

    // Add custom styles
    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&display=swap');
      .font-orbitron {
        font-family: 'Orbitron', monospace;
      }
      ::-webkit-scrollbar {
        width: 6px;
      }
      ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#1e293b" : "#f1f5f9"};
      }
      ::-webkit-scrollbar-thumb {
        background: ${isDarkMode ? "#64748b" : "#94a3b8"};
        border-radius: 3px;
      }
      .theme-transition {
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      }
      @keyframes orbit {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes counter-orbit {
        from { transform: rotate(0deg); }
        to { transform: rotate(-360deg); }
      }
      .orbit {
        animation: orbit 20s linear infinite;
      }
      .counter-orbit {
        animation: counter-orbit 20s linear infinite;
      }
      @keyframes pulse-ring {
        0% {
          transform: scale(0.8);
          opacity: 1;
        }
        100% {
          transform: scale(2.4);
          opacity: 0;
        }
      }
      .pulse-ring {
        animation: pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
      }
      .glow {
        ${isDarkMode
          ? `filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.3));`
          : `filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.2));`
        }
      }
    `
    document.head.appendChild(style)
    setIsLoaded(true)

    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }
    }
  }, [isDarkMode])

  // AI-inspired skill categorization
  const categorizeSkills = (skillsArr) => {
    const categories = {
      'Frontend': [],
      'Backend': [],
      'DevOps': [],
      'Design': [],
      'Data': [],
      'Cloud': [],
      'AI/ML': [],
      'Mobile': [],
      'Testing': [],
      'Other': []
    };
    (skillsArr || []).forEach(skill => {
      const s = skill.toLowerCase();
      if (/react|next|vue|angular|svelte|html|css|javascript|typescript|tailwind|frontend|ui|ux/.test(s)) categories['Frontend'].push(skill);
      else if (/node|express|django|flask|spring|rails|php|laravel|go|java|python|ruby|c#|.net|backend|api|graphql|rest/.test(s)) categories['Backend'].push(skill);
      else if (/docker|kubernetes|aws|azure|gcp|ci|cd|devops|linux|nginx|terraform|ansible|cloudformation|serverless/.test(s)) categories['DevOps'].push(skill);
      else if (/figma|adobe|photoshop|illustrator|design|sketch|invision|xd|creative|wireframe|prototype/.test(s)) categories['Design'].push(skill);
      else if (/sql|nosql|mongodb|postgres|mysql|database|data|etl|warehouse|bigquery|snowflake|hadoop|spark|elasticsearch/.test(s)) categories['Data'].push(skill);
      else if (/aws|azure|gcp|cloud|lambda|s3|ec2|cloudfront|cloudrun|cloudfunctions/.test(s)) categories['Cloud'].push(skill);
      else if (/ai|ml|machine learning|deep learning|tensorflow|pytorch|scikit|nlp|cv|computer vision|llm|transformer|gpt|bert/.test(s)) categories['AI/ML'].push(skill);
      else if (/android|ios|react native|flutter|swift|kotlin|mobile|cordova|pwa/.test(s)) categories['Mobile'].push(skill);
      else if (/jest|mocha|chai|cypress|testing|test|qa|unit|integration|e2e/.test(s)) categories['Testing'].push(skill);
      else categories['Other'].push(skill);
    });
    // Remove empty categories
    return Object.entries(categories).filter(([_, arr]) => arr.length > 0);
  };

  const categorizedSkills = categorizeSkills(skills);

  if (!isLoaded) {
    return (
      <div className={`min-h-screen ${theme.bg} flex items-center justify-center theme-transition`}>
        <motion.div
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <div className={`w-16 h-16 border-4 ${theme.border} rounded-full`} />
          <div
            className={`absolute top-0 left-0 w-16 h-16 border-4 border-violet-500 rounded-full border-t-transparent`}
          />
        </motion.div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[600px] ${theme.bg} ${theme.text} theme-transition overflow-hidden`}
      onMouseMove={handleMouseMove}
    >
      {/* Background Orbital Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute top-1/2 left-1/2 w-96 h-96 border ${theme.border} rounded-full opacity-10`}
            style={{
              marginLeft: -192 - i * 100,
              marginTop: -192 - i * 100,
              width: 384 + i * 200,
              height: 384 + i * 200,
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 30 + i * 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Theme Toggle */}
      <motion.button
        onClick={toggleTheme}
        className={`absolute top-8 right-8 z-50 w-14 h-14 ${theme.cardBg} ${theme.border} border rounded-full flex items-center justify-center ${theme.shadow} glow theme-transition`}
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <AnimatePresence mode="wait">
          {isDarkMode ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Sun className="w-5 h-5 text-amber-500" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Moon className="w-5 h-5 text-slate-600" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Main Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {/* Home Section */}
          {activeSection === "home" && (
            <motion.section
              key="home"
              className="min-h-screen flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                {/* Central Profile */}
                <motion.div
                  className={`w-80 h-80 ${theme.cardBg} ${theme.border} border rounded-full flex flex-col items-center justify-center ${theme.shadow} glow relative`}
                  style={{ rotateX, rotateY }}
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Pulse Rings */}
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute inset-0 border-2 border-violet-500/30 rounded-full pulse-ring`}
                      style={{ animationDelay: `${i * 0.7}s` }}
                    />
                  ))}

                  <motion.div
                    className="w-24 h-24 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full mb-4 relative overflow-hidden"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    <div className="absolute inset-2 bg-gradient-to-br from-white/20 to-transparent rounded-full" />
                    <div className="absolute bottom-2 right-2 text-white/80 text-xs font-orbitron">{name.split(' ').map(n => n[0]).join('').toUpperCase()}</div>
                  </motion.div>

                  <h1 className={`text-3xl font-bold ${theme.text} mb-2 font-orbitron`}>{name}</h1>
                  <p className={`${theme.textSecondary} text-center mb-4`}>{title}</p>
                  <motion.div
                    className="flex items-center gap-2 mt-4"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span className={`text-xs ${theme.textMuted}`}>Available for projects</span>
                  </motion.div>
                </motion.div>

                {/* Orbital Navigation */}
                {activeSection === "home" && (
                  <>
                    <div className="absolute inset-0">
                      {navigationItems.map((item, index) => {
                        const radius = 200
                        const angle = (item.angle * Math.PI) / 180
                        const x = Math.cos(angle) * radius
                        const y = Math.sin(angle) * radius
                        return (
                          <motion.button
                            key={item.id}
                            className={`absolute w-16 h-16 ${theme.cardBg} ${theme.border} border rounded-full flex items-center justify-center ${theme.shadow} ${
                              activeSection === item.id ? "bg-gradient-to-br from-violet-500 to-purple-600 text-white" : ""
                            } theme-transition`}
                            style={{
                              left: `calc(50% + ${x}px - 32px)`,
                              top: `calc(50% + ${y}px - 32px)`,
                            }}
                            onClick={() => setActiveSection(item.id)}
                            whileHover={{ scale: 1.2, y: -5 }}
                            whileTap={{ scale: 0.9 }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                          >
                            <item.icon className="w-6 h-6" />
                          </motion.button>
                        )
                      })}
                    </div>
                    {/* Orbital Labels */}
                    <div className="absolute inset-0 pointer-events-none">
                      {navigationItems.map((item, index) => {
                        const radius = 260
                        const angle = (item.angle * Math.PI) / 180
                        const x = Math.cos(angle) * radius
                        const y = Math.sin(angle) * radius
                        return (
                          <motion.div
                            key={`label-${item.id}`}
                            className={`absolute text-sm ${theme.textMuted} font-medium`}
                            style={{
                              left: `calc(50% + ${x}px)`,
                              top: `calc(50% + ${y}px)`,
                              transform: "translate(-50%, -50%)",
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                          >
                            {item.label}
                          </motion.div>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
            </motion.section>
          )}
          {/* About Section */}
          {activeSection === "about" && (
            <motion.section
              key="about"
              className="min-h-screen flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-2xl mx-auto w-full">
                <div className="flex justify-center">
                  <button
                    onClick={() => setActiveSection('home')}
                    className={`mb-8 px-4 py-2 rounded-full border ${theme.border} ${theme.cardBg} ${theme.text} font-medium shadow hover:bg-violet-600/20 transition-colors`}
                  >
                    ← Back to Hub
                  </button>
                </div>
                <h2 className={`text-2xl font-bold mb-4 ${theme.text}`}>About Me</h2>
                {about && <p className={`${theme.textSecondary} text-base mb-2`}>{about}</p>}
              </div>
            </motion.section>
          )}
          {/* Skills Section */}
          {activeSection === "skills" && (
            <motion.section
              key="skills"
              className="min-h-screen flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <motion.h2
                  className={`text-5xl font-bold ${theme.text} text-center mb-16 font-orbitron`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Skills
                </motion.h2>
                {categorizedSkills.map(([cat, arr], idx) => (
                  <div key={cat} className="mb-8">
                    <h3 className={`text-xl font-bold ${theme.text} mb-2 font-orbitron`}>{cat}</h3>
                    <div className="flex flex-wrap gap-2">
                      {arr.map((skill, i) => (
                        <span key={i} className={`px-3 py-1 ${theme.cardBg} ${theme.border} border rounded-full text-sm ${theme.text}`}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex justify-center">
                  <motion.button
                    onClick={() => setActiveSection("home")}
                    className={`px-8 py-3 ${theme.cardBg} ${theme.border} border rounded-full ${theme.text} hover:bg-gradient-to-r hover:from-violet-500 hover:to-purple-600 hover:text-white transition-all ${theme.shadow}`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    Back to Hub
                  </motion.button>
                </div>
              </div>
            </motion.section>
          )}
          {/* Projects Section */}
          {activeSection === "projects" && (
            <motion.section
              key="projects"
              className="min-h-screen flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <motion.h2
                  className={`text-5xl font-bold ${theme.text} text-center mb-16 font-orbitron`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Projects
                </motion.h2>
                <div className="flex flex-wrap justify-center gap-8">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.title || index}
                      className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                      whileHover={{ scale: 1.05, y: -10 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs ${theme.textMuted}`}>{project.year}</span>
                        <div className={`w-1 h-1 ${theme.textMuted} rounded-full`} />
                        <span className={`text-xs ${theme.textMuted}`}>{project.category}</span>
                      </div>
                      <h3 className={`font-semibold ${theme.text} mb-2 text-sm`}>{project.title}</h3>
                      <p className={`text-xs ${theme.textSecondary} mb-3`}>{project.description}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {(project.tags || []).slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-1 text-xs ${isDarkMode ? "bg-slate-700 text-slate-300" : "bg-gray-100 text-gray-700"} rounded-lg`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <motion.button
                        className="flex items-center gap-1 text-violet-500 text-xs font-medium"
                        whileHover={{ x: 4 }}
                      >
                        View
                        <ExternalLink className="w-3 h-3" />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
                {/* Experience Section under Projects */}
                {experience.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Experience</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {experience.map((exp, idx) => (
                        <motion.div
                          key={exp.title + exp.company + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{exp.title}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{exp.company}</div>
                          {exp.duration && <div className={`text-xs ${theme.textMuted} mb-2`}>Duration: {exp.duration}</div>}
                          {/* Bullet points for achievements/description */}
                          {((exp.achievements && exp.achievements.length > 0) || exp.description) && (
                            <ul className="list-disc pl-4 mt-2 space-y-1">
                              {(exp.achievements && exp.achievements.length > 0
                                ? exp.achievements
                                : (exp.description ? exp.description.split(/\n|•|\*/).filter(Boolean) : [])
                              ).map((bullet, i) => (
                                <li key={i} className={`text-xs ${theme.textSecondary}`}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.education && portfolioData.education.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Education</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.education.map((edu, idx) => (
                        <motion.div
                          key={edu.institution + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{edu.institution}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{edu.degree}</div>
                          {edu.startDate && edu.endDate && (
                            <div className={`text-xs ${theme.textMuted} mb-2`}>{edu.startDate.slice(0, 4)} - {edu.endDate.slice(0, 4)}</div>
                          )}
                          {edu.description && <div className={`text-xs ${theme.textSecondary}`}>{edu.description}</div>}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.certifications && portfolioData.certifications.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Certifications</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.certifications.map((cert, idx) => (
                        <motion.div
                          key={cert.name + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{cert.name}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{cert.issuer}</div>
                          {cert.date && <div className={`text-xs ${theme.textMuted} mb-2`}>{cert.date}</div>}
                          {cert.url && <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-500 underline">View Certificate</a>}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.awards && portfolioData.awards.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Awards</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.awards.map((award, idx) => (
                        <motion.div
                          key={award.name + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{award.name}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{award.issuer}</div>
                          {award.date && <div className={`text-xs ${theme.textMuted} mb-2`}>{award.date}</div>}
                          {award.description && <div className={`text-xs ${theme.textSecondary}`}>{award.description}</div>}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.languages && portfolioData.languages.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Languages</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.languages.map((lang, idx) => (
                        <motion.div
                          key={lang.name + idx}
                          className={`w-48 ${theme.cardBg} ${theme.border} border rounded-2xl p-4 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{lang.name}</h3>
                          <div className={`text-xs ${theme.textSecondary}`}>{lang.proficiency}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.interests && portfolioData.interests.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Interests</h2>
                    <div className="flex flex-wrap justify-center gap-2">
                      {portfolioData.interests.map((interest, idx) => (
                        <span key={idx} className={`px-4 py-2 ${theme.cardBg} ${theme.border} border rounded-full text-sm ${theme.text}`}>{interest}</span>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.volunteering && portfolioData.volunteering.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Volunteering</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.volunteering.map((vol, idx) => (
                        <motion.div
                          key={vol.role + vol.organization + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{vol.role}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{vol.organization}</div>
                          {vol.startDate && vol.endDate && (
                            <div className={`text-xs ${theme.textMuted} mb-2`}>{vol.startDate.slice(0, 4)} - {vol.endDate.slice(0, 4)}</div>
                          )}
                          {vol.description && <div className={`text-xs ${theme.textSecondary}`}>{vol.description}</div>}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.publications && portfolioData.publications.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Publications</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.publications.map((pub, idx) => (
                        <motion.div
                          key={pub.title + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{pub.title}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{pub.publisher}</div>
                          {pub.date && <div className={`text-xs ${theme.textMuted} mb-2`}>{pub.date}</div>}
                          {pub.url && <a href={pub.url} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-500 underline">View Publication</a>}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioData.courses && portfolioData.courses.length > 0 && (
                  <div className="mt-16">
                    <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Courses</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                      {portfolioData.courses.map((course, idx) => (
                        <motion.div
                          key={course.name + idx}
                          className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                          whileHover={{ scale: 1.05, y: -10 }}
                        >
                          <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{course.name}</h3>
                          <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{course.provider}</div>
                          {course.date && <div className={`text-xs ${theme.textMuted} mb-2`}>{course.date}</div>}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex justify-center">
                  <motion.button
                    onClick={() => setActiveSection("home")}
                    className={`px-8 py-3 ${theme.cardBg} ${theme.border} border rounded-full ${theme.text} hover:bg-gradient-to-r hover:from-violet-500 hover:to-purple-600 hover:text-white transition-all ${theme.shadow}`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    Back to Hub
                  </motion.button>
                </div>
              </div>
            </motion.section>
          )}
          {/* Contact Section */}
          {activeSection === "contact" && (
            <motion.section
              key="contact"
              className="min-h-screen flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-4xl mx-auto">
                <motion.h2
                  className={`text-5xl font-bold ${theme.text} text-center mb-16 font-orbitron`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Let's Connect
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className={`${theme.cardBg} ${theme.border} border rounded-3xl p-8 ${theme.shadow}`}>
                      <h3 className={`text-2xl font-semibold ${theme.text} mb-6 font-orbitron`}>Get in Touch</h3>
                      <div className="space-y-6">
                        {[
                          { icon: Mail, label: "Email", value: email },
                          { icon: MapPin, label: "Location", value: location },
                          { icon: Calendar, label: "Availability", value: "Open for projects" },
                        ].map((contact, index) => (
                          <motion.div
                            key={contact.label}
                            className="flex items-center gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                          >
                            <div
                              className={`w-12 h-12 ${theme.cardBg} ${theme.border} border rounded-full flex items-center justify-center`}
                            >
                              <contact.icon className={`w-5 h-5 ${theme.textSecondary}`} />
                            </div>
                            <div>
                              <div className={`text-sm ${theme.textMuted}`}>{contact.label}</div>
                              <div className={`font-medium ${theme.text}`}>{contact.value}</div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <div className="flex gap-4 mt-8">
                        {[Github, Linkedin, Mail].map((Icon, index) => (
                          <motion.button
                            key={index}
                            className={`w-12 h-12 ${theme.cardBg} ${theme.border} border rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-violet-500 hover:to-purple-600 hover:text-white transition-all`}
                            whileHover={{ scale: 1.1, y: -3 }}
                            whileTap={{ scale: 0.9 }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.9 + index * 0.1, type: "spring" }}
                          >
                            <Icon className="w-5 h-5" />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div className={`${theme.cardBg} ${theme.border} border rounded-3xl p-8 ${theme.shadow}`}>
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="Your Name"
                            className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors`}
                          />
                          <input
                            type="email"
                            placeholder="your@email.com"
                            className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors`}
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Project Subject"
                          className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors`}
                        />
                        <textarea
                          rows={5}
                          placeholder="Tell me about your project..."
                          className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors resize-none`}
                        />
                        <motion.button
                          type="submit"
                          className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 font-orbitron"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Send Message
                          <Send className="w-5 h-5" />
                        </motion.button>
                      </form>
                    </div>
                  </motion.div>
                </div>
                <div className="flex justify-center">
                  <motion.button
                    onClick={() => setActiveSection("home")}
                    className={`block mx-auto mt-12 px-8 py-3 ${theme.cardBg} ${theme.border} border rounded-full ${theme.text} hover:bg-gradient-to-r hover:from-violet-500 hover:to-purple-600 hover:text-white transition-all ${theme.shadow}`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    Back to Hub
                  </motion.button>
                </div>
              </div>
            </motion.section>
          )}
          {/* Education Section */}
          {activeSection === "education" && (
            <motion.section
              key="education"
              className="min-h-screen flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-4xl mx-auto w-full">
                <div className="flex justify-center">
                  <button
                    onClick={() => setActiveSection('home')}
                    className={`mb-6 px-4 py-2 rounded-full border ${theme.border} ${theme.cardBg} ${theme.text} font-medium shadow hover:bg-violet-600/20 transition-colors`}
                  >
                    ← Back to Hub
                  </button>
                </div>
                <h2 className={`text-3xl font-bold ${theme.text} mb-8 font-orbitron`}>Education</h2>
                <div className="flex flex-wrap justify-center gap-8">
                  {portfolioData.education && portfolioData.education.length > 0 ? (
                    portfolioData.education.map((edu, idx) => (
                      <motion.div
                        key={edu.institution + idx}
                        className={`w-64 ${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.shadow}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                        whileHover={{ scale: 1.05, y: -10 }}
                      >
                        <h3 className={`font-semibold ${theme.text} mb-1 text-base`}>{edu.institution}</h3>
                        <div className={`text-xs italic ${theme.textSecondary} mb-1`}>{edu.degree}</div>
                        {edu.startDate && edu.endDate && (
                          <div className={`text-xs ${theme.textMuted} mb-2`}>{edu.startDate.slice(0, 4)} - {edu.endDate.slice(0, 4)}</div>
                        )}
                        {edu.description && <div className={`text-xs ${theme.textSecondary}`}>{edu.description}</div>}
                      </motion.div>
                    ))
                  ) : (
                    <div className={`text-base ${theme.textSecondary}`}>No education data found.</div>
                  )}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
} 