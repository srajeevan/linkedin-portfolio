"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import {
  ArrowLeft,
  Upload,
  Monitor,
  Smartphone,
  Sparkles,
  Play,
  Eye,
  Zap,
  Palette,
  Code,
  Globe,
  Star,
  ChevronRight,
  Loader2,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Card, CardContent } from "../components/ui/card"
import { cn } from "../lib/utils"

// Import existing portfolio components
import BasicTemplate from '../components/portfolio/BasicTemplate'
import MinimalistElegance from '../components/portfolio/MinimalistElegance'
import DeveloperPortfolio from '../components/portfolio/DeveloperPortfolio'
import MinimalistClassy from '../components/portfolio/MinimalistClassy'
import MinimalistClassyV2 from '../components/portfolio/MinimalistClassyV2'
import ModernClassyV5 from '../components/portfolio/ModernClassyV5'
import GlitchDarkV2 from '../components/portfolio/GlitchDarkV2'
import GeometricPortfolio from '../components/portfolio/GeometricPortfolio'
import EditorialPortfolio from '../components/portfolio/EditorialPortfolio'
import FloatingIslandsPortfolio from '../components/portfolio/FloatingIslandsPortfolio'
import TerminalPortfolio from '../components/portfolio/TerminalPortfolio'
import CircularPortfolio from '../components/portfolio/CircularPortfolio'
import StackedPortfolio from '../components/portfolio/StackedPortfolio'
import MorphingPortfolio from '../components/portfolio/MorphingPortfolio'
import MagneticPortfolio from '../components/portfolio/MagneticPortfolio'
import OrigamiPortfolio from '../components/portfolio/OrigamiPortfolio'

import { supabase, isSupabaseConfigured } from '../lib/supabase'

const themeCategories = [
  { id: "all", name: "All Themes", icon: Globe },
  { id: "minimal", name: "Minimal", icon: Sparkles },
  { id: "creative", name: "Creative", icon: Palette },
  { id: "developer", name: "Developer", icon: Code },
  { id: "interactive", name: "Interactive", icon: Zap },
]

// Map existing themes to new structure
const themes = [
  {
    id: "basic",
    name: "Basic Template",
    description: "Clean, professional design with elegant typography and subtle animations",
    category: "minimal",
    tags: ["Clean", "Professional", "Typography"],
    color: "from-slate-600 to-slate-800",
    component: BasicTemplate,
    popular: true,
    tier: "free",
    price: 0,
  },
  {
    id: "minimalist-elegance",
    name: "Minimalist Elegance",
    description: "Minimal, whitespace-heavy design with pastel accents and elegant typography",
    category: "minimal",
    tags: ["Elegant", "Minimal", "Pastel"],
    color: "from-pink-400 to-rose-500",
    component: MinimalistElegance,
  },
  {
    id: "developer-portfolio",
    name: "Developer Portfolio",
    description: "Modern dark theme for professional developers with clean typography",
    category: "developer",
    tags: ["Dark", "Professional", "Tech"],
    color: "from-blue-400 to-purple-400",
    component: DeveloperPortfolio,
  },
  {
    id: "terminal-portfolio",
    name: "Terminal Hacker",
    description: "Terminal-inspired interface with command-line aesthetics",
    category: "developer",
    tags: ["Terminal", "Dark", "Interactive"],
    color: "from-green-600 to-emerald-600",
    component: TerminalPortfolio,
    selected: true,
  },
  {
    id: "minimalist-classy",
    name: "Minimalist Classy",
    description: "Minimalist & classy layout with animated sections and dark/light mode",
    category: "minimal",
    tags: ["Classy", "Animated", "Modern"],
    color: "from-gray-800 to-white",
    component: MinimalistClassy,
  },
  {
    id: "minimalist-classy-v2",
    name: "Glass Modern",
    description: "Modern glassmorphism design with blur effects and transparency",
    category: "minimal",
    tags: ["Glass", "Modern", "Blur"],
    color: "from-blue-600 to-cyan-600",
    component: MinimalistClassyV2,
  },
  {
    id: "modern-classy-v5",
    name: "Modern Professional",
    description: "Contemporary design with vibrant gradients and bold typography",
    category: "minimal",
    tags: ["Modern", "Professional", "Gradients"],
    color: "from-purple-600 to-pink-600",
    component: ModernClassyV5,
  },
  {
    id: "glitch-dark-v2",
    name: "Neon Cyber",
    description: "Cyberpunk-inspired design with neon colors and futuristic elements",
    category: "creative",
    tags: ["Neon", "Cyberpunk", "Futuristic"],
    color: "from-pink-600 to-purple-600",
    component: GlitchDarkV2,
  },
  {
    id: "geometric-portfolio",
    name: "Geometric Modern",
    description: "Geometric, parallax design with floating navigation and modern cards",
    category: "creative",
    tags: ["Geometric", "Parallax", "Modern"],
    color: "from-yellow-500 to-orange-500",
    component: GeometricPortfolio,
  },
  {
    id: "editorial-portfolio",
    name: "Editorial Layout",
    description: "Editorial split-layout with parallax effects and sidebar navigation",
    category: "creative",
    tags: ["Editorial", "Split", "Elegant"],
    color: "from-indigo-600 to-blue-600",
    component: EditorialPortfolio,
  },
  {
    id: "floating-islands",
    name: "Floating Islands",
    description: "Unique floating card design with depth and modern aesthetics",
    category: "creative",
    tags: ["Floating", "Cards", "Unique"],
    color: "from-teal-500 to-green-500",
    component: FloatingIslandsPortfolio,
  },
  {
    id: "circular-portfolio",
    name: "Interactive 3D",
    description: "3D elements and interactive animations for an immersive experience",
    category: "interactive",
    tags: ["3D", "Interactive", "Immersive"],
    color: "from-orange-600 to-red-600",
    component: CircularPortfolio,
  },
  {
    id: "stacked-portfolio",
    name: "Stacked Cards",
    description: "Layered, card-stack interface with depth navigation and animated transitions",
    category: "interactive",
    tags: ["Stacked", "Cards", "Animated"],
    color: "from-violet-600 to-purple-600",
    component: StackedPortfolio,
  },
  {
    id: "morphing-portfolio",
    name: "Morphing Design",
    description: "Dynamic morphing elements with fluid animations and transitions",
    category: "interactive",
    tags: ["Morphing", "Dynamic", "Fluid"],
    color: "from-cyan-500 to-blue-500",
    component: MorphingPortfolio,
  },
  {
    id: "magnetic-portfolio",
    name: "Magnetic Interactive",
    description: "Interactive magnetic effects with hover animations and modern design",
    category: "interactive",
    tags: ["Magnetic", "Interactive", "Hover"],
    color: "from-rose-500 to-pink-500",
    component: MagneticPortfolio,
  },
  {
    id: "origami-portfolio",
    name: "Origami Art",
    description: "Artistic origami-inspired design with paper-fold animations",
    category: "creative",
    tags: ["Origami", "Artistic", "Paper-fold"],
    color: "from-amber-500 to-yellow-500",
    component: OrigamiPortfolio,
  },
]

export default function CustomizePage() {
  const router = useRouter()
  const { portfolioId } = router.query
  
  const [selectedTheme, setSelectedTheme] = useState("terminal-portfolio")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop")
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [previewMode, setPreviewMode] = useState(false)

  const filteredThemes =
    selectedCategory === "all" ? themes : themes.filter((theme) => theme.category === selectedCategory)

  const selectedThemeData = themes.find((theme) => theme.id === selectedTheme)

  useEffect(() => {
    if (portfolioId) {
      loadPortfolio()
    }
  }, [portfolioId])

  const loadPortfolio = async () => {
    try {
      // First, check localStorage for current portfolio data
      const storedPortfolio = localStorage.getItem('currentPortfolio')
      if (storedPortfolio) {
        const parsedPortfolio = JSON.parse(storedPortfolio)
        if (parsedPortfolio.id === portfolioId) {
          setPortfolioData(parsedPortfolio)
          setLoading(false)
          return
        }
      }

      // Check if Supabase is configured before trying to use it
      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase
          .from('portfolios')
          .select('*')
          .eq('id', portfolioId)
          .single()

        if (error) throw error
        setPortfolioData(data)
      } else {
        // If Supabase is not configured, use mock data
        throw new Error('Supabase not configured, using mock data')
      }
    } catch (error) {
      console.error('Error loading portfolio:', error)
      // For Phase 1, use mock data if database fails
      setPortfolioData({
        id: portfolioId,
        name: 'John Doe',
        headline: 'Software Engineer',
        email: 'john@example.com',
        summary: 'Passionate software engineer with 5+ years of experience building scalable web applications.',
        experience: [
          {
            title: 'Senior Software Engineer',
            company: 'Tech Corp',
            duration: '2021 - Present',
            description: 'Leading development of microservices architecture and mentoring junior developers.'
          }
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
        projects: []
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeploy = () => {
    if (portfolioData) {
      // Store selected theme for deployment
      localStorage.setItem('selectedTheme', selectedTheme)
      router.push(`/deploy?portfolioId=${portfolioData.id}&theme=${selectedTheme}`)
    }
  }

  const handleBack = () => {
    router.push('/')
  }

  const renderPreview = () => {
    if (!selectedThemeData || !portfolioData) return null
    
    const ThemeComponent = selectedThemeData.component
    return (
      <div className={cn(
        "transition-all duration-300 bg-white rounded-lg shadow-lg overflow-hidden",
        viewMode === "mobile" ? "max-w-sm mx-auto" : "w-full"
      )}>
        <ThemeComponent data={portfolioData} theme="default" />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-black">Loading your portfolio...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="icon" className="hover:bg-slate-100" onClick={handleBack}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    PortfolioGen
                  </h1>
                  <p className="text-sm text-black">Choose your perfect theme</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center bg-gray-100 rounded-2xl p-1.5 shadow-inner">
                <Button
                  variant={viewMode === "desktop" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("desktop")}
                  className={cn(
                    "h-9 px-4 rounded-xl transition-all duration-300 ease-out font-medium",
                    viewMode === "desktop" 
                      ? "bg-white text-black shadow-md shadow-black/10 scale-[1.02]" 
                      : "text-black hover:bg-white/50 hover:scale-[1.01]"
                  )}
                >
                  <Monitor className="h-4 w-4 mr-2" />
                  Desktop
                </Button>
                <Button
                  variant={viewMode === "mobile" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("mobile")}
                  className={cn(
                    "h-9 px-4 rounded-xl transition-all duration-300 ease-out font-medium",
                    viewMode === "mobile" 
                      ? "bg-white text-black shadow-md shadow-black/10 scale-[1.02]" 
                      : "text-black hover:bg-white/50 hover:scale-[1.01]"
                  )}
                >
                  <Smartphone className="h-4 w-4 mr-2" />
                  Mobile
                </Button>
              </div>

              <Button 
                variant="outline" 
                className="gap-2 h-10 px-4 bg-white text-black border-gray-300 rounded-xl transition-all duration-300 ease-out hover:bg-gray-50 hover:scale-[1.02] hover:shadow-md font-medium" 
                onClick={() => router.push('/upload')}
              >
                <Upload className="h-4 w-4" />
                Upload New PDF
              </Button>

              <Button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2 h-10 px-6 shadow-lg hover:shadow-xl rounded-xl transition-all duration-300 ease-out hover:scale-[1.02] font-medium" 
                onClick={handleDeploy}
              >
                Deploy Portfolio
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Categories */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-black">Categories</h3>
                <div className="space-y-2">
                  {themeCategories.map((category) => {
                    const categoryCount = category.id === "all" 
                      ? themes.length 
                      : themes.filter(theme => theme.category === category.id).length
                    
                    return (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"}
                        className={cn(
                          "w-full justify-between gap-3 h-12 rounded-xl transition-all duration-300 ease-out font-medium",
                          selectedCategory === category.id 
                            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]" 
                            : "text-black hover:bg-gray-100 hover:scale-[1.01] hover:shadow-sm",
                        )}
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <div className="flex items-center gap-3">
                          <category.icon className="h-4 w-4" />
                          {category.name}
                        </div>
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full font-medium",
                          selectedCategory === category.id
                            ? "bg-white/20 text-white"
                            : "bg-gray-200 text-gray-600"
                        )}>
                          {categoryCount}
                        </span>
                      </Button>
                    )
                  })}
                </div>
              </div>

              {/* Selected Theme Info */}
              {selectedThemeData && (
                <Card className="p-6 bg-white border-2 border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ease-out hover:scale-[1.01]">
                  <div className="space-y-4">
                    <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-r", selectedThemeData.color)} />
                    <div>
                      <h4 className="font-bold text-lg text-black">{selectedThemeData.name}</h4>
                      <p className="text-sm text-black mt-1">{selectedThemeData.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedThemeData.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs text-black bg-gray-200">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <Button 
                        className="w-full gap-2 bg-black text-white hover:bg-gray-800 rounded-xl transition-all duration-300 ease-out shadow-lg hover:shadow-xl hover:scale-[1.02] font-medium" 
                        onClick={() => setPreviewMode(!previewMode)}
                      >
                        <Eye className="h-4 w-4" />
                        {previewMode ? 'Hide Preview' : 'Preview Theme'}
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="w-full gap-2 bg-white text-black border-gray-300 hover:bg-gray-50 rounded-xl transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-md font-medium" 
                        onClick={() => {
                          if (selectedThemeData && portfolioData) {
                            const previewUrl = `/preview/${selectedThemeData.id}?portfolioId=${portfolioData.id || portfolioId}`
                            window.open(previewUrl, '_blank', 'noopener,noreferrer')
                          }
                        }}
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Open in New Tab
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {previewMode && portfolioData ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-black">Live Preview</h2>
                    <p className="text-black">Preview how your portfolio will look</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="text-black bg-white border-gray-300 rounded-xl transition-all duration-300 ease-out hover:bg-gray-50 hover:scale-[1.02] hover:shadow-md font-medium" 
                    onClick={() => setPreviewMode(false)}
                  >
                    Back to Themes
                  </Button>
                </div>
                <div className="bg-gray-100 p-8 rounded-2xl">
                  {renderPreview()}
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-black">Portfolio Themes</h2>
                  <p className="text-black">
                    Choose from our collection of professionally designed themes
                  </p>
                </div>

                {/* Theme Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredThemes.map((theme) => (
                    <Card
                      key={theme.id}
                      className={cn(
                        "group cursor-pointer transition-all duration-500 ease-out hover:shadow-2xl hover:-translate-y-2 overflow-hidden rounded-2xl border-2",
                        selectedTheme === theme.id 
                          ? "ring-4 ring-blue-500/30 shadow-2xl shadow-blue-500/20 scale-[1.03] border-blue-500" 
                          : "hover:shadow-xl hover:scale-[1.01] border-gray-200 hover:border-gray-300",
                      )}
                      onClick={() => setSelectedTheme(theme.id)}
                    >
                      <div className="relative">
                        {/* Preview Image */}
                        <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                          {/* Diagonal wireframe lines */}
                          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Corner to center lines */}
                            <line x1="0" y1="0" x2="200" y2="150" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="3 3"/>
                            <line x1="400" y1="0" x2="200" y2="150" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="3 3"/>
                            <line x1="0" y1="300" x2="200" y2="150" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="3 3"/>
                            <line x1="400" y1="300" x2="200" y2="150" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="3 3"/>
                          </svg>
                          
                          {/* Center circular placeholder */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm">
                              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          </div>
                          
                          {/* Theme color indicator in top right */}
                          <div className="absolute top-3 right-3">
                            <div className={cn("w-6 h-6 rounded-full bg-gradient-to-r", theme.color)} />
                          </div>

                          {/* Overlay */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <Button
                              size="sm"
                              className="opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out gap-2 bg-black text-white border border-black rounded-xl shadow-lg hover:scale-[1.05] hover:bg-gray-800 font-medium"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedTheme(theme.id)
                                setPreviewMode(true)
                              }}
                            >
                              <Play className="h-4 w-4" />
                              Preview
                            </Button>
                          </div>

                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex gap-2">
                            {theme.popular && (
                              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white gap-1">
                                <Star className="h-3 w-3" />
                                Popular
                              </Badge>
                            )}
                            {selectedTheme === theme.id && (
                              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">Selected</Badge>
                            )}
                          </div>

                          {/* Theme Color Indicator */}
                          <div
                            className={cn("absolute top-3 right-3 w-6 h-6 rounded-full bg-gradient-to-r", theme.color)}
                          />
                        </div>

                        {/* Content */}
                        <CardContent className="p-6">
                          <div className="space-y-3">
                            <div>
                              <h3 className="font-bold text-xl mb-1 text-black">{theme.name}</h3>
                              <p className="text-sm text-black">{theme.description}</p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {theme.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs text-black border-gray-300">
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="space-y-2 pt-2">
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1 gap-2 bg-white text-black border-gray-300 rounded-xl transition-all duration-300 ease-out hover:bg-gray-50 hover:scale-[1.02] hover:shadow-md font-medium"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedTheme(theme.id)
                                    setPreviewMode(true)
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                  Preview
                                </Button>
                                <Button
                                  size="sm"
                                  className={cn(
                                    "flex-1 gap-2 rounded-xl transition-all duration-300 ease-out font-medium",
                                    selectedTheme === theme.id 
                                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]" 
                                      : "bg-black text-white hover:bg-gray-800 hover:scale-[1.02] hover:shadow-lg",
                                  )}
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedTheme(theme.id)
                                  }}
                                >
                                  {selectedTheme === theme.id ? "Selected" : "Select"}
                                </Button>
                              </div>
                              
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="w-full gap-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-xl transition-all duration-300 ease-out hover:scale-[1.01] font-medium"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (portfolioData) {
                                    const previewUrl = `/preview/${theme.id}?portfolioId=${portfolioData.id || portfolioId}`
                                    window.open(previewUrl, '_blank', 'noopener,noreferrer')
                                  }
                                }}
                              >
                                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                Open in New Tab
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Coming Soon Section */}
                <Card className="mt-12 p-8 bg-gray-50 border-dashed border-2 border-gray-300 rounded-2xl hover:bg-gray-100/50 transition-all duration-300 ease-out">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                      <Sparkles className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 text-black">More Themes Coming Soon</h3>
                      <p className="text-black max-w-md mx-auto">
                        We're working on more amazing themes including custom color schemes, font options, and advanced
                        customization features.
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      className="gap-2 bg-white text-black border-gray-300 rounded-xl transition-all duration-300 ease-out hover:bg-gray-50 hover:scale-[1.02] hover:shadow-md font-medium"
                    >
                      <Sparkles className="h-4 w-4" />
                      Get Notified
                    </Button>
                  </div>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}