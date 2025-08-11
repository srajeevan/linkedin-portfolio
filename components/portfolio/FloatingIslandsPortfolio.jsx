"use client"

import React from "react"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { useState, useEffect, useRef } from "react"
import {
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
  Code,
  Palette,
  Zap,
  MapPin,
  Calendar,
  Send,
  Download,
  ExternalLink,
  Star,
  Coffee,
} from "lucide-react"

export default function FloatingIslandsPortfolio({ portfolioData }) {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()

  // Parallax transforms for different layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -600])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 360])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -180])

  // Mouse tracking for floating effects
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { damping: 25, stiffness: 700 }
  const mouseXSpring = useSpring(mouseX, springConfig)
  const mouseYSpring = useSpring(mouseY, springConfig)

  // Detect if in preview (customize) mode
  const isPreview = typeof window !== 'undefined' && window.self !== window.top;

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const x = (e.clientX - rect.left - rect.width / 2) / 20
      const y = (e.clientY - rect.top - rect.height / 2) / 20
      mouseX.set(x)
      mouseY.set(y)
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
  }

  // Extract and categorize skills intelligently
  const categorizeSkills = (skills) => {
    if (!skills || skills.length === 0) return [];
    
    const categories = {
      "Frontend & UI": [],
      "Backend & Data": [],
      "DevOps & Tools": [],
      "Design & Creative": [],
      "Other": []
    };

    skills.forEach(skill => {
      const skillLower = skill.toLowerCase();
      
      if (skillLower.includes('react') || skillLower.includes('vue') || skillLower.includes('angular') || 
          skillLower.includes('html') || skillLower.includes('css') || skillLower.includes('javascript') ||
          skillLower.includes('typescript') || skillLower.includes('ui') || skillLower.includes('frontend')) {
        categories["Frontend & UI"].push(skill);
      } else if (skillLower.includes('node') || skillLower.includes('python') || skillLower.includes('java') ||
                 skillLower.includes('sql') || skillLower.includes('database') || skillLower.includes('api') ||
                 skillLower.includes('backend') || skillLower.includes('server')) {
        categories["Backend & Data"].push(skill);
      } else if (skillLower.includes('docker') || skillLower.includes('kubernetes') || skillLower.includes('aws') ||
                 skillLower.includes('git') || skillLower.includes('ci/cd') || skillLower.includes('devops') ||
                 skillLower.includes('linux') || skillLower.includes('nginx')) {
        categories["DevOps & Tools"].push(skill);
      } else if (skillLower.includes('figma') || skillLower.includes('photoshop') || skillLower.includes('illustrator') ||
                 skillLower.includes('design') || skillLower.includes('ux') || skillLower.includes('creative') ||
                 skillLower.includes('wireframe') || skillLower.includes('prototype')) {
        categories["Design & Creative"].push(skill);
      } else {
        categories["Other"].push(skill);
      }
    });

    // Remove empty categories and return as array
    return Object.entries(categories)
      .filter(([_, skills]) => skills.length > 0)
      .map(([category, skills]) => ({ category, skills }));
  };

  // Theme configuration
  const theme = {
    bg: isDarkMode ? "bg-slate-900" : "bg-gray-50",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-slate-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-slate-400" : "text-gray-500",
    glass: isDarkMode
      ? "bg-slate-800/30 backdrop-blur-xl border-slate-700/50"
      : "bg-white/30 backdrop-blur-xl border-white/50",
    glassHover: isDarkMode
      ? "hover:bg-slate-800/50 hover:border-slate-600/50"
      : "hover:bg-white/50 hover:border-white/70",
    accent: "from-violet-500 to-purple-600",
    accentSecondary: "from-emerald-500 to-teal-600",
    shadow: isDarkMode ? "shadow-2xl shadow-black/50" : "shadow-2xl shadow-gray-900/10",
  }

  // Extract data from portfolioData
  const name = portfolioData?.name || "Your Name";
  const title = portfolioData?.title || portfolioData?.headline || "Full-Stack Developer";
  const email = portfolioData?.email || "your.email@example.com";
  const location = portfolioData?.location || "Your Location";
  const summary = portfolioData?.summary || portfolioData?.about || "";
  const experience = portfolioData?.experience || [];
  const skills = portfolioData?.skills || [];
  const projects = portfolioData?.projects || [];
  const education = portfolioData?.education || [];
  const certifications = portfolioData?.certifications || [];
  const awards = portfolioData?.awards || [];
  const languages = portfolioData?.languages || [];
  const interests = portfolioData?.interests || [];
  const contact = portfolioData?.contact || {};

  // Categorize skills
  const categorizedSkills = categorizeSkills(skills);

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      if (!isPreview) {
        localStorage.setItem("theme", (!prev).toString())
      }
      return !prev;
    });
  }

  // Load theme and initialize
  useEffect(() => {
    if (isPreview) {
      setIsDarkMode(false); // Always start in light mode in preview
    } else {
      const savedTheme = localStorage.getItem("theme")
      if (savedTheme) {
        setIsDarkMode(savedTheme === "true")
      } else {
        setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches)
      }
    }

    // Add custom styles
    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
      
      .floating-islands-portfolio * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      .floating-islands-portfolio {
        font-family: 'Inter', sans-serif;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        overflow-x: hidden;
      }

      .floating-islands-portfolio .font-mono {
        font-family: 'JetBrains Mono', monospace;
      }

      /* Custom scrollbar */
      .floating-islands-portfolio ::-webkit-scrollbar {
        width: 8px;
      }

      .floating-islands-portfolio ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#1e293b" : "#f1f5f9"};
      }

      .floating-islands-portfolio ::-webkit-scrollbar-thumb {
        background: ${isDarkMode ? "#64748b" : "#94a3b8"};
        border-radius: 4px;
      }

      .floating-islands-portfolio ::-webkit-scrollbar-thumb:hover {
        background: ${isDarkMode ? "#475569" : "#64748b"};
      }

      /* Smooth transitions */
      .floating-islands-portfolio .theme-transition {
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Glassmorphism utilities */
      .floating-islands-portfolio .glass-effect {
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
      }

      /* Floating animation */
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }

      .floating-islands-portfolio .float-animation {
        animation: float 6s ease-in-out infinite;
      }

      /* Gradient animation */
      @keyframes gradient-shift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }

      .floating-islands-portfolio .animate-gradient {
        background-size: 200% 200%;
        animation: gradient-shift 8s ease infinite;
      }

      /* Ensure toggle button always stays visible at the top */
      .floating-islands-portfolio .fixed {
        position: fixed !important;
        z-index: 99999 !important;
      }

      /* Prevent any overflow issues that might hide the toggle */
      .floating-islands-portfolio {
        overflow-x: hidden !important;
      }

      /* Ensure the toggle button container is always visible */
      .floating-islands-portfolio .fixed.top-0 {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        z-index: 99999 !important;
        pointer-events: none !important;
      }

      /* Make sure the button itself is clickable */
      .floating-islands-portfolio .pointer-events-auto {
        pointer-events: auto !important;
      }
    `
    document.head.appendChild(style)
    setIsLoaded(true)

    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }
    }
  }, [isDarkMode, isPreview])

  if (!isLoaded) {
    return (
      <div className={`floating-islands-portfolio min-h-screen ${theme.bg} flex items-center justify-center theme-transition`}>
        <motion.div
          className="flex space-x-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`w-4 h-4 rounded-full ${isDarkMode ? "bg-slate-600" : "bg-gray-400"}`}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`floating-islands-portfolio min-h-screen ${theme.bg} ${theme.text} theme-transition relative overflow-hidden`}
      onMouseMove={handleMouseMove}
    >
      {/* Fixed Theme Toggle - Always visible at top */}
      <div className="fixed top-0 left-0 right-0 z-[99999] pointer-events-none">
        <div className="flex justify-end p-4">
          <motion.button
            onClick={toggleTheme}
            className={`w-14 h-14 ${theme.glass} glass-effect rounded-full border ${theme.glassHover} flex items-center justify-center theme-transition shadow-lg pointer-events-auto`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <motion.div animate={{ rotate: isDarkMode ? 180 : 0 }} transition={{ duration: 0.5, type: "spring" }}>
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </motion.div>
          </motion.button>
        </div>
      </div>
        {/* Floating Background Elements */}
        <div className="fixed inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-violet-500/10 to-purple-600/10 rounded-full blur-3xl"
            style={{ y: y1, rotate: rotate1 }}
          />
          <motion.div
            className="absolute bottom-40 right-32 w-96 h-96 bg-gradient-to-r from-emerald-500/10 to-teal-600/10 rounded-full blur-3xl"
            style={{ y: y2, rotate: rotate2 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-r from-orange-500/10 to-red-600/10 rounded-full blur-2xl"
            style={{ y: y3 }}
          />
        </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section - Floating Island */}
        <section className="min-h-screen flex items-center justify-center px-8">
          <motion.div
            className="max-w-6xl mx-auto text-center"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 100 }}
          >
            {/* Floating Profile Card */}
            <motion.div
              className={`${theme.glass} glass-effect border rounded-3xl p-8 mb-12 ${theme.shadow} float-animation`}
              style={{
                x: mouseXSpring,
                y: mouseYSpring,
              }}
            >
              <motion.div
                className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full relative overflow-hidden"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
                <div className="absolute bottom-4 right-4 text-white/80 text-sm font-mono">
                  {name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
              </motion.div>

              <motion.h1
                className={`text-5xl md:text-7xl font-bold mb-4 ${theme.text}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {name.split(' ')[0]}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-600 animate-gradient">
                  {name.split(' ').slice(1).join(' ')}
                </span>
              </motion.h1>

              <motion.p
                className={`text-xl md:text-2xl ${theme.textSecondary} mb-6 font-mono`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                {"<"} {title} {"/>"}
              </motion.p>

              <motion.div
                className="flex justify-center gap-6 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                {[
                  { icon: Github, href: contact.github || "#", color: "hover:text-violet-500" },
                  { icon: Linkedin, href: contact.linkedin || "#", color: "hover:text-emerald-500" },
                  { icon: Mail, href: `mailto:${email}`, color: "hover:text-orange-500" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`w-12 h-12 ${theme.glass} glass-effect border rounded-full flex items-center justify-center ${theme.glassHover} ${social.color} transition-colors`}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>

              <motion.div
                className="flex items-center justify-center gap-3 text-sm font-mono"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <motion.div
                  className="w-3 h-3 bg-emerald-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
                <span className={theme.textMuted}>Available for new opportunities</span>
              </motion.div>
            </motion.div>

            {/* Floating Stats */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { label: "Projects Completed", value: `${projects.length}+`, icon: Star },
                { label: "Years Experience", value: `${experience.length}+`, icon: Calendar },
                { label: "Skills Mastered", value: `${skills.length}+`, icon: Coffee },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={`${theme.glass} glass-effect border rounded-2xl p-6 ${theme.shadow} float-animation`}
                  style={{
                    x: mouseXSpring,
                    y: mouseYSpring,
                    animationDelay: `${index * 0.5}s`,
                  }}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.2, duration: 0.8 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                  >
                    <stat.icon
                      className={`w-8 h-8 mx-auto mb-3 ${index === 0 ? "text-violet-500" : index === 1 ? "text-emerald-500" : "text-orange-500"}`}
                    />
                  </motion.div>
                  <div className={`text-3xl font-bold ${theme.text} mb-2`}>{stat.value}</div>
                  <div className={`text-sm ${theme.textMuted}`}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Summary Section - Only show if summary exists */}
        {summary && (
          <section className="py-20 px-8">
            <div className="max-w-4xl mx-auto">
              <motion.div
                className={`${theme.glass} glass-effect border rounded-3xl p-8 md:p-12 ${theme.shadow} float-animation`}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.h2
                  className={`text-3xl md:text-4xl font-bold text-center mb-8 ${theme.text}`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  Professional Summary
                </motion.h2>
                <motion.p
                  className={`text-lg md:text-xl leading-relaxed ${theme.textSecondary} text-center max-w-3xl mx-auto`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  {summary}
                </motion.p>
              </motion.div>
            </div>
          </section>
        )}

        {/* Skills Section - Floating Islands */}
        {categorizedSkills.length > 0 && (
          <section className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
              <motion.h2
                className={`text-4xl md:text-5xl font-bold text-center mb-16 ${theme.text}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Skills & Expertise
              </motion.h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categorizedSkills.map((category, index) => (
                  <motion.div
                    key={category.category}
                    className={`${theme.glass} glass-effect border rounded-2xl p-8 ${theme.shadow} float-animation`}
                    style={{
                      x: mouseXSpring,
                      y: mouseYSpring,
                      animationDelay: `${index * 0.7}s`,
                    }}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -10 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.3 }}
                    >
                      <Code className={`w-12 h-12 ${index === 0 ? "text-violet-500" : index === 1 ? "text-emerald-500" : index === 2 ? "text-orange-500" : index === 3 ? "text-pink-500" : "text-blue-500"} mb-4`} />
                    </motion.div>
                    <h3 className={`text-xl font-semibold ${theme.text} mb-4`}>{category.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className={`px-3 py-1 ${theme.glass} glass-effect border rounded-full text-sm ${theme.text}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Experience Section - Floating Islands */}
        {experience.length > 0 && (
          <section className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
              <motion.h2
                className={`text-4xl md:text-5xl font-bold text-center mb-16 ${theme.text}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Selected Projects
              </motion.h2>

              <div className="space-y-16">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    className={`${theme.glass} glass-effect border rounded-3xl overflow-hidden ${theme.shadow} group`}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, y: -10 }}
                  >
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="p-8 md:p-12">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`text-sm ${theme.textMuted} font-mono`}>{exp.duration || "2024"}</span>
                          <div className={`w-1 h-1 ${theme.textMuted} rounded-full`} />
                          <span className={`text-sm ${theme.textMuted} font-mono`}>{exp.company || "Company"}</span>
                        </div>

                        <h3
                          className={`text-3xl font-bold ${theme.text} mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-500 group-hover:to-purple-600 transition-all`}
                        >
                          {exp.title || "Project Title"}
                        </h3>

                        <p className={`${theme.textSecondary} text-lg leading-relaxed mb-6`}>
                          {exp.description || "Project description goes here."}
                        </p>

                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <div className="mb-8">
                            <h4 className={`text-lg font-semibold ${theme.text} mb-3`}>Key Responsibilities:</h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, respIndex) => (
                                <li key={respIndex} className={`flex items-start gap-2 ${theme.textSecondary}`}>
                                  <span className="text-violet-500 mt-2">•</span>
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <motion.button
                          className={`flex items-center gap-2 ${theme.text} font-medium group-hover:gap-4 transition-all`}
                          whileHover={{ x: 10 }}
                        >
                          View Details
                          <ExternalLink className="w-5 h-5" />
                        </motion.button>
                      </div>

                      <div className="relative">
                        <motion.div
                          className={`aspect-square md:aspect-auto md:h-full bg-gradient-to-br from-violet-500 to-purple-600 relative overflow-hidden`}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.4 }}
                        >
                          <motion.div
                            className="absolute inset-0 bg-white/10"
                            animate={{
                              opacity: [0, 0.3, 0],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: index * 0.5,
                            }}
                          />
                          <div className="absolute bottom-6 right-6 text-white/80 text-sm font-mono">Project Preview</div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Education Section - Only show if education exists */}
        {education.length > 0 && (
          <section className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
              <motion.h2
                className={`text-4xl md:text-5xl font-bold text-center mb-16 ${theme.text}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Education & Learning
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className={`${theme.glass} glass-effect border rounded-2xl p-8 ${theme.shadow} float-animation`}
                    style={{
                      animationDelay: `${index * 0.3}s`,
                    }}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${theme.glass} glass-effect border rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Calendar className={`w-6 h-6 ${theme.textSecondary}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-xl font-semibold ${theme.text} mb-2`}>{edu.institution}</h3>
                        <p className={`text-lg ${theme.textSecondary} mb-3`}>{edu.degree}</p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`text-sm ${theme.textMuted} font-mono`}>
                            {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate ? new Date(edu.endDate).getFullYear() : 'Present'}
                          </span>
                        </div>
                        {edu.description && (
                          <p className={`text-sm ${theme.textSecondary} leading-relaxed`}>{edu.description}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Certifications Section - Only show if certifications exist */}
        {certifications.length > 0 && (
          <section className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
              <motion.h2
                className={`text-4xl md:text-5xl font-bold text-center mb-16 ${theme.text}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Certifications & Achievements
              </motion.h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    className={`${theme.glass} glass-effect border rounded-xl p-6 ${theme.shadow} float-animation`}
                    style={{
                      animationDelay: `${index * 0.2}s`,
                    }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="text-center">
                      <div className={`w-12 h-12 ${theme.glass} glass-effect border rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <Star className={`w-6 h-6 ${theme.textSecondary}`} />
                      </div>
                      <h3 className={`text-lg font-semibold ${theme.text} mb-2`}>{cert.name}</h3>
                      <p className={`text-sm ${theme.textSecondary} mb-2`}>{cert.issuer}</p>
                      {cert.date && (
                        <p className={`text-xs ${theme.textMuted} font-mono`}>
                          {new Date(cert.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Awards Section - Only show if awards exist */}
        {awards.length > 0 && (
          <section className="py-20 px-8">
            <div className="max-w-4xl mx-auto">
              <motion.h2
                className={`text-4xl md:text-5xl font-bold text-center mb-16 ${theme.text}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Awards & Recognition
              </motion.h2>

              <div className="space-y-6">
                {awards.map((award, index) => (
                  <motion.div
                    key={index}
                    className={`${theme.glass} glass-effect border rounded-2xl p-6 ${theme.shadow} float-animation`}
                    style={{
                      animationDelay: `${index * 0.3}s`,
                    }}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, x: 10 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${theme.glass} glass-effect border rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Star className={`w-6 h-6 text-amber-500`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-xl font-semibold ${theme.text} mb-1`}>{award.name}</h3>
                        <p className={`text-sm ${theme.textSecondary} mb-2`}>{award.issuer}</p>
                        {award.date && (
                          <p className={`text-xs ${theme.textMuted} font-mono mb-2`}>
                            {new Date(award.date).toLocaleDateString()}
                          </p>
                        )}
                        {award.description && (
                          <p className={`text-sm ${theme.textSecondary} leading-relaxed`}>{award.description}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Languages & Interests Section - Only show if they exist */}
        {(languages.length > 0 || interests.length > 0) && (
          <section className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
              <motion.h2
                className={`text-4xl md:text-5xl font-bold text-center mb-16 ${theme.text}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Languages & Interests
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-12">
                {/* Languages */}
                {languages.length > 0 && (
                  <motion.div
                    className={`${theme.glass} glass-effect border rounded-2xl p-8 ${theme.shadow} float-animation`}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <h3 className={`text-2xl font-semibold ${theme.text} mb-6 flex items-center gap-3`}>
                      <MapPin className="w-6 h-6 text-violet-500" />
                      Languages
                    </h3>
                    <div className="space-y-4">
                      {languages.map((lang, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center justify-between"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          viewport={{ once: true }}
                        >
                          <span className={`font-medium ${theme.text}`}>{lang.name}</span>
                          <span className={`text-sm ${theme.textSecondary} font-mono`}>{lang.proficiency}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Interests */}
                {interests.length > 0 && (
                  <motion.div
                    className={`${theme.glass} glass-effect border rounded-2xl p-8 ${theme.shadow} float-animation`}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <h3 className={`text-2xl font-semibold ${theme.text} mb-6 flex items-center gap-3`}>
                      <Coffee className="w-6 h-6 text-emerald-500" />
                      Interests & Hobbies
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {interests.map((interest, index) => (
                        <motion.span
                          key={index}
                          className={`px-4 py-2 ${theme.glass} glass-effect border rounded-full text-sm ${theme.text}`}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {interest}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Contact Section - Floating Island */}
        <section className="py-20 px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className={`${theme.glass} glass-effect border rounded-3xl p-8 md:p-12 ${theme.shadow} float-animation`}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className={`text-4xl md:text-5xl font-bold ${theme.text} mb-4`}>Let's Connect</h2>
                <p className={`text-xl ${theme.textSecondary} font-mono`}>
                  Ready to bring your ideas to life? Let's create something amazing together.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className={`text-2xl font-semibold ${theme.text} mb-6`}>Get in Touch</h3>
                  <div className="space-y-6">
                    {[
                      { icon: Mail, label: "Email", value: email },
                      { icon: MapPin, label: "Location", value: location },
                      { icon: Calendar, label: "Availability", value: "Open for projects" },
                    ].map((contact, index) => (
                      <motion.div
                        key={contact.label}
                        className="flex items-center gap-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                      >
                        <div
                          className={`w-12 h-12 ${theme.glass} glass-effect border rounded-full flex items-center justify-center`}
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
                </div>

                <div>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className={`w-full p-4 ${theme.glass} glass-effect border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors`}
                      />
                      <input
                        type="email"
                        placeholder="your@email.com"
                        className={`w-full p-4 ${theme.glass} glass-effect border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors`}
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Project Subject"
                      className={`w-full p-4 ${theme.glass} glass-effect border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors`}
                    />

                    <textarea
                      rows={5}
                      placeholder="Tell me about your project..."
                      className={`w-full p-4 ${theme.glass} glass-effect border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:border-violet-500 transition-colors resize-none`}
                    />

                    <motion.button
                      type="submit"
                      className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Send Message
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-8">
          <motion.div
            className="max-w-6xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className={`${theme.glass} glass-effect border rounded-2xl p-6`}>
              <p className={`${theme.textMuted} font-mono`}>
                © 2024 {name}. Crafted with{" "}
                <motion.span
                  className="text-red-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                >
                  ♥
                </motion.span>{" "}
                and lots of coffee.
              </p>
            </div>
          </motion.div>
        </footer>
      </div>
    </div>
  )
} 