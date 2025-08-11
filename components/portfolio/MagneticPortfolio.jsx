"use client"

import React from "react"
import { motion, AnimatePresence, useMotionValue } from "framer-motion"
import { useState, useEffect, useRef } from "react"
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
  MapPin,
  Calendar,
  Send,
  Download,
  Play,
  ArrowRight,
  Sparkles,
  Heart,
  Magnet,
  Target,
  Atom,
} from "lucide-react"

export default function MagneticPortfolio({ data, theme }) {
  const portfolioData = data
  // All hooks called unconditionally at the top level
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLoaded, setIsLoaded] = useState(false)

  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const magneticX = useMotionValue(0)
  const magneticY = useMotionValue(0)
  const fieldRotation = useMotionValue(0)

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      mouseX.set(x)
      mouseY.set(y)
    }
  }

  useEffect(() => {
    const magneticXSubscription = mouseX.onChange((latest) => magneticX.set(latest * 0.7))
    const magneticYSubscription = mouseY.onChange((latest) => magneticY.set(latest * 0.7))
    const fieldRotationSubscription = mouseX.onChange((latest) => fieldRotation.set(latest * 0.1))

    return () => {
      magneticXSubscription()
      magneticYSubscription()
      fieldRotationSubscription()
    }
  }, [mouseX, mouseY])

  // Extract data from uploaded resume
  const extractPersonalInfo = (portfolioData) => {
    if (!portfolioData) {
      return {
        name: "Your Name",
        initials: "YN",
        title: "Physics-Based Developer",
        location: "Location",
        email: "your@email.com",
        summary: "Physics-Based Developer creating magnetic digital experiences with gravitational pull and interactive force fields"
      }
    }

    const personalInfo = portfolioData.personalInfo || {}
    const name = portfolioData.name || personalInfo.name || personalInfo.fullName || "Your Name"
    
    return {
      name: name,
      initials: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      title: portfolioData.headline || personalInfo.title || personalInfo.jobTitle || "Physics-Based Developer",
      location: portfolioData.location || personalInfo.location || personalInfo.address || "Location",
      email: portfolioData.email || personalInfo.email || "your@email.com",
      summary: portfolioData.summary || personalInfo.summary || "Physics-Based Developer creating magnetic digital experiences with gravitational pull and interactive force fields"
    }
  }

  const extractSkills = (portfolioData) => {
    if (!portfolioData) {
      return []
    }
    
    const rawSkills = portfolioData.skills || []
    const experience = portfolioData.experience || []
    
    // Enhanced skills categorization with AI-inspired grouping
    const skillCategories = {
      'Frontend Development': ['React', 'Vue', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Next.js', 'Nuxt.js', 'Svelte'],
      'Backend Development': ['Node.js', 'Python', 'Java', 'PHP', 'C#', 'Go', 'Ruby', 'Django', 'Express', 'Spring'],
      'Mobile Development': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'iOS', 'Android', 'Ionic', 'Xamarin'],
      'Database & Storage': ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'SQL', 'Elasticsearch', 'DynamoDB'],
      'Cloud & DevOps': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Terraform', 'GCP'],
      'Design & Creative': ['UI/UX', 'Figma', 'Adobe', 'Photoshop', 'Sketch', 'Design Systems', 'Prototyping'],
      'Language': ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP'],
      'Graphics & Animation': ['WebGL', 'Three.js', 'Canvas API', 'D3.js', 'Framer Motion', 'GSAP', 'CSS Animations'],
      'Physics & Simulation': ['Physics Engine', 'Force Simulation', 'Magnetic Fields', 'Particle Systems', 'WebGL']
    }

    // Process skills and assign categories
    const processedSkills = rawSkills.slice(0, 8).map((skill, index) => {
      const skillName = typeof skill === 'string' ? skill : skill.name || skill
      let category = 'Technical Skills'
      let icon = Code
      let color = "from-blue-500 to-indigo-600"

      // Determine category and styling
      for (const [cat, skills] of Object.entries(skillCategories)) {
        if (skills.some(s => skillName.toLowerCase().includes(s.toLowerCase()))) {
          category = cat
          break
        }
      }

      // Assign colors and icons based on category
      const colorMap = {
        'Frontend Development': { color: "from-blue-500 to-indigo-600", icon: Code },
        'Backend Development': { color: "from-purple-500 to-pink-600", icon: Zap },
        'Mobile Development': { color: "from-indigo-500 to-purple-600", icon: Code },
        'Database & Storage': { color: "from-teal-500 to-cyan-600", icon: Code },
        'Cloud & DevOps': { color: "from-emerald-500 to-teal-600", icon: Zap },
        'Design & Creative': { color: "from-pink-500 to-rose-600", icon: Palette },
        'Language': { color: "from-orange-500 to-red-600", icon: Code },
        'Graphics & Animation': { color: "from-violet-500 to-purple-600", icon: Sparkles },
        'Physics & Simulation': { color: "from-cyan-500 to-blue-600", icon: Atom }
      }

      const config = colorMap[category] || { color: "from-gray-500 to-slate-500", icon: Code }

      return {
        name: skillName,
        level: typeof skill === 'object' && skill.level ? skill.level : Math.min(75 + (index * 3), 95),
        category,
        icon: config.icon,
        color: config.color
      }
    })

    // If we don't have enough skills, add some default ones
    if (processedSkills.length < 6) {
      const defaultSkills = [
        { name: "React & Next.js", level: 95, category: "Frontend", icon: Code, color: "from-blue-500 to-indigo-600" },
        { name: "TypeScript", level: 92, category: "Language", icon: Code, color: "from-orange-500 to-red-600" },
        { name: "UI/UX Design", level: 88, category: "Design", icon: Palette, color: "from-pink-500 to-rose-600" },
        { name: "Node.js", level: 85, category: "Backend", icon: Zap, color: "from-purple-500 to-pink-600" },
        { name: "Python", level: 82, category: "Language", icon: Code, color: "from-orange-500 to-red-600" },
        { name: "WebGL", level: 78, category: "Graphics", icon: Sparkles, color: "from-violet-500 to-purple-600" },
      ]
      return [...processedSkills, ...defaultSkills.slice(processedSkills.length, 6)]
    }

    return processedSkills.slice(0, 6)
  }

  const extractProjects = (portfolioData) => {
    if (!portfolioData) {
      return []
    }
    
    const rawProjects = portfolioData.projects || []
    const experience = portfolioData.experience || []
    
    // If no projects, extract from experience
    if (rawProjects.length === 0 && experience.length > 0) {
      return experience.slice(0, 3).map((exp, index) => {
        const gradients = [
          "from-blue-500 to-indigo-600",
          "from-purple-500 to-pink-600",
          "from-teal-500 to-cyan-600"
        ]

        // Extract skills/technologies from experience
        const extractSkillsFromExperience = (experience) => {
          const text = `${experience.title} ${experience.description || ''} ${experience.achievements?.join(' ') || ''}`.toLowerCase()
          const techKeywords = [
            'React', 'JavaScript', 'TypeScript', 'Python', 'Java', 'Node.js', 'AWS', 'Docker', 
            'Kubernetes', 'SQL', 'MongoDB', 'PostgreSQL', 'Angular', 'Vue', 'Express', 'Django', 
            'Flask', 'Spring', 'Azure', 'GCP', 'WebGL', 'Canvas API', 'Physics Engine', 'D3.js'
          ]
          
          return techKeywords.filter(tech => 
            text.includes(tech.toLowerCase()) || 
            text.includes(tech.toLowerCase().replace('.', ''))
          ).slice(0, 4)
        }

        return {
          id: index + 1,
          title: exp.title || `Role ${index + 1}`,
          category: exp.company || "Professional Experience",
          year: exp.startDate ? new Date(exp.startDate).getFullYear().toString() : "2024",
          description: exp.description || exp.achievements?.[0] || "Professional role showcasing technical expertise and magnetic problem-solving.",
          tags: extractSkillsFromExperience(exp).length > 0 ? extractSkillsFromExperience(exp) : ['React', 'JavaScript', 'Node.js', 'Physics'],
          gradient: gradients[index % gradients.length],
          status: exp.endDate ? "Completed" : "Current"
        }
      })
    }

    const gradients = [
      "from-blue-500 to-indigo-600",
      "from-purple-500 to-pink-600",
      "from-teal-500 to-cyan-600"
    ]

    return rawProjects.slice(0, 3).map((project, index) => ({
      id: index + 1,
      title: project.title || `Project ${index + 1}`,
      category: project.category || "Interactive Experience",
      year: project.year || new Date().getFullYear().toString(),
      description: project.description || "Physics-based web application with magnetic interactions and real-time force simulations.",
      tags: project.technologies || project.tech || ['React', 'Canvas API', 'Physics Engine', 'WebGL'],
      gradient: gradients[index % gradients.length],
      status: project.status || "Live"
    }))
  }

  const calculateStats = (portfolioData) => {
    const experience = portfolioData.experience || []
    const projects = portfolioData.projects || []
    const certifications = portfolioData.certifications || []
    const awards = portfolioData.awards || []

    // Calculate years of experience
    let totalYears = 0
    experience.forEach(exp => {
      if (exp.startDate) {
        const start = new Date(exp.startDate)
        const end = exp.endDate ? new Date(exp.endDate) : new Date()
        const years = (end - start) / (1000 * 60 * 60 * 24 * 365)
        totalYears += years
      }
    })

    return [
      { label: "Projects", value: `${Math.max(projects.length, 3)}+`, icon: Target },
      { label: "Experience", value: `${Math.max(Math.floor(totalYears), 2)}Y`, icon: Calendar },
      { label: "Interactions", value: "∞", icon: Atom },
      { label: "Force Fields", value: `${Math.max(awards.length, certifications.length, 5)}`, icon: Magnet },
    ]
  }

  // Process portfolio data
  const personalInfo = extractPersonalInfo(portfolioData)
  const skills = extractSkills(portfolioData)
  const projects = extractProjects(portfolioData)
  const stats = calculateStats(portfolioData)

  // Theme configuration
  const magneticTheme = {
    bg: isDarkMode ? "bg-slate-950" : "bg-gray-50",
    cardBg: isDarkMode ? "bg-slate-900/90" : "bg-white/90",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-slate-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-slate-400" : "text-gray-500",
    border: isDarkMode ? "border-slate-800/50" : "border-gray-200/50",
    accent: "from-blue-500 via-indigo-500 to-purple-500",
    accentSecondary: "from-emerald-400 via-teal-500 to-cyan-500",
    shadow: isDarkMode ? "shadow-2xl shadow-black/20" : "shadow-2xl shadow-gray-900/10",
    glow: isDarkMode ? "shadow-blue-500/20" : "shadow-blue-500/10",
  }

  const navigationItems = [
    { id: "home", label: "Home", icon: User },
    { id: "about", label: "About", icon: Heart },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "contact", label: "Contact", icon: MessageCircle },
  ]

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    localStorage.setItem("magnetic-theme", (!isDarkMode).toString())
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("magnetic-theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    } else {
      setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches)
    }

    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
      
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      body {
        font-family: 'Inter', sans-serif;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        overflow-x: hidden;
      }

      .font-mono {
        font-family: 'Space Mono', monospace;
      }

      ::-webkit-scrollbar {
        width: 6px;
      }

      ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#0f172a" : "#f8fafc"};
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(45deg, #3b82f6, #6366f1, #8b5cf6);
        border-radius: 3px;
      }

      .theme-transition {
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Magnetic field visualization */
      @keyframes field-pulse {
        0%, 100% {
          transform: scale(1);
          opacity: 0.1;
        }
        50% {
          transform: scale(1.2);
          opacity: 0.3;
        }
      }

      .field-pulse {
        animation: field-pulse 3s ease-in-out infinite;
      }

      /* Magnetic attraction effects */
      .magnetic-element {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .magnetic-element:hover {
        transform: translateY(-8px) scale(1.02);
        filter: drop-shadow(0 10px 20px rgba(59, 130, 246, 0.3));
      }

      /* Gradient text */
      .gradient-text {
        background: linear-gradient(45deg, #3b82f6, #6366f1, #8b5cf6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* Magnetic hover effects */
      .magnetic-hover {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .magnetic-hover:hover {
        transform: translateY(-4px);
        filter: drop-shadow(0 10px 20px rgba(59, 130, 246, 0.2));
      }

      /* Floating particles */
      @keyframes float-magnetic {
        0%, 100% {
          transform: translateY(0px) rotate(0deg);
        }
        50% {
          transform: translateY(-20px) rotate(180deg);
        }
      }

      .float-magnetic {
        animation: float-magnetic 6s ease-in-out infinite;
      }

      /* Magnetic glow */
      .magnetic-glow {
        box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
      }

      .magnetic-glow:hover {
        box-shadow: 0 0 40px rgba(59, 130, 246, 0.5);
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

  if (!isLoaded) {
    return (
      <div className={`min-h-[300px] ${magneticTheme.bg} flex items-center justify-center theme-transition`}>
        <div className="relative">
          <motion.div
            className={`w-16 h-16 bg-gradient-to-r ${magneticTheme.accent} rounded-full flex items-center justify-center magnetic-glow`}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Magnet className="w-8 h-8 text-white" />
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-full ${magneticTheme.bg} ${magneticTheme.text} theme-transition relative overflow-hidden w-full`}
      onMouseMove={handleMouseMove}
    >
      {/* Magnetic Field Visualization */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute w-48 h-48 border-2 border-blue-500/10 rounded-full field-pulse`}
          style={{
            left: "50%",
            top: "50%",
            marginLeft: -96,
            marginTop: -96,
            x: magneticX,
            y: magneticY,
            rotate: fieldRotation,
          }}
        />
        <motion.div
          className={`absolute w-32 h-32 border-2 border-indigo-500/20 rounded-full field-pulse`}
          style={{
            left: "50%",
            top: "50%",
            marginLeft: -64,
            marginTop: -64,
          }}
        />
        <motion.div
          className={`absolute w-16 h-16 border-2 border-purple-500/30 rounded-full field-pulse`}
          style={{
            left: "50%",
            top: "50%",
            marginLeft: -32,
            marginTop: -32,
          }}
        />
      </div>

      {/* Floating Magnetic Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full float-magnetic"
            style={{
              left: `${20 + ((i * 7) % 60)}%`,
              top: `${15 + ((i * 11) % 70)}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <motion.nav
        className={`absolute top-4 left-1/2 transform -translate-x-1/2 z-50 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-full px-4 py-2 ${magneticTheme.shadow} backdrop-blur-xl magnetic-glow`}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <div className="flex items-center gap-6">
          {navigationItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all magnetic-element ${
                activeSection === item.id
                  ? `bg-gradient-to-r ${magneticTheme.accent} text-white`
                  : `${magneticTheme.textSecondary} hover:${magneticTheme.text}`
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full"
                  layoutId="activeTab"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Theme Toggle */}
      <motion.button
        onClick={toggleTheme}
        className={`absolute top-4 right-4 z-50 w-12 h-12 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-full flex items-center justify-center ${magneticTheme.shadow} magnetic-hover backdrop-blur-xl`}
        whileHover={{ scale: 1.1 }}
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
              className="min-h-[400px] flex items-center justify-center p-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto text-center">
                <motion.div
                  className="relative mb-12"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  <motion.div
                    className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-br ${magneticTheme.accent} rounded-full relative overflow-hidden magnetic-element magnetic-glow`}
                    whileHover={{ scale: 1.1 }}
                    animate={{
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <motion.div className="absolute inset-2 bg-gradient-to-br from-white/30 to-transparent rounded-full" />
                    <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold font-mono">
                      {personalInfo.initials}
                    </div>
                    <motion.div
                      className="absolute inset-0 border-2 border-white/20 rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>

                  <motion.h1
                    className={`text-3xl md:text-4xl font-bold mb-4 gradient-text`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    {personalInfo.name}
                  </motion.h1>

                  <motion.p
                    className={`text-base md:text-lg ${magneticTheme.textSecondary} mb-6 max-w-2xl mx-auto`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    {personalInfo.summary}
                  </motion.p>

                  <motion.div
                    className="flex flex-wrap items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  >
                    <motion.button
                      onClick={() => setActiveSection("projects")}
                      className={`px-8 py-4 bg-gradient-to-r ${magneticTheme.accent} text-white rounded-full font-medium flex items-center gap-2 magnetic-hover ${magneticTheme.shadow}`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Explore Work
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                      className={`px-8 py-4 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-full font-medium flex items-center gap-2 magnetic-hover backdrop-blur-xl`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download className="w-5 h-5" />
                      Resume
                    </motion.button>
                  </motion.div>
                </motion.div>

                {/* Magnetic Stats Grid */}
                <motion.div
                  className="grid md:grid-cols-4 gap-8 mt-20"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-3xl p-6 text-center magnetic-element backdrop-blur-xl ${magneticTheme.shadow}`}
                      whileHover={{
                        scale: 1.05,
                        y: -10,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 + index * 0.1 }}
                    >
                      <motion.div
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      >
                        <stat.icon className={`w-8 h-8 mx-auto mb-3 text-blue-500`} />
                      </motion.div>
                      <div className={`text-3xl font-bold ${magneticTheme.text} mb-2 font-mono`}>{stat.value}</div>
                      <div className={`text-sm ${magneticTheme.textMuted}`}>{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* About Section */}
          {activeSection === "about" && (
            <motion.section
              key="about"
              className="min-h-[400px] flex items-center justify-center p-4"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${magneticTheme.text} mb-8 text-center gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  About Me
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div
                      className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-3xl p-8 ${magneticTheme.shadow} backdrop-blur-xl magnetic-element`}
                    >
                      <p className={`text-lg ${magneticTheme.textSecondary} leading-relaxed mb-6`}>
                        {personalInfo.summary}
                      </p>
                      <p className={`text-lg ${magneticTheme.textSecondary} leading-relaxed mb-6`}>
                        With years of experience in interactive development, I specialize in physics-based animations,
                        magnetic field simulations, and creating digital experiences that blur the line between virtual
                        and physical interaction.
                      </p>
                      <p className={`${magneticTheme.textSecondary} leading-relaxed`}>
                        When I'm not coding, I study emerging technologies, experiment with force simulations, and contribute
                        to open-source projects that bring realistic interactions to the web.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div className="grid grid-cols-2 gap-6">
                      {[
                        { label: "Physics Engine", icon: Atom, color: "from-blue-500 to-indigo-600" },
                        { label: "Magnetic Fields", icon: Magnet, color: "from-indigo-500 to-purple-600" },
                        { label: "Force Simulation", icon: Target, color: "from-purple-500 to-pink-600" },
                        { label: "Interactive Design", icon: Sparkles, color: "from-teal-500 to-cyan-600" },
                      ].map((skill, index) => (
                        <motion.div
                          key={skill.label}
                          className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-2xl p-6 text-center magnetic-element backdrop-blur-xl ${magneticTheme.shadow}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          whileHover={{
                            scale: 1.05,
                            y: -5,
                          }}
                        >
                          <motion.div
                            className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${skill.color} rounded-full flex items-center justify-center`}
                            animate={{
                              rotate: [0, 5, -5, 0],
                              scale: [1, 1.05, 1],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.5,
                            }}
                          >
                            <skill.icon className="w-8 h-8 text-white" />
                          </motion.div>
                          <h3 className={`font-semibold ${magneticTheme.text} text-sm`}>{skill.label}</h3>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.section>
          )}

          {/* Skills Section */}
          {activeSection === "skills" && (
            <motion.section
              key="skills"
              className="min-h-[400px] flex items-center justify-center p-4"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${magneticTheme.text} mb-8 text-center gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Skills & Expertise
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-3xl p-8 ${magneticTheme.shadow} relative overflow-hidden magnetic-element backdrop-blur-xl`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{
                        scale: 1.02,
                        y: -5,
                      }}
                    >
                      <motion.div
                        className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${skill.color} rounded-full opacity-10 blur-xl`}
                        animate={{
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360],
                          opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      />

                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                          <motion.div
                            className={`w-12 h-12 bg-gradient-to-br ${skill.color} rounded-full flex items-center justify-center`}
                            animate={{
                              rotate: [0, 10, -10, 0],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.3,
                            }}
                          >
                            <skill.icon className="w-6 h-6 text-white" />
                          </motion.div>
                          <div>
                            <h3 className={`font-semibold ${magneticTheme.text} text-lg`}>{skill.name}</h3>
                            <span className={`text-sm ${magneticTheme.textMuted}`}>{skill.category}</span>
                          </div>
                        </div>

                        <div
                          className={`w-full h-2 ${isDarkMode ? "bg-slate-800" : "bg-gray-200"} rounded-full mb-4 overflow-hidden`}
                        >
                          <motion.div
                            className={`h-2 rounded-full bg-gradient-to-r ${skill.color} relative`}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ delay: 0.8 + index * 0.1, duration: 1.5, ease: "easeOut" }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-white/30 rounded-full"
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1.5 + index * 0.1,
                              }}
                            />
                          </motion.div>
                        </div>

                        <motion.span
                          className={`text-sm font-medium ${magneticTheme.text} font-mono`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.5 + index * 0.1 }}
                        >
                          {skill.level}% Mastery
                        </motion.span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* Projects Section */}
          {activeSection === "projects" && (
            <motion.section
              key="projects"
              className="min-h-[400px] flex items-center justify-center p-4"
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: -90 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${magneticTheme.text} mb-8 text-center gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Featured Projects
                </motion.h2>

                <div className="space-y-12">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-3xl p-8 ${magneticTheme.shadow} relative overflow-hidden magnetic-element backdrop-blur-xl`}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.2 }}
                      whileHover={{
                        scale: 1.02,
                        y: -5,
                      }}
                    >
                      <motion.div
                        className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${project.gradient} rounded-full opacity-5 blur-3xl`}
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 90, 180],
                          opacity: [0.05, 0.15, 0.05],
                        }}
                        transition={{
                          duration: 10,
                          repeat: Infinity,
                          delay: index * 2,
                        }}
                      />

                      <div className={`grid lg:grid-cols-2 gap-8 items-center relative z-10`}>
                        <div>
                          <div className="flex items-center gap-4 mb-4">
                            <motion.span
                              className={`px-3 py-1 text-xs font-medium bg-gradient-to-r ${project.gradient} text-white rounded-full`}
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: index * 0.5,
                              }}
                            >
                              {project.status}
                            </motion.span>
                            <span className={`text-sm ${magneticTheme.textMuted}`}>{project.year}</span>
                            <span className={`text-sm ${magneticTheme.textMuted}`}>•</span>
                            <span className={`text-sm ${magneticTheme.textMuted}`}>{project.category}</span>
                          </div>

                          <h3 className={`text-xl font-bold ${magneticTheme.text} mb-3`}>{project.title}</h3>
                          <p className={`text-lg ${magneticTheme.textSecondary} mb-6 leading-relaxed`}>{project.description}</p>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag, tagIndex) => (
                              <motion.span
                                key={tag}
                                className={`px-3 py-1 text-sm ${isDarkMode ? "bg-slate-800 text-slate-300" : "bg-gray-100 text-gray-700"} rounded-full`}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8 + tagIndex * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                              >
                                {tag}
                              </motion.span>
                            ))}
                          </div>

                          <div className="flex gap-4">
                            <motion.button
                              className={`px-6 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-full font-medium flex items-center gap-2 magnetic-hover`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Play className="w-4 h-4" />
                              Live Demo
                            </motion.button>
                            <motion.button
                              className={`px-6 py-3 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-full font-medium flex items-center gap-2 magnetic-hover backdrop-blur-xl`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Github className="w-4 h-4" />
                              Code
                            </motion.button>
                          </div>
                        </div>

                        <div className="relative">
                          <motion.div
                            className={`w-full h-64 bg-gradient-to-br ${project.gradient} rounded-2xl relative overflow-hidden magnetic-glow`}
                            whileHover={{ scale: 1.05 }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-white/10"
                              animate={{
                                opacity: [0.1, 0.3, 0.1],
                                scale: [1, 1.05, 1],
                              }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: index * 0.5,
                              }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <motion.div
                                className="text-white/80 text-6xl font-bold font-mono"
                                animate={{
                                  rotate: [0, 5, -5, 0],
                                  scale: [1, 1.1, 1],
                                }}
                                transition={{
                                  duration: 4,
                                  repeat: Infinity,
                                }}
                              >
                                {project.id}
                              </motion.div>
                            </div>

                            {/* Magnetic field lines */}
                            {[...Array(3)].map((_, i) => (
                              <motion.div
                                key={i}
                                className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                style={{ top: `${30 + i * 20}%` }}
                                animate={{
                                  scaleX: [0, 1, 0],
                                  opacity: [0, 0.5, 0],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: i * 0.3,
                                }}
                              />
                            ))}
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* Contact Section */}
          {activeSection === "contact" && (
            <motion.section
              key="contact"
              className="min-h-[400px] flex items-center justify-center p-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${magneticTheme.text} mb-8 text-center gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Let's Connect
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-16">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div
                      className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-3xl p-8 ${magneticTheme.shadow} magnetic-element backdrop-blur-xl`}
                    >
                      <h3 className={`text-xl font-semibold ${magneticTheme.text} mb-4`}>Get in Touch</h3>

                      <div className="space-y-6">
                        {[
                          {
                            icon: Mail,
                            label: "Email",
                            value: personalInfo.email,
                            href: `mailto:${personalInfo.email}`,
                          },
                          { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" },
                          { icon: Calendar, label: "Availability", value: "Open for projects", href: "#" },
                        ].map((contact, index) => (
                          <motion.a
                            key={contact.label}
                            href={contact.href}
                            className="flex items-center gap-4 group magnetic-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <motion.div
                              className={`w-12 h-12 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-full flex items-center justify-center group-hover:bg-gradient-to-r group-hover:${magneticTheme.accent} group-hover:text-white transition-all backdrop-blur-xl`}
                              whileHover={{ scale: 1.1 }}
                            >
                              <contact.icon className="w-5 h-5" />
                            </motion.div>
                            <div>
                              <div className={`text-sm ${magneticTheme.textMuted}`}>{contact.label}</div>
                              <div className={`font-medium ${magneticTheme.text}`}>{contact.value}</div>
                            </div>
                          </motion.a>
                        ))}
                      </div>

                      <div className="flex gap-4 mt-8">
                        {[
                          { icon: Github, href: "#", color: "hover:text-gray-900" },
                          { icon: Linkedin, href: "#", color: "hover:text-blue-600" },
                          { icon: Mail, href: `mailto:${personalInfo.email}`, color: "hover:text-red-500" },
                        ].map((social, index) => (
                          <motion.a
                            key={index}
                            href={social.href}
                            className={`w-12 h-12 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-full flex items-center justify-center ${magneticTheme.textSecondary} ${social.color} transition-all magnetic-hover backdrop-blur-xl`}
                            whileHover={{ scale: 1.1, y: -3 }}
                            whileTap={{ scale: 0.9 }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.9 + index * 0.1, type: "spring" }}
                          >
                            <social.icon className="w-5 h-5" />
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <div
                      className={`${magneticTheme.cardBg} ${magneticTheme.border} border rounded-3xl p-8 ${magneticTheme.shadow} magnetic-element backdrop-blur-xl`}
                    >
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <motion.input
                            type="text"
                            placeholder="Your Name"
                            className={`w-full p-4 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-xl ${magneticTheme.text} placeholder-${magneticTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all backdrop-blur-xl`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            whileFocus={{ scale: 1.02 }}
                          />
                          <motion.input
                            type="email"
                            placeholder="your@email.com"
                            className={`w-full p-4 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-xl ${magneticTheme.text} placeholder-${magneticTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all backdrop-blur-xl`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                            whileFocus={{ scale: 1.02 }}
                          />
                        </div>

                        <motion.input
                          type="text"
                          placeholder="Project Subject"
                          className={`w-full p-4 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-xl ${magneticTheme.text} placeholder-${magneticTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none backdrop-blur-xl`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 }}
                          whileFocus={{ scale: 1.02 }}
                        />

                        <motion.textarea
                          rows={5}
                          placeholder="Tell me about your project..."
                          className={`w-full p-4 ${magneticTheme.cardBg} ${magneticTheme.border} border rounded-xl ${magneticTheme.text} placeholder-${magneticTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none backdrop-blur-xl`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.1 }}
                          whileFocus={{ scale: 1.02 }}
                        />

                        <motion.button
                          type="submit"
                          className={`w-full bg-gradient-to-r ${magneticTheme.accent} text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 magnetic-hover ${magneticTheme.shadow}`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.2 }}
                        >
                          Send Message
                          <Send className="w-5 h-5" />
                        </motion.button>
                      </form>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}