"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/router"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { Button } from "../../components/ui/button"

// Import existing portfolio components
import BasicTemplate from '../../components/portfolio/BasicTemplate'
import MinimalistElegance from '../../components/portfolio/MinimalistElegance'
import DeveloperPortfolio from '../../components/portfolio/DeveloperPortfolio'
import MinimalistClassy from '../../components/portfolio/MinimalistClassy'
import MinimalistClassyV2 from '../../components/portfolio/MinimalistClassyV2'
import ModernClassyV5 from '../../components/portfolio/ModernClassyV5'
import GlitchDarkV2 from '../../components/portfolio/GlitchDarkV2'
import GeometricPortfolio from '../../components/portfolio/GeometricPortfolio'
import EditorialPortfolio from '../../components/portfolio/EditorialPortfolio'
import FloatingIslandsPortfolio from '../../components/portfolio/FloatingIslandsPortfolio'
import TerminalPortfolio from '../../components/portfolio/TerminalPortfolio'
import CircularPortfolio from '../../components/portfolio/CircularPortfolio'
import StackedPortfolio from '../../components/portfolio/StackedPortfolio'
import MorphingPortfolio from '../../components/portfolio/MorphingPortfolio'
import MagneticPortfolio from '../../components/portfolio/MagneticPortfolio'
import OrigamiPortfolio from '../../components/portfolio/OrigamiPortfolio'

import { supabase, isSupabaseConfigured } from '../../lib/supabase'

// Theme mapping
const themeComponents = {
  "basic": BasicTemplate,
  "minimalist-elegance": MinimalistElegance,
  "developer-portfolio": DeveloperPortfolio,
  "minimalist-classy": MinimalistClassy,
  "minimalist-classy-v2": MinimalistClassyV2,
  "modern-classy-v5": ModernClassyV5,
  "glitch-dark-v2": GlitchDarkV2,
  "geometric-portfolio": GeometricPortfolio,
  "editorial-portfolio": EditorialPortfolio,
  "floating-islands": FloatingIslandsPortfolio,
  "terminal-portfolio": TerminalPortfolio,
  "circular-portfolio": CircularPortfolio,
  "stacked-portfolio": StackedPortfolio,
  "morphing-portfolio": MorphingPortfolio,
  "magnetic-portfolio": MagneticPortfolio,
  "origami-portfolio": OrigamiPortfolio,
}

const themeNames = {
  "basic": "Basic Template",
  "minimalist-elegance": "Minimalist Elegance",
  "developer-portfolio": "Developer Portfolio",
  "minimalist-classy": "Minimalist Classy",
  "minimalist-classy-v2": "Glass Modern",
  "modern-classy-v5": "Modern Professional",
  "glitch-dark-v2": "Neon Cyber",
  "geometric-portfolio": "Geometric Modern",
  "editorial-portfolio": "Editorial Layout",
  "floating-islands": "Floating Islands",
  "terminal-portfolio": "Terminal Hacker",
  "circular-portfolio": "Interactive 3D",
  "stacked-portfolio": "Stacked Cards",
  "morphing-portfolio": "Morphing Design",
  "magnetic-portfolio": "Magnetic Interactive",
  "origami-portfolio": "Origami Art",
}

export default function PreviewPage() {
  const router = useRouter()
  const { themeId, portfolioId } = router.query
  
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (themeId && portfolioId) {
      loadPortfolio()
    }
  }, [themeId, portfolioId])

  const loadPortfolio = async () => {
    try {
      setLoading(true)
      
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

  const handleBack = () => {
    // Close the current tab and focus back to the original customize page
    window.close()
  }

  const ThemeComponent = themeComponents[themeId as string]
  const themeName = themeNames[themeId as string] || 'Unknown Theme'

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading preview...</p>
        </div>
      </div>
    )
  }

  if (error || !ThemeComponent) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ExternalLink className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Preview Error</h1>
          <p className="text-gray-600 mb-6">
            {!ThemeComponent ? `Theme "${themeId}" not found.` : 'Failed to load portfolio data.'}
          </p>
          <Button 
            onClick={handleBack}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="gap-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <ArrowLeft className="w-4 h-4" />
                Close Preview
              </Button>
              <div className="text-sm text-gray-500">|</div>
              <div>
                <h1 className="font-semibold text-gray-900">{themeName}</h1>
                <p className="text-sm text-gray-500">Preview Mode</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-500">
                Portfolio: {portfolioData?.name || 'Loading...'}
              </div>
              <Button
                size="sm"
                onClick={() => window.open(window.location.origin + `/customize?portfolioId=${portfolioId}`, '_blank')}
                className="gap-2 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <ExternalLink className="w-4 h-4" />
                Back to Customize
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Theme Preview */}
      <div className="bg-gray-50 min-h-[calc(100vh-73px)]">
        <div className="container mx-auto p-4">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <ThemeComponent data={portfolioData} theme="default" />
          </div>
        </div>
      </div>
    </div>
  )
}