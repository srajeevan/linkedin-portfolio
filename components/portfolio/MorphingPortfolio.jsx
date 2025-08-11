"use client"

import React from "react"
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion"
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
  Star,
  MapPin,
  Calendar,
  Send,
  Download,
  Play,
  ArrowRight,
  Sparkles,
  Eye,
  Heart,
  Award,
} from "lucide-react"

export default function MorphingPortfolio({ data, theme }) {
  const portfolioData = data
  // All hooks called unconditionally at the top level
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Transform values - always called
  const blobX = useTransform(mouseX, [-500, 500], [-50, 50])
  const blobY = useTransform(mouseY, [-500, 500], [-50, 50])
  const rotateX = useTransform(mouseY, [-500, 500], [10, -10])
  const rotateY = useTransform(mouseX, [-500, 500], [-10, 10])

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

  // Extract data from uploaded resume
  const extractPersonalInfo = (portfolioData) => {
    if (!portfolioData) return {
      name: "Your Name",
      initials: "YN",
      title: "Creative Developer",
      location: "Location",
      email: "your@email.com",
      summary: "Creative Developer specializing in fluid interfaces and morphing digital experiences that blur the line between art and technology"
    }
    
    // Handle both data structures: direct properties or nested personalInfo
    const personalInfo = portfolioData.personalInfo || portfolioData || {}
    const name = personalInfo.name || personalInfo.fullName || portfolioData.name || "Your Name"
    const title = personalInfo.title || personalInfo.jobTitle || portfolioData.headline || "Creative Developer"
    const location = personalInfo.location || personalInfo.address || "Location"
    const email = personalInfo.email || portfolioData.email || "your@email.com"
    const summary = portfolioData.summary || personalInfo.summary || "Creative Developer specializing in fluid interfaces and morphing digital experiences that blur the line between art and technology"
    
    return {
      name,
      initials: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      title,
      location,
      email,
      summary
    }
  }

  const extractSkills = (portfolioData) => {
    if (!portfolioData) return []
    const rawSkills = portfolioData.skills || []
    const experience = portfolioData.experience || []
    
    // Enhanced skills categorization with AI-inspired grouping
    const skillCategories = {
      'Frontend Development': ['React', 'Vue', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Next.js', 'Nuxt.js'],
      'Backend Development': ['Node.js', 'Python', 'Java', 'PHP', 'C#', 'Go', 'Ruby', 'Django', 'Express'],
      'Mobile Development': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'iOS', 'Android'],
      'Database & Storage': ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'SQL'],
      'Cloud & DevOps': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD'],
      'Design & Creative': ['UI/UX', 'Figma', 'Adobe', 'Photoshop', 'Sketch', 'Design Systems']
    }

    // Process skills and assign categories
    const processedSkills = rawSkills.slice(0, 8).map((skill, index) => {
      const skillName = typeof skill === 'string' ? skill : skill.name || skill
      let category = 'Technical Skills'
      let icon = Code
      let color = "from-blue-500 to-cyan-500"

      // Determine category and styling
      for (const [cat, skills] of Object.entries(skillCategories)) {
        if (skills.some(s => skillName.toLowerCase().includes(s.toLowerCase()))) {
          category = cat
          break
        }
      }

      // Assign colors and icons based on category
      const colorMap = {
        'Frontend Development': { color: "from-blue-500 to-cyan-500", icon: Code },
        'Backend Development': { color: "from-green-500 to-emerald-500", icon: Zap },
        'Mobile Development': { color: "from-purple-500 to-pink-500", icon: Code },
        'Database & Storage': { color: "from-orange-500 to-red-500", icon: Code },
        'Cloud & DevOps': { color: "from-indigo-500 to-purple-500", icon: Zap },
        'Design & Creative': { color: "from-pink-500 to-rose-500", icon: Palette }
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

    return processedSkills
  }

  const extractProjects = (portfolioData) => {
    if (!portfolioData) return []
    const rawProjects = portfolioData.projects || []
    const experience = portfolioData.experience || []
    
    // If no projects, extract from experience
    if (rawProjects.length === 0 && experience.length > 0) {
      return experience.slice(0, 3).map((exp, index) => {
        const gradients = [
          "from-violet-500 via-purple-500 to-pink-500",
          "from-emerald-400 via-teal-500 to-cyan-500",
          "from-orange-500 via-red-500 to-pink-600"
        ]

        return {
          id: index + 1,
          title: exp.title || `Role ${index + 1}`,
          category: exp.company || "Professional Experience",
          year: exp.startDate ? new Date(exp.startDate).getFullYear().toString() : "2024",
          description: exp.description || exp.achievements?.[0] || "Professional role showcasing technical expertise and creative problem-solving.",
          tags: exp.skills || ['React', 'JavaScript', 'Node.js'],
          gradient: gradients[index % gradients.length],
          status: exp.endDate ? "Completed" : "Current"
        }
      })
    }

    const gradients = [
      "from-violet-500 via-purple-500 to-pink-500",
      "from-emerald-400 via-teal-500 to-cyan-500",
      "from-orange-500 via-red-500 to-pink-600"
    ]

    return rawProjects.slice(0, 3).map((project, index) => ({
      id: index + 1,
      title: project.title || `Project ${index + 1}`,
      category: project.category || "Personal Project",
      year: project.year || new Date().getFullYear().toString(),
      description: project.description || "An innovative project showcasing technical expertise and creative problem-solving.",
      tags: project.technologies || project.tech || ['React', 'JavaScript'],
      gradient: gradients[index % gradients.length],
      status: project.status || "Live"
    }))
  }

  const calculateStats = (portfolioData) => {
    if (!portfolioData) return [
      { label: "Projects", value: "3+", icon: Star, color: "from-violet-500 to-purple-600" },
      { label: "Experience", value: "2Y", icon: Calendar, color: "from-emerald-500 to-teal-600" },
      { label: "Skills", value: "12+", icon: Heart, color: "from-orange-500 to-red-600" },
      { label: "Awards", value: "5", icon: Award, color: "from-pink-500 to-rose-600" },
    ]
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
      { label: "Projects", value: `${Math.max(projects.length, 3)}+`, icon: Star, color: "from-violet-500 to-purple-600" },
      { label: "Experience", value: `${Math.max(Math.floor(totalYears), 2)}Y`, icon: Calendar, color: "from-emerald-500 to-teal-600" },
      { label: "Skills", value: `${Math.max((portfolioData.skills || []).length, 12)}+`, icon: Heart, color: "from-orange-500 to-red-600" },
      { label: "Awards", value: `${Math.max(awards.length, certifications.length, 5)}`, icon: Award, color: "from-pink-500 to-rose-600" },
    ]
  }

  // Process portfolio data
  const personalInfo = extractPersonalInfo(portfolioData)
  const skills = extractSkills(portfolioData)
  const projects = extractProjects(portfolioData)
  const stats = calculateStats(portfolioData)

  // Theme configuration
  const morphTheme = {
    bg: isDarkMode ? "bg-slate-950" : "bg-gray-50",
    cardBg: isDarkMode ? "bg-slate-900/90" : "bg-white/90",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-slate-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-slate-400" : "text-gray-500",
    border: isDarkMode ? "border-slate-800/50" : "border-gray-200/50",
    accent: "from-violet-500 via-purple-500 to-pink-500",
    accentSecondary: "from-emerald-400 via-teal-500 to-cyan-500",
    shadow: isDarkMode ? "shadow-2xl shadow-black/20" : "shadow-2xl shadow-gray-900/10",
    glow: isDarkMode ? "shadow-violet-500/20" : "shadow-violet-500/10",
    backdrop: "backdrop-blur-xl backdrop-saturate-150",
  }

  const navigationItems = [
    { id: "home", label: "Home", icon: User },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "contact", label: "Contact", icon: MessageCircle },
  ]

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    localStorage.setItem("morphing-theme", (!isDarkMode).toString())
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("morphing-theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    } else {
      setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches)
    }

    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');
      
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      body {
        font-family: 'Inter', sans-serif;
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        overflow-x: hidden;
      }

      .font-outfit {
        font-family: 'Outfit', sans-serif;
      }

      ::-webkit-scrollbar {
        width: 6px;
      }

      ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#0f172a" : "#f8fafc"};
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(45deg, #8b5cf6, #a855f7, #ec4899);
        border-radius: 3px;
      }

      .theme-transition {
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }

      @keyframes morph {
        0%, 100% {
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
        }
        50% {
          border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
        }
      }

      @keyframes float {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-20px);
        }
      }

      @keyframes pulse-glow {
        0%, 100% {
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
        }
        50% {
          box-shadow: 0 0 40px rgba(139, 92, 246, 0.6);
        }
      }

      .morph {
        animation: morph 8s ease-in-out infinite;
      }

      .float {
        animation: float 6s ease-in-out infinite;
      }

      .pulse-glow {
        animation: pulse-glow 3s ease-in-out infinite;
      }

      .gradient-text {
        background: linear-gradient(45deg, #8b5cf6, #a855f7, #ec4899);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .glass {
        background: ${isDarkMode ? "rgba(15, 23, 42, 0.8)" : "rgba(255, 255, 255, 0.8)"};
        backdrop-filter: blur(20px);
        border: 1px solid ${isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"};
      }

      .liquid-hover {
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .liquid-hover:hover {
        transform: translateY(-8px) scale(1.02);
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
      <div className={`min-h-[300px] ${morphTheme.bg} flex items-center justify-center theme-transition`}>
        <div className="relative">
          <motion.div
            className={`w-16 h-16 bg-gradient-to-r ${morphTheme.accent} rounded-full morph pulse-glow`}
            animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-full ${morphTheme.bg} ${morphTheme.text} theme-transition relative overflow-hidden w-full`}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-10 left-10 w-48 h-48 bg-gradient-to-r ${morphTheme.accent} rounded-full opacity-10 blur-3xl morph`}
          style={{ x: blobX, y: blobY }}
        />
        <motion.div
          className={`absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r ${morphTheme.accentSecondary} rounded-full opacity-10 blur-3xl float`}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full opacity-5 blur-3xl"
          style={{ marginLeft: -64, marginTop: -64 }}
          animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      {/* Navigation */}
      <motion.nav
        className={`absolute top-4 left-1/2 transform -translate-x-1/2 z-50 glass rounded-full px-4 py-2 ${morphTheme.shadow}`}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring" }}
        style={{ rotateX, rotateY }}
      >
        <div className="flex items-center gap-6">
          {navigationItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all liquid-hover ${
                activeSection === item.id
                  ? `bg-gradient-to-r ${morphTheme.accent} text-white`
                  : `${morphTheme.textSecondary} hover:${morphTheme.text}`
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
                  className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-pink-500/20 rounded-full"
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
        className={`absolute top-4 right-4 z-50 w-12 h-12 glass rounded-full flex items-center justify-center ${morphTheme.shadow} liquid-hover`}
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
                    className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-br ${morphTheme.accent} rounded-full relative overflow-hidden morph pulse-glow`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div className="absolute inset-2 bg-gradient-to-br from-white/30 to-transparent rounded-full" />
                    <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold font-outfit">
                      {personalInfo.initials}
                    </div>
                  </motion.div>

                  <motion.h1
                    className={`text-3xl md:text-4xl font-bold mb-4 font-outfit gradient-text`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    {personalInfo.name}
                  </motion.h1>

                  <motion.p
                    className={`text-base md:text-lg ${morphTheme.textSecondary} mb-6 max-w-2xl mx-auto`}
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
                      className={`px-8 py-4 bg-gradient-to-r ${morphTheme.accent} text-white rounded-full font-medium flex items-center gap-2 liquid-hover ${morphTheme.shadow}`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Explore Work
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                      className={`px-8 py-4 glass rounded-full font-medium flex items-center gap-2 liquid-hover`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download className="w-5 h-5" />
                      Resume
                    </motion.button>
                  </motion.div>
                </motion.div>

                {/* Morphing Stats Cards */}
                <motion.div
                  className="grid md:grid-cols-4 gap-8 mt-20"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className={`glass rounded-3xl p-6 text-center liquid-hover morph`}
                      style={{ animationDelay: `${index * 0.5}s` }}
                      whileHover={{ scale: 1.05, y: -10 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 + index * 0.1 }}
                    >
                      <motion.div
                        className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center`}
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                      >
                        <stat.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className={`text-3xl font-bold ${morphTheme.text} mb-2 font-outfit`}>{stat.value}</div>
                      <div className={`text-sm ${morphTheme.textMuted}`}>{stat.label}</div>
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
                  className={`text-2xl md:text-3xl font-bold ${morphTheme.text} mb-8 text-center font-outfit gradient-text`}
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
                    <div className={`glass rounded-3xl p-8 ${morphTheme.shadow} morph`}>
                      <p className={`text-lg ${morphTheme.textSecondary} leading-relaxed mb-6`}>
                        {personalInfo.summary}
                      </p>
                      <p className={`text-lg ${morphTheme.textSecondary} leading-relaxed mb-6`}>
                        With years of experience in development and design, I specialize in creating
                        interfaces that feel alive - components that breathe, morph, and respond to user interaction in
                        unexpected ways.
                      </p>
                      <p className={`${morphTheme.textSecondary} leading-relaxed`}>
                        When I'm not coding, I explore new technologies, experiment with creative interfaces, and contribute to
                        open-source projects that push the boundaries of web experiences.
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
                        { label: "Creative Vision", icon: Eye, color: "from-violet-500 to-purple-600" },
                        { label: "Technical Skill", icon: Code, color: "from-emerald-500 to-teal-600" },
                        { label: "Innovation", icon: Sparkles, color: "from-orange-500 to-red-600" },
                        { label: "Collaboration", icon: Heart, color: "from-pink-500 to-rose-600" },
                      ].map((value, index) => (
                        <motion.div
                          key={value.label}
                          className={`glass rounded-2xl p-6 text-center liquid-hover morph`}
                          style={{ animationDelay: `${index * 0.5}s` }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -5 }}
                        >
                          <motion.div
                            className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${value.color} rounded-full flex items-center justify-center`}
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                          >
                            <value.icon className="w-8 h-8 text-white" />
                          </motion.div>
                          <h3 className={`font-semibold ${morphTheme.text} text-sm`}>{value.label}</h3>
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
                  className={`text-2xl md:text-3xl font-bold ${morphTheme.text} mb-8 text-center font-outfit gradient-text`}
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
                      className={`glass rounded-3xl p-8 ${morphTheme.shadow} relative overflow-hidden liquid-hover morph`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      style={{ animationDelay: `${index * 0.5}s` }}
                    >
                      <motion.div
                        className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${skill.color} rounded-full opacity-10 blur-xl`}
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                        transition={{ duration: 8, repeat: Infinity, delay: index * 0.5 }}
                      />

                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                          <motion.div
                            className={`w-12 h-12 bg-gradient-to-br ${skill.color} rounded-full flex items-center justify-center`}
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                          >
                            <skill.icon className="w-6 h-6 text-white" />
                          </motion.div>
                          <h3 className={`font-semibold ${morphTheme.text} text-lg`}>{skill.name}</h3>
                        </div>

                        <div className={`w-full h-2 ${isDarkMode ? "bg-slate-800" : "bg-gray-200"} rounded-full mb-4`}>
                          <motion.div
                            className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ delay: 0.8 + index * 0.1, duration: 1.5, ease: "easeOut" }}
                          />
                        </div>

                        <motion.span
                          className={`text-sm font-medium ${morphTheme.text}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.5 + index * 0.1 }}
                        >
                          {skill.level}% Proficiency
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
                  className={`text-2xl md:text-3xl font-bold ${morphTheme.text} mb-8 text-center font-outfit gradient-text`}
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
                      className={`glass rounded-3xl p-8 ${morphTheme.shadow} relative overflow-hidden liquid-hover morph`}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.2 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      style={{ animationDelay: `${index * 1}s` }}
                    >
                      <motion.div
                        className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${project.gradient} rounded-full opacity-5 blur-3xl`}
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 180] }}
                        transition={{ duration: 10, repeat: Infinity, delay: index * 2 }}
                      />

                      <div className={`grid lg:grid-cols-2 gap-8 items-center relative z-10`}>
                        <div>
                          <div className="flex items-center gap-4 mb-4">
                            <span
                              className={`px-3 py-1 text-xs font-medium bg-gradient-to-r ${project.gradient} text-white rounded-full`}
                            >
                              {project.status}
                            </span>
                            <span className={`text-sm ${morphTheme.textMuted}`}>{project.year}</span>
                            <span className={`text-sm ${morphTheme.textMuted}`}>•</span>
                            <span className={`text-sm ${morphTheme.textMuted}`}>{project.category}</span>
                          </div>

                          <h3 className={`text-xl font-bold ${morphTheme.text} mb-3 font-outfit`}>{project.title}</h3>
                          <p className={`text-lg ${morphTheme.textSecondary} mb-6 leading-relaxed`}>{project.description}</p>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`px-3 py-1 text-sm ${isDarkMode ? "bg-slate-800 text-slate-300" : "bg-gray-100 text-gray-700"} rounded-full`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex gap-4">
                            <motion.button
                              className={`px-6 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-full font-medium flex items-center gap-2 liquid-hover`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Play className="w-4 h-4" />
                              Live Demo
                            </motion.button>
                            <motion.button
                              className={`px-6 py-3 glass rounded-full font-medium flex items-center gap-2 liquid-hover`}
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
                            className={`w-full h-64 bg-gradient-to-br ${project.gradient} rounded-2xl relative overflow-hidden morph`}
                            whileHover={{ scale: 1.05 }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-white/10"
                              animate={{ opacity: [0.1, 0.3, 0.1] }}
                              transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <motion.div
                                className="text-white/80 text-6xl font-bold font-outfit"
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                              >
                                {project.id}
                              </motion.div>
                            </div>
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
                  className={`text-2xl md:text-3xl font-bold ${morphTheme.text} mb-8 text-center font-outfit gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Let's Create Magic
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-16">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className={`glass rounded-3xl p-8 ${morphTheme.shadow} morph`}>
                      <h3 className={`text-xl font-semibold ${morphTheme.text} mb-4 font-outfit`}>Get in Touch</h3>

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
                            className="flex items-center gap-4 group liquid-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <div
                              className={`w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-gradient-to-r group-hover:${morphTheme.accent} group-hover:text-white transition-all`}
                            >
                              <contact.icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className={`text-sm ${morphTheme.textMuted}`}>{contact.label}</div>
                              <div className={`font-medium ${morphTheme.text}`}>{contact.value}</div>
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
                            className={`w-12 h-12 glass rounded-full flex items-center justify-center ${morphTheme.textSecondary} ${social.color} transition-all liquid-hover`}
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
                    <div className={`glass rounded-3xl p-8 ${morphTheme.shadow} morph`}>
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <motion.input
                            type="text"
                            placeholder="Your Name"
                            className={`w-full p-4 glass rounded-xl ${morphTheme.text} placeholder-${morphTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                          />
                          <motion.input
                            type="email"
                            placeholder="your@email.com"
                            className={`w-full p-4 glass rounded-xl ${morphTheme.text} placeholder-${morphTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                          />
                        </div>

                        <motion.input
                          type="text"
                          placeholder="Project Subject"
                          className={`w-full p-4 glass rounded-xl ${morphTheme.text} placeholder-${morphTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 }}
                        />

                        <motion.textarea
                          rows={5}
                          placeholder="Tell me about your project..."
                          className={`w-full p-4 glass rounded-xl ${morphTheme.text} placeholder-${morphTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all resize-none`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.1 }}
                        />

                        <motion.button
                          type="submit"
                          className={`w-full bg-gradient-to-r ${morphTheme.accent} text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 font-outfit liquid-hover ${morphTheme.shadow}`}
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