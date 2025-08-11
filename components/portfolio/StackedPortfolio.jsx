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
  ChevronDown,
  Layers,
  RotateCcw,
} from "lucide-react"

export default function StackedPortfolio({ portfolioData = {} }) {
  // All hooks called unconditionally at the top level
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeCard, setActiveCard] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)
  const [enhancedData, setEnhancedData] = useState(portfolioData)

  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Transform values - always called
  const rotateX = useTransform(mouseY, [-300, 300], [10, -10])
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10])

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      mouseX.set(x)
      mouseY.set(y)
    }
  }

  // Theme configuration
  const theme = {
    bg: isDarkMode ? "bg-gray-950" : "bg-gray-50",
    cardBg: isDarkMode ? "bg-gray-900" : "bg-white",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    border: isDarkMode ? "border-gray-800" : "border-gray-200",
    accent: "from-indigo-500 via-purple-500 to-pink-500",
    accentSecondary: "from-teal-400 via-cyan-500 to-blue-500",
    shadow: isDarkMode ? "shadow-2xl shadow-black/40" : "shadow-2xl shadow-gray-900/20",
    cardShadow: isDarkMode ? "shadow-xl shadow-black/30" : "shadow-xl shadow-gray-900/15",
    stackShadow: isDarkMode ? "shadow-lg shadow-black/20" : "shadow-lg shadow-gray-900/10",
  }

  // Use enhanced data if available, fallback to original
  const activeData = enhancedData.name ? enhancedData : portfolioData;
  
  // Extract portfolio data with fallbacks
  const name = activeData.name || "Alex Kim"
  const headline = activeData.headline || "Creative Developer crafting layered digital experiences with depth, dimension, and innovative interaction design"
  const summary = activeData.summary || "I'm a creative developer who specializes in building layered, depth-rich digital experiences. My passion lies in creating interfaces that feel dimensional and alive, using advanced animation techniques and innovative interaction patterns."
  const email = activeData.email || "alex.kim@email.com"
  const location = activeData.location || "Seattle, WA"
  const linkedin = activeData.linkedin || "#"
  const github = activeData.github || "#"

  // Enhanced AI-inspired skills categorization
  const categorizeSkillsIntelligently = (skillsArray) => {
    const categories = {
      'Core Technologies': {
        keywords: ['javascript', 'typescript', 'python', 'java', 'c#', 'c++', 'go', 'rust', 'php', 'ruby', 'swift', 'kotlin', 'scala', 'r', 'matlab'],
        icon: Code,
        color: 'from-blue-500 to-indigo-600',
        skills: []
      },
      'Frontend Mastery': {
        keywords: ['react', 'vue', 'angular', 'svelte', 'html', 'css', 'sass', 'scss', 'tailwind', 'bootstrap', 'jquery', 'next.js', 'nuxt', 'gatsby', 'webpack', 'vite'],
        icon: Palette,
        color: 'from-purple-500 to-pink-600',
        skills: []
      },
      'Backend Systems': {
        keywords: ['node', 'express', 'django', 'flask', 'spring', 'rails', 'laravel', 'asp.net', 'fastapi', 'graphql', 'rest', 'api', 'microservices'],
        icon: Zap,
        color: 'from-green-500 to-teal-600',
        skills: []
      },
      'Cloud & DevOps': {
        keywords: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'gitlab', 'github actions', 'terraform', 'ansible', 'linux', 'ubuntu', 'nginx', 'apache'],
        icon: Layers,
        color: 'from-orange-500 to-red-600',
        skills: []
      },
      'Data & Analytics': {
        keywords: ['sql', 'nosql', 'mongodb', 'postgres', 'mysql', 'redis', 'elasticsearch', 'pandas', 'numpy', 'tableau', 'power bi', 'spark', 'hadoop', 'etl'],
        icon: Eye,
        color: 'from-cyan-500 to-blue-600',
        skills: []
      },
      'AI & Machine Learning': {
        keywords: ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit', 'keras', 'nlp', 'computer vision', 'ai', 'neural networks', 'opencv'],
        icon: Sparkles,
        color: 'from-pink-500 to-rose-600',
        skills: []
      },
      'Mobile Development': {
        keywords: ['react native', 'flutter', 'ios', 'android', 'swift', 'kotlin', 'xamarin', 'cordova', 'ionic', 'pwa'],
        icon: User,
        color: 'from-indigo-500 to-purple-600',
        skills: []
      },
      'Quality & Testing': {
        keywords: ['jest', 'mocha', 'chai', 'cypress', 'selenium', 'testing', 'unit test', 'integration', 'e2e', 'tdd', 'bdd'],
        icon: Award,
        color: 'from-emerald-500 to-green-600',
        skills: []
      },
      'Design & UX': {
        keywords: ['figma', 'sketch', 'adobe', 'photoshop', 'illustrator', 'ui', 'ux', 'design', 'wireframe', 'prototype', 'user experience'],
        icon: Heart,
        color: 'from-rose-500 to-pink-600',
        skills: []
      },
      'Other': {
        keywords: [],
        icon: Code,
        color: 'from-gray-500 to-slate-600',
        skills: []
      }
    };

    // Categorize each skill
    const rawSkills = skillsArray || [];
    rawSkills.forEach(skill => {
      const skillName = typeof skill === 'string' ? skill : skill.name || '';
      const skillLower = skillName.toLowerCase();
      let categorized = false;

      // Check each category (except 'Other')
      for (const [categoryName, categoryData] of Object.entries(categories)) {
        if (categoryName === 'Other') continue;
        
        if (categoryData.keywords.some(keyword => skillLower.includes(keyword))) {
          categoryData.skills.push({
            name: skillName,
            level: skill.level || Math.floor(Math.random() * 20) + 75, // Random level between 75-95 if not provided
            category: categoryName
          });
          categorized = true;
          break;
        }
      }

      // If not categorized, add to 'Other'
      if (!categorized) {
        categories['Other'].skills.push({
          name: skillName,
          level: skill.level || Math.floor(Math.random() * 20) + 75,
          category: 'Other'
        });
      }
    });

    // Return only categories that have skills
    return Object.entries(categories)
      .filter(([_, categoryData]) => categoryData.skills.length > 0)
      .map(([categoryName, categoryData]) => ({
        name: categoryName,
        skills: categoryData.skills,
        icon: categoryData.icon,
        color: categoryData.color
      }));
  };

  // Process skills from portfolio data
  const categorizedSkills = categorizeSkillsIntelligently(activeData.skills || [])

  // Enhanced projects extraction - only real projects, no placeholders
  const extractProjects = (portfolioData) => {
    const rawProjects = portfolioData.projects || [];
    
    if (rawProjects.length === 0) {
      return [];
    }

    const gradients = [
      "from-indigo-500 to-purple-600",
      "from-teal-500 to-cyan-600", 
      "from-orange-500 to-red-600",
      "from-pink-500 to-rose-600",
      "from-emerald-500 to-green-600"
    ];

    return rawProjects.map((project, index) => ({
      id: index + 1,
      title: project.title || `Project ${index + 1}`,
      category: project.category || "Project",
      year: project.year || new Date().getFullYear().toString(),
      description: project.description || "An innovative project showcasing technical expertise and creative problem-solving.",
      tags: project.technologies || [],
      gradient: gradients[index % gradients.length],
      status: project.status || "Live",
      url: project.url
    }));
  };

  const projects = extractProjects(activeData)

  // Enhanced experience-based stats
  const calculateStats = (portfolioData) => {
    const experience = portfolioData.experience || [];
    const projects = portfolioData.projects || [];
    const certifications = portfolioData.certifications || [];
    const awards = portfolioData.awards || [];

    // Calculate years of experience
    let totalYears = 0;
    experience.forEach(exp => {
      if (exp.startDate) {
        const start = new Date(exp.startDate);
        const end = exp.endDate ? new Date(exp.endDate) : new Date();
        const years = (end - start) / (1000 * 60 * 60 * 24 * 365);
        totalYears += years;
      }
    });

    return [
      { label: "Projects", value: `${Math.max(projects.length, 3)}+`, icon: Star },
      { label: "Experience", value: `${Math.max(Math.floor(totalYears), 2)}Y`, icon: Calendar },
      { label: "Skills", value: `${Math.max((portfolioData.skills || []).length, 15)}+`, icon: Heart },
      { label: "Certifications", value: `${Math.max(certifications.length + awards.length, 2)}`, icon: Award },
    ];
  };

  const stats = calculateStats(activeData)

  const cards = [
    {
      id: 0,
      title: "Welcome",
      subtitle: "Creative Developer",
      icon: User,
      color: "from-indigo-500 to-purple-600",
      content: "home",
    },
    {
      id: 1,
      title: "About Me",
      subtitle: "My Story",
      icon: Heart,
      color: "from-purple-500 to-pink-600",
      content: "about",
    },
    {
      id: 2,
      title: "Skills",
      subtitle: "What I Do",
      icon: Code,
      color: "from-teal-500 to-cyan-600",
      content: "skills",
    },
    {
      id: 3,
      title: "Projects",
      subtitle: "My Work",
      icon: Briefcase,
      color: "from-orange-500 to-red-600",
      content: "projects",
    },
    {
      id: 4,
      title: "Contact",
      subtitle: "Let's Talk",
      icon: MessageCircle,
      color: "from-emerald-500 to-teal-600",
      content: "contact",
    },
  ]


  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    localStorage.setItem("stacked-theme", (!isDarkMode).toString())
  }

  const nextCard = () => {
    setActiveCard((prev) => (prev + 1) % cards.length)
  }

  const prevCard = () => {
    setActiveCard((prev) => (prev - 1 + cards.length) % cards.length)
  }

  // AI Enhancement Effect - temporarily disabled to fix server errors
  useEffect(() => {
    // Temporarily use original data without AI enhancement
    setEnhancedData(portfolioData);
  }, [portfolioData]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("stacked-theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    } else {
      setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches)
    }

    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');
      
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      body {
        font-family: 'Inter', sans-serif;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        overflow-x: hidden;
      }

      .font-poppins {
        font-family: 'Poppins', sans-serif;
      }

      ::-webkit-scrollbar {
        width: 6px;
      }

      ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#111827" : "#f9fafb"};
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899);
        border-radius: 3px;
      }

      .theme-transition {
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Card stack effects */
      .card-stack {
        transform-style: preserve-3d;
        perspective: 1000px;
      }

      .card-layer {
        transform-style: preserve-3d;
        backface-visibility: hidden;
      }

      /* Depth shadows */
      .depth-1 { transform: translateZ(10px); }
      .depth-2 { transform: translateZ(20px); }
      .depth-3 { transform: translateZ(30px); }
      .depth-4 { transform: translateZ(40px); }
      .depth-5 { transform: translateZ(50px); }

      /* Stacking animations */
      @keyframes stack-in {
        from {
          transform: translateY(100px) rotateX(-15deg);
          opacity: 0;
        }
        to {
          transform: translateY(0) rotateX(0deg);
          opacity: 1;
        }
      }

      @keyframes stack-out {
        from {
          transform: translateY(0) rotateX(0deg);
          opacity: 1;
        }
        to {
          transform: translateY(-100px) rotateX(15deg);
          opacity: 0;
        }
      }

      .stack-in {
        animation: stack-in 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }

      .stack-out {
        animation: stack-out 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }

      /* Flip animations */
      @keyframes flip-in {
        from {
          transform: rotateY(-90deg);
          opacity: 0;
        }
        to {
          transform: rotateY(0deg);
          opacity: 1;
        }
      }

      .flip-in {
        animation: flip-in 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }

      /* Gradient text */
      .gradient-text {
        background: linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* Layered hover effects */
      .layer-hover {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .layer-hover:hover {
        transform: translateY(-8px) translateZ(20px);
      }

      /* Depth blur */
      .depth-blur {
        filter: blur(0px);
        transition: filter 0.3s ease;
      }

      .depth-blur.blurred {
        filter: blur(2px);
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
      <div className={`min-h-[300px] ${theme.bg} flex items-center justify-center theme-transition`}>
        <div className="relative">
          <motion.div
            className={`w-16 h-16 ${theme.cardBg} rounded-xl ${theme.cardShadow} flex items-center justify-center`}
            animate={{ rotateY: [0, 180, 360] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <Layers className={`w-8 h-8 ${theme.text}`} />
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-full ${theme.bg} ${theme.text} theme-transition relative overflow-hidden w-full`}
      onMouseMove={handleMouseMove}
    >
      {/* Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-10 left-10 w-48 h-48 bg-gradient-to-r ${theme.accent} rounded-full opacity-5 blur-3xl`}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className={`absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r ${theme.accentSecondary} rounded-full opacity-5 blur-3xl`}
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY }}
        />
      </div>

      {/* Theme Toggle */}
      <motion.button
        onClick={toggleTheme}
        className={`absolute top-4 right-4 z-50 w-12 h-12 ${theme.cardBg} ${theme.border} border rounded-xl flex items-center justify-center ${theme.cardShadow} layer-hover`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        style={{ rotateX, rotateY }}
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

      {/* Card Stack Navigation */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-40 space-y-2">
        {cards.map((card, index) => (
          <motion.button
            key={card.id}
            onClick={() => setActiveCard(index)}
            className={`w-8 h-8 ${theme.cardBg} ${theme.border} border rounded-lg flex items-center justify-center transition-all layer-hover ${
              activeCard === index ? `bg-gradient-to-r ${card.color} text-white` : theme.textMuted
            }`}
            style={{
              transform: `translateZ(${(cards.length - index) * 5}px)`,
              zIndex: cards.length - index,
            }}
            whileHover={{ scale: 1.1, x: 8 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <card.icon className="w-4 h-4" />
          </motion.button>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-40 flex items-center gap-2">
        <motion.button
          onClick={prevCard}
          className={`w-8 h-8 ${theme.cardBg} ${theme.border} border rounded-full flex items-center justify-center ${theme.cardShadow} layer-hover`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <RotateCcw className={`w-4 h-4 ${theme.text}`} />
        </motion.button>

        <div className={`px-3 py-1 ${theme.cardBg} ${theme.border} border rounded-full ${theme.cardShadow}`}>
          <span className={`text-sm font-medium ${theme.text}`}>
            {activeCard + 1} / {cards.length}
          </span>
        </div>

        <motion.button
          onClick={nextCard}
          className={`w-8 h-8 ${theme.cardBg} ${theme.border} border rounded-full flex items-center justify-center ${theme.cardShadow} layer-hover`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <ChevronDown className={`w-4 h-4 ${theme.text} rotate-90`} />
        </motion.button>
      </div>

      {/* Main Card Stack */}
      <div className="min-h-[400px] flex items-center justify-center p-4">
        <div className="relative w-full max-w-6xl mx-auto card-stack">
          <AnimatePresence mode="wait">
            {/* Home Card */}
            {activeCard === 0 && (
              <motion.div
                key="home"
                className={`${theme.cardBg} ${theme.border} border rounded-3xl p-12 ${theme.shadow} card-layer`}
                initial={{ opacity: 0, rotateY: -90, z: -100 }}
                animate={{ opacity: 1, rotateY: 0, z: 0 }}
                exit={{ opacity: 0, rotateY: 90, z: -100 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ rotateX, rotateY }}
              >
                <div className="text-center">
                  <motion.div
                    className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-br ${cards[0].color} rounded-2xl relative overflow-hidden`}
                    whileHover={{ scale: 1.1, rotateY: 15 }}
                    animate={{ rotateZ: [0, 2, -2, 0] }}
                    transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <motion.div className="absolute inset-2 bg-gradient-to-br from-white/30 to-transparent rounded-xl" />
                    <div className="absolute inset-0 flex items-center justify-center text-white text-3xl font-bold font-poppins">
                      {name.split(' ').map(n => n[0]).join('').toUpperCase() || "AK"}
                    </div>
                  </motion.div>

                  <motion.h1
                    className={`text-3xl md:text-4xl font-bold mb-4 font-poppins gradient-text`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  >
                    {name}
                  </motion.h1>

                  <motion.p
                    className={`text-base md:text-lg ${theme.textSecondary} mb-6 max-w-2xl mx-auto`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                    {headline}
                  </motion.p>

                  <motion.div
                    className="flex flex-wrap items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                  >
                    <motion.button
                      onClick={() => setActiveCard(3)}
                      className={`px-8 py-4 bg-gradient-to-r ${cards[0].color} text-white rounded-xl font-medium flex items-center gap-2 layer-hover ${theme.cardShadow}`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Projects
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                      className={`px-8 py-4 ${theme.cardBg} ${theme.border} border rounded-xl font-medium flex items-center gap-2 layer-hover`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download className="w-5 h-5" />
                      Resume
                    </motion.button>
                  </motion.div>

                  {/* Floating Stats */}
                  <motion.div
                    className="grid md:grid-cols-4 gap-6 mt-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                  >
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className={`${theme.cardBg} ${theme.border} border rounded-2xl p-6 text-center layer-hover ${theme.stackShadow}`}
                        style={{ transform: `translateZ(${index * 5}px)` }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.1 + index * 0.1 }}
                      >
                        <motion.div
                          animate={{ rotateY: [0, 10, -10, 0] }}
                          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                        >
                          <stat.icon className={`w-8 h-8 mx-auto mb-3 text-indigo-500`} />
                        </motion.div>
                        <div className={`text-2xl font-bold ${theme.text} mb-2 font-poppins`}>{stat.value}</div>
                        <div className={`text-sm ${theme.textMuted}`}>{stat.label}</div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* About Card */}
            {activeCard === 1 && (
              <motion.div
                key="about"
                className={`${theme.cardBg} ${theme.border} border rounded-3xl p-12 ${theme.shadow} card-layer`}
                initial={{ opacity: 0, rotateY: -90, z: -100 }}
                animate={{ opacity: 1, rotateY: 0, z: 0 }}
                exit={{ opacity: 0, rotateY: 90, z: -100 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ rotateX, rotateY }}
              >
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${theme.text} mb-8 text-center font-poppins gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  About Me
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className={`${theme.cardBg} ${theme.border} border rounded-2xl p-8 ${theme.stackShadow}`}>
                      <p className={`text-lg ${theme.textSecondary} leading-relaxed mb-6`}>
                        {summary}
                      </p>
                      {activeData.experience && activeData.experience.length > 0 && (
                        <p className={`text-lg ${theme.textSecondary} leading-relaxed mb-6`}>
                          With experience at companies like {activeData.experience.slice(0, 2).map(exp => exp.company).join(' and ')}, 
                          I specialize in {activeData.skills?.slice(0, 3).join(', ')} and have a passion for creating 
                          innovative digital solutions.
                        </p>
                      )}
                      {activeData.interests && activeData.interests.length > 0 && (
                        <p className={`${theme.textSecondary} leading-relaxed`}>
                          When I'm not working, I enjoy {activeData.interests.slice(0, 3).join(', ').toLowerCase()} and 
                          continuously learning about emerging technologies and industry trends.
                        </p>
                      )}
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
                        { label: "Creative Vision", icon: Eye, color: "from-indigo-500 to-purple-600" },
                        { label: "Technical Depth", icon: Layers, color: "from-purple-500 to-pink-600" },
                        { label: "Innovation", icon: Sparkles, color: "from-teal-500 to-cyan-600" },
                        { label: "Collaboration", icon: Heart, color: "from-orange-500 to-red-600" },
                      ].map((value, index) => (
                        <motion.div
                          key={value.label}
                          className={`${theme.cardBg} ${theme.border} border rounded-xl p-6 text-center layer-hover ${theme.stackShadow}`}
                          style={{ transform: `translateZ(${index * 10}px)` }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -5 }}
                        >
                          <motion.div
                            className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center`}
                            animate={{ rotateY: [0, 5, -5, 0] }}
                            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                          >
                            <value.icon className="w-8 h-8 text-white" />
                          </motion.div>
                          <h3 className={`font-semibold ${theme.text} text-sm`}>{value.label}</h3>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* Skills Card */}
            {activeCard === 2 && (
              <motion.div
                key="skills"
                className={`${theme.cardBg} ${theme.border} border rounded-3xl p-12 ${theme.shadow} card-layer`}
                initial={{ opacity: 0, rotateY: -90, z: -100 }}
                animate={{ opacity: 1, rotateY: 0, z: 0 }}
                exit={{ opacity: 0, rotateY: 90, z: -100 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ rotateX, rotateY }}
              >
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${theme.text} mb-8 text-center font-poppins gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Skills & Expertise
                </motion.h2>

                <div className="space-y-12">
                  {categorizedSkills.length === 0 ? (
                    <div className="text-center text-lg text-gray-400 col-span-3">No skills found in your uploaded resume.</div>
                  ) : categorizedSkills.map((category, categoryIndex) => (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + categoryIndex * 0.2 }}
                    >
                      <motion.h3
                        className={`text-2xl font-bold ${theme.text} mb-6 flex items-center gap-3`}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + categoryIndex * 0.2 }}
                      >
                        <motion.div
                          className={`w-10 h-10 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center`}
                          animate={{ rotateY: [0, 10, -10, 0] }}
                          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: categoryIndex * 0.5 }}
                        >
                          <category.icon className="w-5 h-5 text-white" />
                        </motion.div>
                        {category.name}
                      </motion.h3>
                      
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={`${category.name}-${skill.name}`}
                            className={`${theme.cardBg} ${theme.border} border rounded-2xl p-6 ${theme.stackShadow} relative overflow-hidden layer-hover`}
                            style={{ transform: `translateZ(${skillIndex * 5}px)` }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + categoryIndex * 0.2 + skillIndex * 0.1 }}
                            whileHover={{ scale: 1.02, y: -3 }}
                            onMouseEnter={() => setHoveredCard(`${categoryIndex}-${skillIndex}`)}
                            onMouseLeave={() => setHoveredCard(null)}
                          >
                            <motion.div
                              className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${category.color} rounded-full opacity-10 blur-xl`}
                              animate={{ 
                                scale: hoveredCard === `${categoryIndex}-${skillIndex}` ? 1.5 : 1, 
                                rotate: [0, 180, 360] 
                              }}
                              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
                            />

                            <div className="relative z-10">
                              <div className="flex items-center gap-3 mb-4">
                                <motion.div
                                  className={`w-8 h-8 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center`}
                                  animate={{ rotateY: [0, 5, -5, 0] }}
                                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: skillIndex * 0.2 }}
                                >
                                  <category.icon className="w-4 h-4 text-white" />
                                </motion.div>
                                <div>
                                  <h4 className={`font-semibold ${theme.text} text-base`}>{skill.name}</h4>
                                  <span className={`text-xs ${theme.textMuted}`}>{category.name}</span>
                                </div>
                              </div>

                              <div className={`w-full h-2 ${isDarkMode ? "bg-gray-800" : "bg-gray-200"} rounded-full mb-3`}>
                                <motion.div
                                  className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${skill.level}%` }}
                                  transition={{ delay: 1.0 + categoryIndex * 0.2 + skillIndex * 0.1, duration: 1.5, ease: "easeOut" }}
                                />
                              </div>

                              <motion.span
                                className={`text-xs font-medium ${theme.text}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 2.0 + categoryIndex * 0.2 + skillIndex * 0.1 }}
                              >
                                {skill.level}% Proficiency
                              </motion.span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Projects & Experience Card */}
            {activeCard === 3 && (
              <motion.div
                key="projects"
                className={`${theme.cardBg} ${theme.border} border rounded-3xl p-12 ${theme.shadow} card-layer`}
                initial={{ opacity: 0, rotateY: -90, z: -100 }}
                animate={{ opacity: 1, rotateY: 0, z: 0 }}
                exit={{ opacity: 0, rotateY: 90, z: -100 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ rotateX, rotateY }}
              >
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${theme.text} mb-8 text-center font-poppins gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Featured Projects
                </motion.h2>

                <div className="space-y-16">
                  {/* Projects Section */}
                  {projects && projects.length > 0 && (
                    <div>
                      <motion.h3
                        className={`text-xl font-bold ${theme.text} mb-6 flex items-center gap-3`}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <motion.div
                          className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center"
                          animate={{ rotateY: [0, 10, -10, 0] }}
                          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                        >
                          <Briefcase className="w-5 h-5 text-white" />
                        </motion.div>
                        Projects
                      </motion.h3>
                      
                      <div className="space-y-8">
                        {projects.map((project, index) => (
                          <motion.div
                            key={project.id}
                            className={`${theme.cardBg} ${theme.border} border rounded-2xl p-8 ${theme.stackShadow} relative overflow-hidden layer-hover`}
                            style={{ transform: `translateZ(${index * 10}px)` }}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + index * 0.2 }}
                            whileHover={{ scale: 1.02, y: -5 }}
                          >
                            <motion.div
                              className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${project.gradient} rounded-full opacity-5 blur-3xl`}
                              animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 180] }}
                              transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, delay: index * 2 }}
                            />

                            <div className={`grid lg:grid-cols-2 gap-8 items-center relative z-10`}>
                              <div>
                                <div className="flex items-center gap-4 mb-4">
                                  <span
                                    className={`px-3 py-1 text-xs font-medium bg-gradient-to-r ${project.gradient} text-white rounded-full`}
                                  >
                                    {project.status}
                                  </span>
                                  <span className={`text-sm ${theme.textMuted}`}>{project.year}</span>
                                  <span className={`text-sm ${theme.textMuted}`}>•</span>
                                  <span className={`text-sm ${theme.textMuted}`}>{project.category}</span>
                                </div>

                                <h4 className={`text-lg font-bold ${theme.text} mb-3 font-poppins`}>{project.title}</h4>
                                <p className={`text-base ${theme.textSecondary} mb-6 leading-relaxed`}>{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                  {project.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className={`px-3 py-1 text-sm ${isDarkMode ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-700"} rounded-full`}
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                <div className="flex gap-4">
                                  <motion.button
                                    className={`px-6 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-xl font-medium flex items-center gap-2 layer-hover`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                  >
                                    <Play className="w-4 h-4" />
                                    Live Demo
                                  </motion.button>
                                  <motion.button
                                    className={`px-6 py-3 ${theme.cardBg} ${theme.border} border rounded-xl font-medium flex items-center gap-2 layer-hover`}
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
                                  className={`w-full h-48 bg-gradient-to-br ${project.gradient} rounded-xl relative overflow-hidden`}
                                  whileHover={{ scale: 1.05, rotateY: 5 }}
                                  style={{ transform: `translateZ(${5}px)` }}
                                >
                                  <motion.div
                                    className="absolute inset-0 bg-white/10"
                                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                                  />
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                      className="text-white/80 text-4xl font-bold font-poppins"
                                      animate={{ rotateY: [0, 5, -5, 0] }}
                                      transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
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
                  )}

                  {/* Experience Section */}
                  {activeData.experience && activeData.experience.length > 0 && (
                    <div>
                      <motion.h3
                        className={`text-xl font-bold ${theme.text} mb-6 flex items-center gap-3`}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                      >
                        <motion.div
                          className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center"
                          animate={{ rotateY: [0, 10, -10, 0] }}
                          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                        >
                          <User className="w-5 h-5 text-white" />
                        </motion.div>
                        Experience
                      </motion.h3>
                      
                      <div className="space-y-8">
                        {activeData.experience.map((exp, index) => {
                          const expGradient = "from-emerald-500 to-teal-600";
                          
                          // Extract skills from experience description and title
                          const extractSkillsFromExperience = (experience) => {
                            const text = `${experience.title} ${experience.description || ''} ${experience.achievements?.join(' ') || ''}`.toLowerCase();
                            
                            // Comprehensive skills categorized by technology type
                            const skillCategories = {
                              frontend: ['React', 'Angular', 'Vue.js', 'Svelte', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Sass', 'SCSS', 'Less', 'Tailwind', 'Bootstrap', 'Material-UI', 'Ant Design', 'Chakra UI', 'Next.js', 'Nuxt.js', 'Gatsby', 'Vite', 'Webpack', 'Rollup', 'Parcel', 'Babel', 'ESLint', 'Prettier', 'jQuery', 'Redux', 'MobX', 'Zustand', 'Recoil'],
                              backend: ['Node.js', 'Express.js', 'Fastify', 'NestJS', 'Python', 'Django', 'Flask', 'FastAPI', 'Java', 'Spring Boot', 'Spring', 'Hibernate', 'C#', '.NET', 'ASP.NET', 'PHP', 'Laravel', 'Symfony', 'CodeIgniter', 'Ruby', 'Rails', 'Go', 'Gin', 'Echo', 'Rust', 'Actix', 'Scala', 'Play Framework', 'Kotlin', 'Ktor'],
                              database: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Redis', 'Elasticsearch', 'Cassandra', 'DynamoDB', 'Firebase', 'Supabase', 'PlanetScale', 'Prisma', 'TypeORM', 'Sequelize', 'Mongoose', 'GraphQL', 'Apollo', 'Hasura', 'SQL Server', 'Oracle', 'MariaDB'],
                              cloud: ['AWS', 'Azure', 'Google Cloud', 'GCP', 'Vercel', 'Netlify', 'Heroku', 'DigitalOcean', 'Cloudflare', 'Lambda', 'EC2', 'S3', 'RDS', 'CloudFront', 'Route53', 'IAM', 'VPC', 'ECS', 'EKS', 'Fargate'],
                              devops: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'GitHub Actions', 'CircleCI', 'Travis CI', 'Terraform', 'Ansible', 'Chef', 'Puppet', 'Vagrant', 'Nginx', 'Apache', 'Linux', 'Ubuntu', 'CentOS', 'Shell Scripting', 'Bash', 'PowerShell'],
                              mobile: ['React Native', 'Flutter', 'Swift', 'iOS', 'Objective-C', 'Android', 'Kotlin', 'Java', 'Dart', 'Xamarin', 'Ionic', 'Cordova', 'PhoneGap', 'Unity', 'Expo'],
                              testing: ['Jest', 'Mocha', 'Chai', 'Jasmine', 'Cypress', 'Selenium', 'Playwright', 'Puppeteer', 'TestCafe', 'WebDriverIO', 'JUnit', 'TestNG', 'PyTest', 'RSpec', 'PHPUnit', 'Postman', 'Insomnia'],
                              tools: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'SVN', 'Jira', 'Confluence', 'Slack', 'Microsoft Teams', 'Figma', 'Adobe XD', 'Sketch', 'InVision', 'Zeplin', 'Photoshop', 'Illustrator', 'Canva'],
                              architecture: ['Microservices', 'REST API', 'GraphQL', 'gRPC', 'WebSocket', 'Event-Driven', 'CQRS', 'DDD', 'Clean Architecture', 'Hexagonal Architecture', 'MVC', 'MVP', 'MVVM', 'SOA', 'Serverless', 'JAMstack'],
                              ai: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'OpenAI', 'Hugging Face', 'NLP', 'Computer Vision', 'Neural Networks', 'AI', 'Data Science', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
                              blockchain: ['Blockchain', 'Bitcoin', 'Ethereum', 'Solidity', 'Web3', 'Smart Contracts', 'DeFi', 'NFT', 'Crypto', 'Metamask', 'Hardhat', 'Truffle'],
                              general: ['Agile', 'Scrum', 'Kanban', 'TDD', 'BDD', 'CI/CD', 'DevOps', 'UI/UX', 'Product Management', 'Project Management', 'Leadership', 'Mentoring', 'Code Review', 'Technical Writing']
                            };

                            // Flatten all skills into one array
                            const allSkills = Object.values(skillCategories).flat();
                            
                            // Enhanced matching with multiple patterns
                            const matchedSkills = allSkills.filter(skill => {
                              const skillLower = skill.toLowerCase();
                              const skillVariants = [
                                skillLower,
                                skillLower.replace(/\.js$/, ''), // Remove .js suffix
                                skillLower.replace(/\./, ''), // Remove dots
                                skillLower.replace(/-/g, ''), // Remove hyphens
                                skillLower.replace(/\s+/g, ''), // Remove spaces
                                skillLower.split('.')[0], // Get first part before dot
                                skillLower.split(' ')[0] // Get first word
                              ];
                              
                              return skillVariants.some(variant => 
                                text.includes(variant) ||
                                text.includes(`${variant} `) ||
                                text.includes(` ${variant}`) ||
                                text.includes(`${variant},`) ||
                                text.includes(`${variant}.`)
                              );
                            });

                            // Remove duplicates and prioritize by frequency in job descriptions
                            const uniqueSkills = [...new Set(matchedSkills)];
                            
                            // Score skills based on importance and context
                            const scoredSkills = uniqueSkills.map(skill => {
                              let score = 1;
                              const skillLower = skill.toLowerCase();
                              
                              // Higher score for skills mentioned in title
                              if (experience.title?.toLowerCase().includes(skillLower)) score += 3;
                              
                              // Higher score for modern/popular technologies
                              const modernTech = ['react', 'typescript', 'node.js', 'aws', 'docker', 'kubernetes', 'python', 'javascript'];
                              if (modernTech.includes(skillLower)) score += 2;
                              
                              // Count occurrences in text
                              const occurrences = (text.match(new RegExp(skillLower, 'g')) || []).length;
                              score += occurrences;
                              
                              return { skill, score };
                            });

                            // Sort by score and return top 8 skills
                            return scoredSkills
                              .sort((a, b) => b.score - a.score)
                              .slice(0, 8)
                              .map(item => item.skill);
                          };

                          const experienceSkills = extractSkillsFromExperience(exp);

                          return (
                            <motion.div
                              key={`exp-${index}`}
                              className={`${theme.cardBg} ${theme.border} border rounded-2xl p-8 ${theme.stackShadow} relative overflow-hidden layer-hover`}
                              style={{ transform: `translateZ(${index * 10}px)` }}
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 1.0 + index * 0.2 }}
                              whileHover={{ scale: 1.02, y: -5 }}
                            >
                              <motion.div
                                className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${expGradient} rounded-full opacity-5 blur-3xl`}
                                animate={{ scale: [1, 1.1, 1], rotate: [0, -90, -180] }}
                                transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, delay: index * 2 }}
                              />

                              <div className="relative z-10">
                                {/* Header Section */}
                                <div className="flex flex-wrap items-center gap-4 mb-6">
                                  <span
                                    className={`px-3 py-1 text-xs font-medium bg-gradient-to-r ${expGradient} text-white rounded-full`}
                                  >
                                    {exp.endDate ? 'Past Role' : 'Current Position'}
                                  </span>
                                  {exp.startDate && (
                                    <span className={`text-sm ${theme.textMuted}`}>
                                      {new Date(exp.startDate).getFullYear()}
                                    </span>
                                  )}
                                  {exp.location && (
                                    <>
                                      <span className={`text-sm ${theme.textMuted}`}>•</span>
                                      <span className={`text-sm ${theme.textMuted}`}>{exp.location}</span>
                                    </>
                                  )}
                                </div>

                                {/* Title and Company */}
                                <div className="mb-6">
                                  <h4 className={`text-xl font-bold ${theme.text} mb-2 font-poppins`}>{exp.title}</h4>
                                  <h5 className={`text-xl font-semibold ${theme.textSecondary} mb-2`}>{exp.company}</h5>
                                  <p className={`text-base ${theme.textMuted}`}>
                                    {exp.duration || `${exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - ${exp.endDate ? new Date(exp.endDate).getFullYear() : 'Present'}`}
                                  </p>
                                </div>

                                {/* Description as Bullet Points */}
                                {exp.description && (
                                  <div className="mb-6">
                                    <h6 className={`text-sm font-semibold ${theme.text} mb-3 uppercase tracking-wider flex items-center gap-2`}>
                                      <Briefcase className="w-4 h-4" />
                                      Role Overview
                                    </h6>
                                    <div className="grid md:grid-cols-2 gap-3">
                                      {exp.description.split(/[.!?]+/).filter(sentence => sentence.trim().length > 10).map((sentence, sentIndex) => (
                                        <motion.div
                                          key={sentIndex}
                                          className={`flex items-start gap-3 text-base ${theme.textSecondary}`}
                                          initial={{ opacity: 0, x: -20 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{ delay: 1.2 + index * 0.2 + sentIndex * 0.1 }}
                                        >
                                          <motion.div
                                            className={`w-2 h-2 bg-gradient-to-r ${expGradient} rounded-full mt-2 flex-shrink-0`}
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: sentIndex * 0.3 }}
                                          />
                                          <span className="leading-relaxed">{sentence.trim()}</span>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Key Achievements as Bullet Points */}
                                {exp.achievements && exp.achievements.length > 0 && (
                                  <div className="mb-8">
                                    <h6 className={`text-sm font-semibold ${theme.text} mb-4 uppercase tracking-wider flex items-center gap-2`}>
                                      <Award className="w-4 h-4" />
                                      Key Achievements & Responsibilities
                                    </h6>
                                    <div className="grid md:grid-cols-2 gap-3">
                                      {exp.achievements.map((achievement, achIndex) => (
                                        <motion.div
                                          key={achIndex}
                                          className={`flex items-start gap-3 text-base ${theme.textSecondary}`}
                                          initial={{ opacity: 0, x: -20 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{ delay: 1.4 + index * 0.2 + achIndex * 0.1 }}
                                        >
                                          <motion.div
                                            className={`w-2 h-2 bg-gradient-to-r ${expGradient} rounded-full mt-2 flex-shrink-0`}
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: achIndex * 0.5 }}
                                          />
                                          <span className="leading-relaxed">{achievement}</span>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Action Buttons Row */}
                                <div className="flex flex-wrap gap-3 mb-6">
                                  <motion.button
                                    className={`px-4 py-2 bg-gradient-to-r ${expGradient} text-white rounded-lg font-medium flex items-center gap-2 layer-hover text-sm`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                  >
                                    <Calendar className="w-4 h-4" />
                                    {exp.duration || `${exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - ${exp.endDate ? new Date(exp.endDate).getFullYear() : 'Present'}`}
                                  </motion.button>
                                  
                                  <motion.button
                                    className={`px-4 py-2 ${theme.cardBg} ${theme.border} border rounded-lg font-medium flex items-center gap-2 layer-hover text-sm`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                  >
                                    <Briefcase className="w-4 h-4" />
                                    {exp.company}
                                  </motion.button>

                                  {exp.location && (
                                    <motion.button
                                      className={`px-4 py-2 ${theme.cardBg} ${theme.border} border rounded-lg font-medium flex items-center gap-2 layer-hover text-sm`}
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                    >
                                      <MapPin className="w-4 h-4" />
                                      {exp.location}
                                    </motion.button>
                                  )}
                                </div>

                                {/* Skills Used in This Role */}
                                {experienceSkills.length > 0 && (
                                  <div>
                                    <h6 className={`text-sm font-semibold ${theme.text} mb-3 uppercase tracking-wider flex items-center gap-2`}>
                                      <Code className="w-4 h-4" />
                                      Technologies & Skills Used
                                    </h6>
                                    <div className="flex flex-wrap gap-2">
                                      {experienceSkills.map((skill, skillIndex) => (
                                        <motion.span
                                          key={skillIndex}
                                          className={`px-3 py-1 text-sm ${isDarkMode ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-700"} rounded-full border ${theme.border}`}
                                          initial={{ opacity: 0, scale: 0.8 }}
                                          animate={{ opacity: 1, scale: 1 }}
                                          transition={{ delay: 1.8 + index * 0.2 + skillIndex * 0.05 }}
                                          whileHover={{ scale: 1.05 }}
                                        >
                                          {skill}
                                        </motion.span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Contact Card */}
            {activeCard === 4 && (
              <motion.div
                key="contact"
                className={`${theme.cardBg} ${theme.border} border rounded-3xl p-12 ${theme.shadow} card-layer`}
                initial={{ opacity: 0, rotateY: -90, z: -100 }}
                animate={{ opacity: 1, rotateY: 0, z: 0 }}
                exit={{ opacity: 0, rotateY: 90, z: -100 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ rotateX, rotateY }}
              >
                <motion.h2
                  className={`text-2xl md:text-3xl font-bold ${theme.text} mb-8 text-center font-poppins gradient-text`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Let's Connect
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-12">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className={`${theme.cardBg} ${theme.border} border rounded-2xl p-8 ${theme.stackShadow}`}>
                      <h3 className={`text-xl font-semibold ${theme.text} mb-4 font-poppins`}>Get in Touch</h3>

                      <div className="space-y-6">
                        {[
                          {
                            icon: Mail,
                            label: "Email",
                            value: email,
                            href: `mailto:${email}`,
                          },
                          { icon: MapPin, label: "Location", value: location, href: "#" },
                          { icon: Calendar, label: "Availability", value: "Open for projects", href: "#" },
                        ].map((contact, index) => (
                          <motion.a
                            key={contact.label}
                            href={contact.href}
                            className="flex items-center gap-4 group layer-hover"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            whileHover={{ x: 10 }}
                          >
                            <div
                              className={`w-12 h-12 ${theme.cardBg} ${theme.border} border rounded-xl flex items-center justify-center group-hover:bg-gradient-to-r group-hover:${cards[4].color} group-hover:text-white transition-all`}
                            >
                              <contact.icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className={`text-sm ${theme.textMuted}`}>{contact.label}</div>
                              <div className={`font-medium ${theme.text}`}>{contact.value}</div>
                            </div>
                          </motion.a>
                        ))}
                      </div>

                      <div className="flex gap-4 mt-8">
                        {[
                          { icon: Github, href: github, color: "hover:text-gray-900" },
                          { icon: Linkedin, href: linkedin, color: "hover:text-blue-600" },
                          { icon: Mail, href: `mailto:${email}`, color: "hover:text-red-500" },
                        ].map((social, index) => (
                          <motion.a
                            key={index}
                            href={social.href}
                            className={`w-12 h-12 ${theme.cardBg} ${theme.border} border rounded-xl flex items-center justify-center ${theme.textSecondary} ${social.color} transition-all layer-hover`}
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
                    <div className={`${theme.cardBg} ${theme.border} border rounded-2xl p-8 ${theme.stackShadow}`}>
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <motion.input
                            type="text"
                            placeholder="Your Name"
                            className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                          />
                          <motion.input
                            type="email"
                            placeholder="your@email.com"
                            className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                          />
                        </div>

                        <motion.input
                          type="text"
                          placeholder="Project Subject"
                          className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1 }}
                        />

                        <motion.textarea
                          rows={5}
                          placeholder="Tell me about your project..."
                          className={`w-full p-4 ${theme.cardBg} ${theme.border} border rounded-xl ${theme.text} placeholder-${theme.textMuted} focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.1 }}
                        />

                        <motion.button
                          type="submit"
                          className={`w-full bg-gradient-to-r ${cards[4].color} text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 font-poppins layer-hover ${theme.cardShadow}`}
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}