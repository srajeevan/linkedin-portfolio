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
  MapPin,
  Calendar,
  Send,
  Download,
  Play,
  ArrowRight,
  Sparkles,
  Layers,
  Triangle,
  Square,
  Circle,
  Star,
  Hexagon,
} from "lucide-react"

export default function OrigamiPortfolio({ data, theme }) {
  const portfolioData = data
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLoaded, setIsLoaded] = useState(false)
  const [foldingActive, setFoldingActive] = useState(false)

  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      mouseX.set(x)
      mouseY.set(y)
    }
  }

  const parallaxX = useTransform(mouseX, [0, 1], [-10, 10])
  const parallaxY = useTransform(mouseY, [0, 1], [-10, 10])

  // Extract data from uploaded resume
  const extractPersonalInfo = (portfolioData) => {
    if (!portfolioData) {
      return {
        name: "Your Name",
        displayChar: "折",
        title: "Digital Craftsperson",
        location: "Location",
        email: "your@email.com",
        summary: "Crafting digital experiences with the precision of origami and the elegance of Japanese minimalism"
      }
    }

    const personalInfo = portfolioData.personalInfo || {}
    const name = portfolioData.name || personalInfo.name || personalInfo.fullName || "Your Name"
    
    // Create Japanese-style initials or use first character
    let displayChar = "折" // Default origami character
    if (name && name !== "Your Name") {
      displayChar = name.charAt(0).toUpperCase()
    }

    return {
      name: name,
      displayChar: displayChar,
      title: portfolioData.headline || personalInfo.title || personalInfo.jobTitle || "Digital Craftsperson",
      location: portfolioData.location || personalInfo.location || personalInfo.address || "Location",
      email: portfolioData.email || personalInfo.email || "your@email.com",
      summary: portfolioData.summary || personalInfo.summary || "Crafting digital experiences with the precision of origami and the elegance of Japanese minimalism"
    }
  }

  const extractSkills = (portfolioData) => {
    if (!portfolioData) {
      return []
    }
    
    const rawSkills = portfolioData.skills || []
    const experience = portfolioData.experience || []
    
    // Enhanced skills categorization with design-focused grouping
    const skillCategories = {
      'Frontend Development': ['React', 'Vue', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Next.js', 'Nuxt.js', 'Svelte'],
      'Backend Development': ['Node.js', 'Python', 'Java', 'PHP', 'C#', 'Go', 'Ruby', 'Django', 'Express', 'Spring'],
      'Design & Creative': ['UI/UX', 'Figma', 'Adobe', 'Photoshop', 'Sketch', 'Design Systems', 'Prototyping', 'Wireframing'],
      'Mobile Development': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'iOS', 'Android', 'Ionic', 'Xamarin'],
      'Database & Storage': ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'SQL', 'Elasticsearch', 'DynamoDB'],
      'Cloud & DevOps': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Terraform', 'GCP'],
      'Language': ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP'],
      'Tools & Frameworks': ['Git', 'Webpack', 'Babel', 'ESLint', 'Jest', 'Cypress', 'Storybook', 'Figma']
    }

    // Process skills and assign categories with Japanese aesthetic colors
    const processedSkills = rawSkills.slice(0, 6).map((skill, index) => {
      const skillName = typeof skill === 'string' ? skill : skill.name || skill
      let category = 'Technical Skills'
      let icon = Code
      let color = "rose"

      // Determine category and styling
      for (const [cat, skills] of Object.entries(skillCategories)) {
        if (skills.some(s => skillName.toLowerCase().includes(s.toLowerCase()))) {
          category = cat
          break
        }
      }

      // Assign Japanese-inspired colors and icons based on category
      const colorMap = {
        'Frontend Development': { color: "rose", icon: Code },
        'Backend Development': { color: "indigo", icon: Zap },
        'Design & Creative': { color: "pink", icon: Palette },
        'Mobile Development': { color: "purple", icon: Code },
        'Database & Storage': { color: "blue", icon: Layers },
        'Cloud & DevOps': { color: "teal", icon: Zap },
        'Language': { color: "orange", icon: Code },
        'Tools & Frameworks': { color: "emerald", icon: Sparkles }
      }

      const config = colorMap[category] || { color: "gray", icon: Code }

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
        { name: "React & Next.js", level: 95, category: "Frontend", icon: Code, color: "rose" },
        { name: "TypeScript", level: 92, category: "Language", icon: Layers, color: "pink" },
        { name: "UI/UX Design", level: 88, category: "Design", icon: Palette, color: "purple" },
        { name: "Node.js", level: 85, category: "Backend", icon: Zap, color: "indigo" },
        { name: "Python", level: 82, category: "Language", icon: Code, color: "blue" },
        { name: "Design Systems", level: 78, category: "Design", icon: Sparkles, color: "teal" },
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
          "from-rose-400 to-pink-600",
          "from-purple-400 to-indigo-600",
          "from-teal-400 to-cyan-600"
        ]

        const foldPatterns = ["crane", "lotus", "butterfly"]

        // Extract skills/technologies from experience
        const extractSkillsFromExperience = (experience) => {
          const text = `${experience.title} ${experience.description || ''} ${experience.achievements?.join(' ') || ''}`.toLowerCase()
          const techKeywords = [
            'React', 'JavaScript', 'TypeScript', 'Python', 'Java', 'Node.js', 'AWS', 'Docker', 
            'Kubernetes', 'SQL', 'MongoDB', 'PostgreSQL', 'Angular', 'Vue', 'Express', 'Django', 
            'Flask', 'Spring', 'Azure', 'GCP', 'Design', 'UI/UX', 'Figma', 'Adobe'
          ]
          
          return techKeywords.filter(tech => 
            text.includes(tech.toLowerCase()) || 
            text.includes(tech.toLowerCase().replace('.', ''))
          ).slice(0, 4)
        }

        return {
          id: index + 1,
          title: exp.title || `Project ${index + 1}`,
          category: exp.company || "Professional Experience",
          year: exp.startDate ? new Date(exp.startDate).getFullYear().toString() : "2024",
          description: exp.description || exp.achievements?.[0] || "Elegant digital experience with origami-inspired interface design and intuitive navigation.",
          tags: extractSkillsFromExperience(exp).length > 0 ? extractSkillsFromExperience(exp) : ['React', 'Design', 'Node.js', 'UI/UX'],
          gradient: gradients[index % gradients.length],
          status: exp.endDate ? "Completed" : "Current",
          foldPattern: foldPatterns[index % foldPatterns.length]
        }
      })
    }

    const gradients = [
      "from-rose-400 to-pink-600",
      "from-purple-400 to-indigo-600",
      "from-teal-400 to-cyan-600"
    ]

    const foldPatterns = ["crane", "lotus", "butterfly"]

    return rawProjects.slice(0, 3).map((project, index) => ({
      id: index + 1,
      title: project.title || `Project ${index + 1}`,
      category: project.category || "Digital Experience",
      year: project.year || new Date().getFullYear().toString(),
      description: project.description || "Elegant content management system with origami-inspired interface design and intuitive folding navigation.",
      tags: project.technologies || project.tech || ['React', 'Node.js', 'Design', 'UI/UX'],
      gradient: gradients[index % gradients.length],
      status: project.status || "Live",
      foldPattern: foldPatterns[index % foldPatterns.length]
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
      { label: "Projects", value: `${Math.max(projects.length, 3)}+`, icon: Triangle, color: "rose" },
      { label: "Experience", value: `${Math.max(Math.floor(totalYears), 2)}Y`, icon: Square, color: "pink" },
      { label: "Designs", value: "∞", icon: Hexagon, color: "purple" },
      { label: "Folds", value: `${Math.max(awards.length + certifications.length, 5) * 20}`, icon: Star, color: "indigo" },
    ]
  }

  // Process portfolio data
  const personalInfo = extractPersonalInfo(portfolioData)
  const skills = extractSkills(portfolioData)
  const projects = extractProjects(portfolioData)
  const stats = calculateStats(portfolioData)

  // Theme configuration
  const origamiTheme = {
    bg: isDarkMode ? "bg-slate-900" : "bg-stone-50",
    paperBg: isDarkMode ? "bg-slate-800" : "bg-white",
    text: isDarkMode ? "text-slate-100" : "text-stone-900",
    textSecondary: isDarkMode ? "text-slate-300" : "text-stone-600",
    textMuted: isDarkMode ? "text-slate-400" : "text-stone-500",
    border: isDarkMode ? "border-slate-700" : "border-stone-200",
    accent: isDarkMode ? "from-amber-400 via-orange-500 to-red-500" : "from-rose-400 via-pink-500 to-purple-500",
    shadow: isDarkMode ? "shadow-slate-900/50" : "shadow-stone-900/20",
    paperShadow: isDarkMode ? "shadow-2xl shadow-slate-900/80" : "shadow-2xl shadow-stone-900/30",
    fold: isDarkMode ? "bg-slate-700/50" : "bg-stone-100/80",
  }

  const navigationItems = [
    { id: "home", label: "Home", icon: Triangle, fold: "top-left" },
    { id: "about", label: "About", icon: Square, fold: "top-right" },
    { id: "skills", label: "Skills", icon: Hexagon, fold: "center" },
    { id: "projects", label: "Projects", icon: Star, fold: "bottom-left" },
    { id: "contact", label: "Contact", icon: Circle, fold: "bottom-right" },
  ]

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    localStorage.setItem("origami-theme", (!isDarkMode).toString())
  }

  const triggerFold = () => {
    setFoldingActive(true)
    setTimeout(() => setFoldingActive(false), 1000)
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("origami-theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    }

    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
      
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      body {
        font-family: 'Noto Sans JP', sans-serif;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        overflow-x: hidden;
        background: ${
          isDarkMode
            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
            : "linear-gradient(135deg, #fafaf9 0%, #f5f5f4 100%)"
        };
      }

      .font-playfair {
        font-family: 'Playfair Display', serif;
      }

      ::-webkit-scrollbar {
        width: 8px;
      }

      ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#1e293b" : "#f5f5f4"};
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(45deg, #f43f5e, #ec4899, #a855f7);
        border-radius: 4px;
      }

      /* Paper Texture */
      .paper-texture {
        position: relative;
        background: ${
          isDarkMode
            ? "linear-gradient(135deg, #334155 0%, #475569 100%)"
            : "linear-gradient(135deg, #ffffff 0%, #fafafa 100%)"
        };
      }

      .paper-texture::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: 
          radial-gradient(circle at 25% 25%, ${isDarkMode ? "rgba(148, 163, 184, 0.1)" : "rgba(0, 0, 0, 0.02)"} 1px, transparent 1px),
          radial-gradient(circle at 75% 75%, ${isDarkMode ? "rgba(148, 163, 184, 0.1)" : "rgba(0, 0, 0, 0.02)"} 1px, transparent 1px);
        background-size: 20px 20px;
        pointer-events: none;
      }

      /* Origami Fold Effects */
      .fold-crease {
        position: relative;
        overflow: hidden;
      }

      .fold-crease::after {
        content: '';
        position: absolute;
        top: 0;
        left: 50%;
        width: 1px;
        height: 100%;
        background: linear-gradient(to bottom, transparent, ${isDarkMode ? "rgba(148, 163, 184, 0.3)" : "rgba(0, 0, 0, 0.1)"}, transparent);
        transform: translateX(-50%);
      }

      /* Paper Shadow Layers */
      .paper-stack {
        position: relative;
      }

      .paper-stack::before {
        content: '';
        position: absolute;
        top: 4px;
        left: 4px;
        right: -4px;
        bottom: -4px;
        background: ${isDarkMode ? "#1e293b" : "#f1f5f9"};
        border-radius: inherit;
        z-index: -1;
        opacity: 0.6;
      }

      .paper-stack::after {
        content: '';
        position: absolute;
        top: 8px;
        left: 8px;
        right: -8px;
        bottom: -8px;
        background: ${isDarkMode ? "#0f172a" : "#e2e8f0"};
        border-radius: inherit;
        z-index: -2;
        opacity: 0.4;
      }

      /* Folding Animations */
      .fold-animation {
        transform-style: preserve-3d;
        transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .fold-animation.folding {
        transform: rotateY(-15deg) rotateX(5deg);
      }

      /* Paper Hover Effects */
      .paper-hover {
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        transform-style: preserve-3d;
      }

      .paper-hover:hover {
        transform: translateY(-8px) rotateX(5deg) rotateY(2deg);
        filter: brightness(1.05);
      }

      /* Origami Shapes */
      .origami-triangle {
        width: 0;
        height: 0;
        border-left: 15px solid transparent;
        border-right: 15px solid transparent;
        border-bottom: 26px solid currentColor;
      }

      .origami-diamond {
        width: 20px;
        height: 20px;
        background: currentColor;
        transform: rotate(45deg);
      }

      .origami-hexagon {
        width: 20px;
        height: 11.55px;
        background: currentColor;
        position: relative;
      }

      .origami-hexagon:before,
      .origami-hexagon:after {
        content: "";
        position: absolute;
        width: 0;
        border-left: 10px solid transparent;
        border-right: 10px solid transparent;
      }

      .origami-hexagon:before {
        bottom: 100%;
        border-bottom: 5.77px solid currentColor;
      }

      .origami-hexagon:after {
        top: 100%;
        border-top: 5.77px solid currentColor;
      }

      /* Zen Garden Patterns */
      .zen-pattern {
        background-image: 
          radial-gradient(circle at 20% 80%, ${isDarkMode ? "rgba(148, 163, 184, 0.1)" : "rgba(0, 0, 0, 0.03)"} 1px, transparent 1px),
          radial-gradient(circle at 80% 20%, ${isDarkMode ? "rgba(148, 163, 184, 0.1)" : "rgba(0, 0, 0, 0.03)"} 1px, transparent 1px),
          radial-gradient(circle at 40% 40%, ${isDarkMode ? "rgba(148, 163, 184, 0.05)" : "rgba(0, 0, 0, 0.02)"} 1px, transparent 1px);
        background-size: 60px 60px, 80px 80px, 40px 40px;
        animation: zen-drift 20s ease-in-out infinite;
      }

      @keyframes zen-drift {
        0%, 100% { background-position: 0% 0%, 0% 0%, 0% 0%; }
        50% { background-position: 100% 100%, -100% -100%, 50% 50%; }
      }

      /* Paper Fold Transitions */
      .section-fold-enter {
        transform: rotateY(-90deg);
        opacity: 0;
      }

      .section-fold-enter-active {
        transform: rotateY(0deg);
        opacity: 1;
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .section-fold-exit {
        transform: rotateY(0deg);
        opacity: 1;
      }

      .section-fold-exit-active {
        transform: rotateY(90deg);
        opacity: 0;
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Floating Paper Elements */
      .floating-paper {
        position: absolute;
        background: ${isDarkMode ? "#475569" : "#ffffff"};
        border-radius: 4px;
        animation: float-paper 8s ease-in-out infinite;
        opacity: 0.6;
      }

      @keyframes float-paper {
        0%, 100% {
          transform: translateY(0px) rotate(0deg);
          opacity: 0.6;
        }
        50% {
          transform: translateY(-20px) rotate(5deg);
          opacity: 0.8;
        }
      }

      /* Gradient Text */
      .gradient-text {
        background: linear-gradient(45deg, #f43f5e, #ec4899, #a855f7);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* Paper Crease Lines */
      .crease-line {
        position: relative;
      }

      .crease-line::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(to right, transparent, ${isDarkMode ? "rgba(148, 163, 184, 0.2)" : "rgba(0, 0, 0, 0.1)"}, transparent);
        transform: translateY(-50%);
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
      <div className={`min-h-[300px] ${origamiTheme.bg} flex items-center justify-center`}>
        <div className="relative">
          <motion.div
            className={`w-16 h-16 ${origamiTheme.paperBg} rounded-lg flex items-center justify-center ${origamiTheme.paperShadow} paper-texture`}
            animate={{
              rotateY: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Layers className="w-8 h-8 text-rose-500" />
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-full ${origamiTheme.bg} ${origamiTheme.text} relative overflow-hidden zen-pattern w-full`}
      onMouseMove={handleMouseMove}
    >
      {/* Floating Paper Elements */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="floating-paper"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${8 + Math.random() * 16}px`,
              height: `${8 + Math.random() * 16}px`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <motion.nav
        className={`absolute top-4 left-1/2 transform -translate-x-1/2 z-50 ${origamiTheme.paperBg} rounded-2xl px-4 py-2 ${origamiTheme.paperShadow} paper-texture paper-stack`}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring" }}
        style={{
          x: parallaxX,
          y: parallaxY,
        }}
      >
        <div className="flex items-center gap-8">
          {navigationItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`relative px-4 py-2 text-sm font-medium transition-all paper-hover rounded-lg ${
                activeSection === item.id
                  ? `${origamiTheme.paperBg} ${origamiTheme.shadow} text-rose-500`
                  : `${origamiTheme.textMuted} hover:${origamiTheme.text}`
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <item.icon className="w-4 h-4 mb-1" />
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-rose-500 rounded-full`}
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
        className={`absolute top-4 right-4 z-50 w-12 h-12 ${origamiTheme.paperBg} rounded-full flex items-center justify-center ${origamiTheme.paperShadow} paper-hover paper-texture`}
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
      <div className="relative z-20">
        <AnimatePresence mode="wait">
          {/* Home Section */}
          {activeSection === "home" && (
            <motion.section
              key="home"
              className="min-h-[400px] flex items-center justify-center p-4"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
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
                    className={`w-32 h-32 mx-auto mb-8 ${origamiTheme.paperBg} rounded-3xl relative overflow-hidden paper-hover ${origamiTheme.paperShadow} paper-texture paper-stack fold-crease`}
                    whileHover={{ scale: 1.1, rotateY: 15 }}
                    animate={{
                      rotateY: [0, 5, -5, 0],
                    }}
                    transition={{ duration: 6, repeat: Infinity }}
                    onClick={triggerFold}
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-rose-500 text-3xl font-bold font-playfair">
                      {personalInfo.displayChar}
                    </div>
                    <motion.div
                      className="absolute top-2 right-2 w-4 h-4 origami-diamond text-rose-300"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>

                  <motion.h1
                    className={`text-3xl md:text-4xl font-bold mb-4 font-playfair gradient-text ${foldingActive ? "fold-animation folding" : ""}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    {personalInfo.name}
                  </motion.h1>

                  <motion.p
                    className={`text-base md:text-lg ${origamiTheme.textSecondary} mb-6 max-w-2xl mx-auto`}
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
                      className={`px-8 py-4 ${origamiTheme.paperBg} rounded-2xl font-medium flex items-center gap-2 paper-hover ${origamiTheme.paperShadow} paper-texture text-rose-500`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Projects
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                      className={`px-8 py-4 ${origamiTheme.paperBg} rounded-2xl font-medium flex items-center gap-2 paper-hover ${origamiTheme.paperShadow} paper-texture ${origamiTheme.textSecondary}`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download className="w-5 h-5" />
                      Resume
                    </motion.button>
                  </motion.div>
                </motion.div>

                {/* Origami Stats Grid */}
                <motion.div
                  className="grid md:grid-cols-4 gap-8 mt-20"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      className={`${origamiTheme.paperBg} rounded-3xl p-6 text-center paper-hover ${origamiTheme.paperShadow} paper-texture paper-stack fold-crease`}
                      whileHover={{
                        scale: 1.05,
                        y: -10,
                        rotateY: 5,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 + index * 0.1 }}
                    >
                      <motion.div
                        animate={{
                          rotateY: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      >
                        <stat.icon className={`w-8 h-8 mx-auto mb-3 text-${stat.color}-500`} />
                      </motion.div>
                      <div className={`text-3xl font-bold ${origamiTheme.text} mb-2 font-playfair`}>{stat.value}</div>
                      <div className={`text-sm ${origamiTheme.textMuted}`}>{stat.label}</div>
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
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${origamiTheme.text} mb-8 text-center font-playfair gradient-text`}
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
                      className={`${origamiTheme.paperBg} rounded-3xl p-8 ${origamiTheme.paperShadow} paper-hover paper-texture paper-stack fold-crease`}
                    >
                      <p className={`text-lg ${origamiTheme.textSecondary} leading-relaxed mb-6`}>
                        {personalInfo.summary}
                      </p>
                      <p className={`text-lg ${origamiTheme.textSecondary} leading-relaxed mb-6`}>
                        My approach to digital design mirrors the precision and intentionality found in paper folding.
                        With years of experience in creating elegant digital experiences, I believe in the power of
                        simplicity, clean lines, and purposeful interactions.
                      </p>
                      <p className={`${origamiTheme.textSecondary} leading-relaxed`}>
                        When I'm not coding, I explore design principles, study minimalist aesthetics, and find
                        inspiration in the intersection of traditional crafts and modern technology.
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
                        { label: "Minimalism", icon: Triangle, color: "rose" },
                        { label: "Precision", icon: Square, color: "pink" },
                        { label: "Elegance", icon: Hexagon, color: "purple" },
                        { label: "Harmony", icon: Circle, color: "indigo" },
                      ].map((principle, index) => (
                        <motion.div
                          key={principle.label}
                          className={`${origamiTheme.paperBg} rounded-2xl p-6 text-center paper-hover ${origamiTheme.paperShadow} paper-texture paper-stack`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          whileHover={{
                            scale: 1.05,
                            y: -5,
                            rotateY: 10,
                          }}
                        >
                          <motion.div
                            className={`w-16 h-16 mx-auto mb-4 ${origamiTheme.paperBg} rounded-full flex items-center justify-center ${origamiTheme.shadow} paper-texture`}
                            animate={{
                              rotateY: [0, 5, -5, 0],
                              scale: [1, 1.05, 1],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.5,
                            }}
                          >
                            <principle.icon className={`w-8 h-8 text-${principle.color}-500`} />
                          </motion.div>
                          <h3 className={`font-semibold ${origamiTheme.text} text-sm font-playfair`}>{principle.label}</h3>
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
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${origamiTheme.text} mb-8 text-center font-playfair gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Skills & Craft
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      className={`${origamiTheme.paperBg} rounded-3xl p-8 ${origamiTheme.paperShadow} relative overflow-hidden paper-hover paper-texture paper-stack fold-crease`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{
                        scale: 1.02,
                        y: -5,
                        rotateY: 5,
                      }}
                    >
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                          <motion.div
                            className={`w-12 h-12 ${origamiTheme.paperBg} rounded-full flex items-center justify-center ${origamiTheme.shadow} paper-texture`}
                            animate={{
                              rotateY: [0, 10, -10, 0],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: index * 0.3,
                            }}
                          >
                            <skill.icon className={`w-6 h-6 text-${skill.color}-500`} />
                          </motion.div>
                          <div>
                            <h3 className={`font-semibold ${origamiTheme.text} text-lg font-playfair`}>{skill.name}</h3>
                            <span className={`text-sm ${origamiTheme.textMuted}`}>{skill.category}</span>
                          </div>
                        </div>

                        <div className={`w-full h-2 ${origamiTheme.fold} rounded-full mb-4 overflow-hidden`}>
                          <motion.div
                            className={`h-2 rounded-full bg-gradient-to-r from-${skill.color}-400 to-${skill.color}-600 relative`}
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
                          className={`text-sm font-medium ${origamiTheme.text} font-playfair`}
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
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${origamiTheme.text} mb-8 text-center font-playfair gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Featured Work
                </motion.h2>

                <div className="space-y-12">
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      className={`${origamiTheme.paperBg} rounded-3xl p-8 ${origamiTheme.paperShadow} relative overflow-hidden paper-hover paper-texture paper-stack fold-crease`}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.2 }}
                      whileHover={{
                        scale: 1.02,
                        y: -5,
                        rotateY: 2,
                      }}
                    >
                      <div className={`grid lg:grid-cols-2 gap-8 items-center relative z-10`}>
                        <div>
                          <div className="flex items-center gap-4 mb-4">
                            <motion.span
                              className={`px-3 py-1 text-xs font-medium ${origamiTheme.paperBg} rounded-full ${origamiTheme.shadow} paper-texture text-rose-500`}
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: index * 0.5,
                              }}
                            >
                              {project.status}
                            </motion.span>
                            <span className={`text-sm ${origamiTheme.textMuted}`}>{project.year}</span>
                            <span className={`text-sm ${origamiTheme.textMuted}`}>•</span>
                            <span className={`text-sm ${origamiTheme.textMuted}`}>{project.category}</span>
                          </div>

                          <h3 className={`text-xl font-bold ${origamiTheme.text} mb-3 font-playfair`}>{project.title}</h3>
                          <p className={`text-lg ${origamiTheme.textSecondary} mb-6 leading-relaxed`}>{project.description}</p>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag, tagIndex) => (
                              <motion.span
                                key={tag}
                                className={`px-3 py-1 text-sm ${origamiTheme.fold} rounded-full ${origamiTheme.textSecondary}`}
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
                              className={`px-6 py-3 ${origamiTheme.paperBg} rounded-2xl font-medium flex items-center gap-2 paper-hover ${origamiTheme.shadow} paper-texture text-rose-500`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Play className="w-4 h-4" />
                              View Project
                            </motion.button>
                            <motion.button
                              className={`px-6 py-3 ${origamiTheme.paperBg} rounded-2xl font-medium flex items-center gap-2 paper-hover ${origamiTheme.shadow} paper-texture ${origamiTheme.textSecondary}`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Github className="w-4 h-4" />
                              Source
                            </motion.button>
                          </div>
                        </div>

                        <div className="relative">
                          <motion.div
                            className={`w-full h-64 ${origamiTheme.paperBg} rounded-2xl relative overflow-hidden paper-hover ${origamiTheme.paperShadow} paper-texture paper-stack`}
                            whileHover={{ scale: 1.05, rotateY: 10 }}
                          >
                            <motion.div
                              className={`absolute inset-0 ${origamiTheme.fold}`}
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
                                className={`text-rose-500 text-6xl font-bold font-playfair`}
                                animate={{
                                  rotateY: [0, 5, -5, 0],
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

                            {/* Origami fold lines */}
                            {[...Array(3)].map((_, i) => (
                              <motion.div
                                key={i}
                                className={`absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-${origamiTheme.textMuted}/20 to-transparent crease-line`}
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
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${origamiTheme.text} mb-8 text-center font-playfair gradient-text`}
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
                      className={`${origamiTheme.paperBg} rounded-3xl p-8 ${origamiTheme.paperShadow} paper-hover paper-texture paper-stack fold-crease`}
                    >
                      <h3 className={`text-xl font-semibold ${origamiTheme.text} mb-4 font-playfair`}>Get in Touch</h3>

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
                            className="flex items-center gap-4 group paper-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <motion.div
                              className={`w-12 h-12 ${origamiTheme.paperBg} rounded-full flex items-center justify-center ${origamiTheme.shadow} paper-texture group-hover:scale-110 transition-all`}
                              whileHover={{ scale: 1.1 }}
                            >
                              <contact.icon className="w-5 h-5 text-rose-500" />
                            </motion.div>
                            <div>
                              <div className={`text-sm ${origamiTheme.textMuted}`}>{contact.label}</div>
                              <div className={`font-medium ${origamiTheme.text}`}>{contact.value}</div>
                            </div>
                          </motion.a>
                        ))}
                      </div>

                      <div className="flex gap-4 mt-8">
                        {[
                          { icon: Github, href: "#" },
                          { icon: Linkedin, href: "#" },
                          { icon: Mail, href: `mailto:${personalInfo.email}` },
                        ].map((social, index) => (
                          <motion.a
                            key={index}
                            href={social.href}
                            className={`w-12 h-12 ${origamiTheme.paperBg} rounded-full flex items-center justify-center ${origamiTheme.textSecondary} transition-all paper-hover ${origamiTheme.shadow} paper-texture`}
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
                      className={`${origamiTheme.paperBg} rounded-3xl p-8 ${origamiTheme.paperShadow} paper-hover paper-texture paper-stack`}
                    >
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <motion.input
                            type="text"
                            placeholder="Your Name"
                            className={`w-full p-4 ${origamiTheme.paperBg} ${origamiTheme.border} border rounded-xl ${origamiTheme.text} placeholder-${origamiTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all paper-texture`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            whileFocus={{ scale: 1.02 }}
                          />
                          <motion.input
                            type="email"
                            placeholder="your@email.com"
                            className={`w-full p-4 ${origamiTheme.paperBg} ${origamiTheme.border} border rounded-xl ${origamiTheme.text} placeholder-${origamiTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all paper-texture`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                            whileFocus={{ scale: 1.02 }}
                          />
                        </div>

                        <motion.input
                          type="text"
                          placeholder="Project Subject"
                          className={`w-full p-4 ${origamiTheme.paperBg} ${origamiTheme.border} border rounded-xl ${origamiTheme.text} placeholder-${origamiTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all paper-texture`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 }}
                          whileFocus={{ scale: 1.02 }}
                        />

                        <motion.textarea
                          rows={5}
                          placeholder="Tell me about your project..."
                          className={`w-full p-4 ${origamiTheme.paperBg} ${origamiTheme.border} border rounded-xl ${origamiTheme.text} placeholder-${origamiTheme.textMuted} focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all resize-none paper-texture`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.1 }}
                          whileFocus={{ scale: 1.02 }}
                        />

                        <motion.button
                          type="submit"
                          className={`w-full ${origamiTheme.paperBg} text-rose-500 py-4 rounded-xl font-medium flex items-center justify-center gap-2 paper-hover ${origamiTheme.paperShadow} paper-texture`}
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