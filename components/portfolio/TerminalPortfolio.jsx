"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Terminal, Sun, Moon, Github, Linkedin, Mail, Zap, Code, Palette, Briefcase } from "lucide-react"

export default function TerminalPortfolio({ portfolioData }) {
  const [isDarkMode, setIsDarkMode] = useState(true) // Default to dark for terminal feel
  const [currentCommand, setCurrentCommand] = useState("")
  const [commandHistory, setCommandHistory] = useState([])
  const [activeSection, setActiveSection] = useState("welcome")
  const [isLoaded, setIsLoaded] = useState(false)
  const [typingText, setTypingText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const terminalRef = useRef(null)

  // Extract data from portfolio with fallbacks
  const name = portfolioData?.name || "Sreejith Rajeevan"
  const role = portfolioData?.headline || portfolioData?.title || "Senior Data Engineer & Cloud Architect"
  const location = portfolioData?.location || "Spark, AW"
  const email = portfolioData?.email || "sreejith.rajeevan@gmail.com"
  const website = portfolioData?.website || "sreejith.dev"
  const linkedin = portfolioData?.linkedin || "/in/sreejithrajeevan"
  const github = portfolioData?.github || "/sreejithrajeevan"
  const summary = portfolioData?.summary || "With over six years of specialized experience in data and cloud computing, I have developed expertise in machine learning, data engineering, and cloud architecture. I specialize in building scalable data pipelines and implementing AI solutions that drive business value."
  const skills = portfolioData?.skills || ['Python', 'SQL', 'Apache Spark', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'Apache Kafka', 'Elasticsearch', 'MongoDB', 'PostgreSQL', 'Tableau', 'Power BI', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Git', 'Jenkins', 'Terraform', 'Apache Airflow', 'Snowflake', 'Databricks']
  const projects = portfolioData?.projects || [
    {
      title: 'Real-time Analytics Platform',
      description: 'Built a comprehensive real-time analytics platform processing millions of events per day',
      technologies: ['Apache Kafka', 'Spark Streaming', 'Elasticsearch', 'Python', 'AWS'],
      year: '2024',
      status: 'Production'
    },
    {
      title: 'ML-Powered Recommendation Engine',
      description: 'Developed a machine learning recommendation system that increased user engagement by 45%',
      technologies: ['Python', 'TensorFlow', 'Apache Spark', 'Redis', 'Docker'],
      year: '2023',
      status: 'Live'
    },
    {
      title: 'Cloud Data Lake Architecture',
      description: 'Designed and implemented a serverless data lake on AWS handling petabyte-scale data',
      technologies: ['AWS S3', 'AWS Glue', 'AWS Lambda', 'Apache Parquet', 'Terraform'],
      year: '2023',
      status: 'Production'
    }
  ]
  const experience = portfolioData?.experience || []
  const education = portfolioData?.education || []
  const certifications = portfolioData?.certifications || []

  // Terminal theme
  const theme = {
    bg: isDarkMode ? "bg-black" : "bg-gray-50",
    terminalBg: isDarkMode ? "bg-gray-900" : "bg-white",
    text: isDarkMode ? "text-green-400" : "text-gray-800",
    textSecondary: isDarkMode ? "text-green-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-500" : "text-gray-400",
    accent: isDarkMode ? "text-amber-400" : "text-blue-600",
    border: isDarkMode ? "border-green-800" : "border-gray-300",
    prompt: isDarkMode ? "text-cyan-400" : "text-purple-600",
    error: isDarkMode ? "text-red-400" : "text-red-600",
    success: isDarkMode ? "text-green-400" : "text-green-600",
  }

  // Format skills with progress bars
  const formatSkills = () => {
    const skillCategories = {
      'Frontend': ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
      'Backend': ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Express', 'Django'],
      'DevOps': ['Docker', 'AWS', 'CI/CD', 'Kubernetes', 'Jenkins'],
      'Design': ['Figma', 'Adobe Creative Suite', 'UI/UX', 'Responsive Design']
    }

    let result = `
┌─ TECHNICAL SKILLS ─────────────────────────────────────────┐
│                                                            │`

    Object.entries(skillCategories).forEach(([category, categorySkills]) => {
      const userSkills = skills.filter(skill => 
        categorySkills.some(catSkill => 
          skill.toLowerCase().includes(catSkill.toLowerCase()) || 
          catSkill.toLowerCase().includes(skill.toLowerCase())
        )
      )
      
      if (userSkills.length > 0) {
        const percentage = Math.min(85 + Math.random() * 15, 98) // Random between 85-98%
        const barLength = Math.floor(percentage / 5) // Scale to ~20 chars max
        const bar = '█'.repeat(barLength) + ' '.repeat(20 - barLength)
        
        result += `
│ ${category.padEnd(12)}: ${bar} ${Math.floor(percentage)}%                │
│ ├─ ${userSkills.join(', ').substring(0, 45).padEnd(45)}                │`
      }
    })

    result += `
│                                                            │
└────────────────────────────────────────────────────────────┘`
    return result
  }

  const commands = {
    help: "Available commands: about, skills, projects, experience, contact, clear, theme",
    about: `
╭─────────────────────────────────────────────────────────────╮
│                        ABOUT.MD                             │
├─────────────────────────────────────────────────────────────┤
│ Name: ${name.padEnd(50)}│
│ Role: ${role.padEnd(50)}│
│ Location: ${location.padEnd(47)}│
│ Experience: ${experience.length > 0 ? `${experience.length} positions` : '6+ years'}                                      │
│                                                             │
│ ${summary.substring(0, 59).padEnd(59)}│
│ ${summary.substring(59, 118).padEnd(59)}│
│ ${summary.substring(118, 177).padEnd(59)}│
╰─────────────────────────────────────────────────────────────╯`,
    skills: formatSkills(),
    projects: `
╔══════════════════════════════════════════════════════════════╗
║                      PROJECT PORTFOLIO                       ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║${projects.map((project, index) => `
║ [${index + 1}] ${project.title.padEnd(50)}║
║     ├─ Tech: ${(project.technologies || project.tech || []).join(', ').substring(0, 42).padEnd(42)}║
║     ├─ Year: ${(project.year || '2024').padEnd(42)}║
║     └─ Status: ${(project.status || 'Live').padEnd(40)}║
║                                                              ║`).join('')}
╚══════════════════════════════════════════════════════════════╝`,
    experience: experience.length > 0 ? `
┌─ WORK EXPERIENCE ───────────────────────────────────────────┐
│                                                            │${experience.map((exp, index) => `
│ [${index + 1}] ${exp.title.substring(0, 45).padEnd(45)}│
│     Company: ${exp.company.substring(0, 35).padEnd(35)}       │
│     Duration: ${(exp.duration || 'N/A').substring(0, 34).padEnd(34)}      │
│     Location: ${(exp.location || 'N/A').substring(0, 34).padEnd(34)}      │
│                                                            │`).join('')}
└────────────────────────────────────────────────────────────┘` : `
┌─ WORK EXPERIENCE ───────────────────────────────────────────┐
│                                                            │
│ Experience data not available in uploaded resume           │
│ Please check the uploaded resume data                      │
│                                                            │
└────────────────────────────────────────────────────────────┘`,
    contact: `
┌─ CONTACT INFORMATION ───────────────────────────────────────┐
│                                                            │
│ 📧 Email:    ${email.padEnd(42)}│
│ 🌐 Website:  ${website.padEnd(42)}│
│ 💼 LinkedIn: ${linkedin.padEnd(42)}│
│ 🐙 GitHub:   ${github.padEnd(42)}│
│                                                            │
│ 📍 Location: ${location.padEnd(42)}│
│ 🕐 Timezone: PST (UTC-8)                                  │
│ 💡 Status:   Available for new opportunities              │
│                                                            │
└────────────────────────────────────────────────────────────┘`,
    clear: "CLEAR_SCREEN",
    theme: "TOGGLE_THEME",
  }

  const welcomeMessage = `
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ████████╗██╗  ██╗ ██████╗ ███╗   ███╗██████╗ ███████╗     ║
║   ╚══██╔══╝██║  ██║██╔═══██╗████╗ ████║██╔══██╗██╔════╝     ║
║      ██║   ███████║██║   ██║██╔████╔██║██████╔╝███████╗     ║
║      ██║   ██╔══██║██║   ██║██║╚██╔╝██║██╔═══╝ ╚════██║     ║
║      ██║   ██║  ██║╚██████╔╝██║ ╚═╝ ██║██║     ███████║     ║
║      ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚═╝╚═╝     ╚══════╝     ║
║                                                              ║
║                    PORTFOLIO TERMINAL v2.1                  ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

Welcome to ${name}'s interactive portfolio terminal!
Type 'help' to see available commands.
`

  // Typing animation effect
  const typeText = (text, callback) => {
    setTypingText("")
    let i = 0
    const timer = setInterval(() => {
      setTypingText(text.slice(0, i))
      i++
      if (i > text.length) {
        clearInterval(timer)
        if (callback) callback()
      }
    }, 5)
  }

  // Handle command execution
  const executeCommand = (cmd) => {
    const command = cmd.toLowerCase().trim()
    
    if (command === "clear") {
      setCommandHistory([])
      return
    }
    
    if (command === "theme") {
      toggleTheme()
      setCommandHistory([`$ ${cmd}`, "Theme toggled successfully!"])
      return
    }

    if (command in commands) {
      // Replace previous content with new command and output
      setCommandHistory([`$ ${cmd}`, commands[command]])
    } else if (command === "") {
      // Empty command, do nothing
    } else {
      setCommandHistory([`$ ${cmd}`, `Command not found: ${cmd}. Type 'help' for available commands.`])
    }
  }

  // Handle input
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      executeCommand(currentCommand)
      setCurrentCommand("")
    }
  }

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    localStorage.setItem("terminal-theme", (!isDarkMode).toString())
  }

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)
    return () => clearInterval(cursorTimer)
  }, [])

  // Load theme and initialize
  useEffect(() => {
    const savedTheme = localStorage.getItem("terminal-theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    }

    // Add scoped custom styles
    const style = document.createElement("style")
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Fira+Code:wght@300;400;500;600;700&display=swap');
      
      .terminal-portfolio-container * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        font-family: 'JetBrains Mono', 'Fira Code', monospace;
      }

      .terminal-portfolio-container {
        transition: all 0.3s ease;
        overflow-x: hidden;
      }

      /* Custom scrollbar */
      .terminal-portfolio-container ::-webkit-scrollbar {
        width: 6px;
      }

      .terminal-portfolio-container ::-webkit-scrollbar-track {
        background: ${isDarkMode ? "#1a1a1a" : "#f1f1f1"};
      }

      .terminal-portfolio-container ::-webkit-scrollbar-thumb {
        background: ${isDarkMode ? "#22c55e" : "#6b7280"};
        border-radius: 4px;
      }

      .terminal-portfolio-container ::-webkit-scrollbar-thumb:hover {
        background: ${isDarkMode ? "#16a34a" : "#4b5563"};
      }

      /* Terminal effects */
      .terminal-portfolio-container .terminal-glow {
        ${
          isDarkMode
            ? `
          text-shadow: 0 0 5px #22c55e, 0 0 10px #22c55e, 0 0 15px #22c55e;
          box-shadow: inset 0 0 20px rgba(34, 197, 94, 0.1);
        `
            : ""
        }
      }

      .terminal-portfolio-container .matrix-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        opacity: 0.03;
        z-index: 0;
      }

      /* Typing animation */
      @keyframes terminal-blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
      }

      .terminal-portfolio-container .cursor {
        animation: terminal-blink 1s infinite;
      }

      /* Smooth transitions */
      .terminal-portfolio-container .theme-transition {
        transition: all 0.3s ease;
      }

      /* ASCII art styling */
      .terminal-portfolio-container pre {
        font-family: 'JetBrains Mono', monospace;
        line-height: 1.2;
      }
    `
    document.head.appendChild(style)

    // Initialize with welcome message
    typeText(welcomeMessage, () => {
      setIsLoaded(true)
    })

    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }
    }
  }, [isDarkMode])

  // No auto-scroll needed since we replace content instead of accumulating

  if (!isLoaded) {
    return (
      <div className={`min-h-screen h-screen ${theme.bg} flex items-center justify-center theme-transition terminal-portfolio-container w-full overflow-hidden`}>
        <div className="text-center">
          <motion.div
            className={`text-4xl font-mono ${theme.text} mb-4`}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          >
            INITIALIZING...
          </motion.div>
          <div className={`text-sm ${theme.textMuted}`}>Loading terminal interface</div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen h-screen ${theme.bg} theme-transition relative w-full overflow-hidden terminal-portfolio-container flex flex-col`}>
      {/* Matrix Background Effect */}
      {isDarkMode && (
        <div className="matrix-bg">
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundImage: [
                "radial-gradient(circle at 20% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)",
                "radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)",
                "radial-gradient(circle at 40% 60%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>
      )}

      {/* Header Bar */}
      <div className={`${theme.terminalBg} ${theme.border} border-b p-4 relative z-10 flex-shrink-0`}>
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <Terminal className={`w-6 h-6 ${theme.text}`} />
            <span className={`font-mono text-sm ${theme.text}`}>{name.toLowerCase().replace(/\s+/g, '')}@portfolio:~$</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Window Controls */}
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className={`p-2 ${theme.terminalBg} ${theme.border} border rounded ${theme.text} hover:${theme.accent} transition-colors`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Terminal Content */}
      <div className={`${theme.terminalBg} relative z-10 flex-1 min-h-0 overflow-y-auto`}>
        <div className="max-w-6xl mx-auto p-6">
          <div
            ref={terminalRef}
            className={`${theme.text} font-mono text-sm leading-relaxed terminal-glow h-[60vh] overflow-hidden mb-8 relative`}
          >
            {/* Welcome Message - Always visible */}
            <motion.pre
              className={`${theme.text} mb-6 whitespace-pre-wrap`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {typingText}
            </motion.pre>

            {/* Command Output Area */}
            <div className="min-h-[200px] mb-16">
              <AnimatePresence mode="wait">
                {commandHistory.map((line, index) => (
                  <motion.div
                    key={`${line}-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className={`mb-2 ${
                      line.startsWith("$")
                        ? theme.prompt
                        : line.includes("not found")
                          ? theme.error
                          : line.includes("successfully")
                            ? theme.success
                            : theme.text
                    }`}
                  >
                    <pre className="whitespace-pre-wrap">{line}</pre>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Command Input - positioned at bottom */}
            <div className="absolute bottom-4 left-0 right-0 flex items-center gap-2">
              <span className={`${theme.prompt} font-mono`}>{name.toLowerCase().replace(/\s+/g, '')}@portfolio:~$</span>
              <input
                type="text"
                value={currentCommand}
                onChange={(e) => setCurrentCommand(e.target.value)}
                onKeyPress={handleKeyPress}
                className={`flex-1 bg-transparent ${theme.text} font-mono outline-none border-none`}
                placeholder="Type a command..."
                autoFocus
              />
              <span className={`${theme.text} ${showCursor ? "opacity-100" : "opacity-0"} cursor`}>█</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {[
              { cmd: "about", icon: Terminal, label: "About Me" },
              { cmd: "skills", icon: Code, label: "Skills" },
              { cmd: "projects", icon: Palette, label: "Projects" },
              { cmd: "experience", icon: Briefcase, label: "Experience" },
              { cmd: "contact", icon: Zap, label: "Contact" },
            ].map((action, index) => (
              <motion.button
                key={action.cmd}
                onClick={() => {
                  setCurrentCommand(action.cmd)
                  executeCommand(action.cmd)
                  setCurrentCommand("")
                }}
                className={`p-4 ${theme.terminalBg} ${theme.border} border rounded-lg ${theme.text} hover:${theme.accent} transition-all group`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <action.icon className="w-6 h-6 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono">{action.label}</div>
                <div className={`text-xs ${theme.textMuted} mt-1`}>./{action.cmd}</div>
              </motion.button>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            {[
              { icon: Github, href: github.startsWith('http') ? github : `https://github.com${github}`, label: "GitHub" },
              { icon: Linkedin, href: linkedin.startsWith('http') ? linkedin : `https://linkedin.com${linkedin}`, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${email}`, label: "Email" },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 ${theme.terminalBg} ${theme.border} border rounded-lg ${theme.text} hover:${theme.accent} transition-all`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Status Bar */}
          <div className={`p-4 ${theme.terminalBg} ${theme.border} border rounded-lg mb-8`}>
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-4">
                <span className={theme.textMuted}>Status:</span>
                <span className={`${theme.success} flex items-center gap-2`}>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Online
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className={theme.textMuted}>Last updated: 2024</span>
                <span className={theme.textMuted}>Version: 2.1.0</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pb-8">
            <div className={`text-xs font-mono ${theme.textMuted}`}>
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                Press TAB for autocomplete • Type 'help' for commands • ESC to clear
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}