import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, Palette, Eye, Sparkles, CheckCircle, Loader2, Download, Share2, Upload } from 'lucide-react';
import BasicTemplate from '../components/portfolio/BasicTemplate';
import MinimalistElegance from '../components/portfolio/MinimalistElegance';
import DeveloperPortfolio from '../components/portfolio/DeveloperPortfolio';
import Minimalist1 from '../components/portfolio/Minimalist1';
import Minimalist2 from '../components/portfolio/Minimalist2';
import MinimalistClassy from '../components/portfolio/MinimalistClassy';
import MinimalistClassyV2 from '../components/portfolio/MinimalistClassyV2';
import MinimalistClassyV3 from '../components/portfolio/MinimalistClassyV3';
import MinimalistClassyV4 from '../components/portfolio/MinimalistClassyV4';
import ModernClassyV5 from '../components/portfolio/ModernClassyV5';
import GlitchDark from '../components/portfolio/GlitchDark';
import GlitchDarkV2 from '../components/portfolio/GlitchDarkV2';
import GeometricPortfolio from '../components/portfolio/GeometricPortfolio';
import EditorialPortfolio from '../components/portfolio/EditorialPortfolio';
import FloatingIslandsPortfolio from '../components/portfolio/FloatingIslandsPortfolio';
import TerminalPortfolio from '../components/portfolio/TerminalPortfolio';
import CircularPortfolio from '../components/portfolio/CircularPortfolio';
import StackedPortfolio from '../components/portfolio/StackedPortfolio';
import MorphingPortfolio from '../components/portfolio/MorphingPortfolio';
import MagneticPortfolio from '../components/portfolio/MagneticPortfolio';
import OrigamiPortfolio from '../components/portfolio/OrigamiPortfolio';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function CustomizePage() {
  const router = useRouter();
  const { portfolioId } = router.query;
  
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  // Theme categories and organization
  const themeCategories = {
    'Minimalist & Clean': [
      {
        id: 'minimalist-elegance',
        name: 'Minimalist Elegance',
        description: 'Minimal, whitespace-heavy design with pastel accents and elegant typography.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-pink-400 to-rose-500',
          accent: 'bg-pink-100',
          text: 'text-gray-900',
        },
        font: 'Playfair Display, serif',
        minimalist: true,
      },
      {
        id: 'minimalist-classy',
        name: 'Minimalist Classy',
        description: 'Minimalist & classy layout with animated sections and dark/light mode.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-gray-800 to-white',
          accent: 'bg-blue-600',
          text: 'text-gray-900',
        },
        font: 'Inter, Playfair Display, sans-serif',
        minimalist: true,
      },
      {
        id: 'minimalist-classy-v2',
        name: 'Minimalist Classy V2',
        description: 'Refined, centered layout with timeless structure and soft gold accents.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-stone-100 to-white',
          accent: 'bg-amber-600',
          text: 'text-gray-900',
        },
        font: 'Playfair Display, Inter, serif',
        minimalist: true,
      },
    ],
    'Modern & Professional': [
      {
        id: 'modern',
        name: 'Modern',
        description: 'Clean, contemporary design with vibrant gradients and bold typography.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-blue-600 to-purple-600',
          accent: 'bg-blue-600',
          text: 'text-gray-900',
        },
        font: 'Inter, sans-serif',
      },
      {
        id: 'developer-portfolio',
        name: 'Developer Portfolio',
        description: 'Modern dark theme for professional developers with clean typography.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-blue-400 to-purple-400',
          accent: 'bg-blue-500',
          text: 'text-white',
          dark: 'bg-gray-900 text-white',
        },
        font: 'Inter, sans-serif',
        dark: true,
      },
      {
        id: 'modern-classy-v5',
        name: 'Modern Classy V5',
        description: 'Neo-brutalist, modular layout for creative technologists.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-stone-50 to-white',
          accent: 'bg-stone-400',
          text: 'text-gray-900',
        },
        font: 'Plus Jakarta Sans, sans-serif',
        brutalist: true,
      },
    ],
    'Creative & Artistic': [
      {
        id: 'geometric-portfolio',
        name: 'Geometric Portfolio',
        description: 'Geometric, parallax design with floating navigation and modern cards.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-amber-400 to-rose-400',
          accent: 'bg-amber-500',
          text: 'text-gray-900',
        },
        font: 'Inter, sans-serif',
        geometric: true,
      },
      {
        id: 'editorial-portfolio',
        name: 'Editorial Portfolio',
        description: 'Editorial split-layout with parallax effects and sidebar navigation.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-emerald-400 to-amber-400',
          accent: 'bg-emerald-500',
          text: 'text-gray-900',
        },
        font: 'Inter, Playfair Display, serif',
        editorial: true,
      },
      {
        id: 'origami-portfolio',
        name: 'Origami Portfolio',
        description: 'Japanese-inspired interface with paper folding effects and zen patterns.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-rose-400 via-pink-500 to-purple-500',
          accent: 'bg-rose-500',
          text: 'text-stone-900',
        },
        font: 'Noto Sans JP, Playfair Display, serif',
        origami: true,
      },
    ],
    'Interactive & Dynamic': [
      {
        id: 'floating-islands-portfolio',
        name: 'Floating Islands',
        description: 'Floating islands theme with glassmorphism and parallax animations.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-violet-500 to-purple-600',
          accent: 'bg-violet-500',
          text: 'text-gray-900',
        },
        font: 'Inter, JetBrains Mono, sans-serif',
        floating: true,
      },
      {
        id: 'morphing-portfolio',
        name: 'Morphing Portfolio',
        description: 'Fluid, morphing interface with animated blobs and glassmorphism effects.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-violet-500 via-purple-500 to-pink-500',
          accent: 'bg-violet-500',
          text: 'text-gray-900',
        },
        font: 'Inter, Outfit, sans-serif',
        morphing: true,
      },
      {
        id: 'magnetic-portfolio',
        name: 'Magnetic Portfolio',
        description: 'Physics-based interface with magnetic field visualizations and force simulations.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-blue-500 via-indigo-500 to-purple-500',
          accent: 'bg-blue-500',
          text: 'text-gray-900',
        },
        font: 'Inter, Space Mono, sans-serif',
        magnetic: true,
      },
    ],
    'Unique & Experimental': [
      {
        id: 'circular-portfolio',
        name: 'Circular Portfolio',
        description: 'Circular, orbital layout with interactive navigation and modern cards.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-violet-500 to-purple-600',
          accent: 'bg-violet-500',
          text: 'text-gray-900',
        },
        font: 'Inter, Orbitron, sans-serif',
        circular: true,
      },
      {
        id: 'stacked-portfolio',
        name: 'Stacked Portfolio',
        description: 'Layered, card-stack interface with depth navigation and animated transitions.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-indigo-500 via-purple-500 to-pink-500',
          accent: 'bg-indigo-500',
          text: 'text-gray-900',
        },
        font: 'Inter, Poppins, sans-serif',
        stacked: true,
      },
      {
        id: 'terminal-portfolio',
        name: 'Terminal Portfolio',
        description: 'Terminal-inspired interactive portfolio with command-line UI.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-black to-gray-900',
          accent: 'bg-green-400',
          text: 'text-green-400',
          dark: 'bg-black text-green-400',
        },
        font: 'JetBrains Mono, monospace',
        terminal: true,
      },
    ],
    'Dark & Edgy': [
      {
        id: 'glitch-dark-v2',
        name: 'Glitch Dark V2',
        description: 'Animated dark theme with glitch effects and bold gradients.',
        preview: '/api/placeholder/300/200',
        colors: {
          primary: 'from-gray-900 to-black',
          accent: 'bg-cyan-400',
          text: 'text-white',
          dark: 'bg-gray-900 text-white',
        },
        font: 'Inter, sans-serif',
        dark: true,
      },
    ],
  };

  // Flatten themes for backward compatibility
  const themes = Object.values(themeCategories).flat();

  const [selectedCategory, setSelectedCategory] = useState('Minimalist & Clean');
  const [selectedTheme, setSelectedTheme] = useState(themeCategories['Minimalist & Clean'][0]);
  const [previewMode, setPreviewMode] = useState('desktop');

  useEffect(() => {
    if (portfolioId) {
      loadPortfolio();
    }
  }, [portfolioId]);

  const loadPortfolio = async () => {
    try {
      // First, check localStorage for current portfolio data
      const storedPortfolio = localStorage.getItem('currentPortfolio');
      if (storedPortfolio) {
        const parsedPortfolio = JSON.parse(storedPortfolio);
        if (parsedPortfolio.id === portfolioId) {
          setPortfolioData(parsedPortfolio);
          return;
        }
      }

      // Check if Supabase is configured before trying to use it
      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase
          .from('portfolios')
          .select('*')
          .eq('id', portfolioId)
          .single();

        if (error) throw error;
        setPortfolioData(data);
      } else {
        // If Supabase is not configured, use mock data
        throw new Error('Supabase not configured, using mock data');
      }
    } catch (error) {
      console.error('Error loading portfolio:', error);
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
            startDate: '2022-01-01',
            description: 'Led development of microservices architecture serving 1M+ users.'
          }
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
        education: [
          {
            degree: 'Bachelor of Computer Science',
            school: 'University of Technology',
            startDate: '2016-09-01',
            endDate: '2020-05-01'
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme);
  };

  const handleDeploy = () => {
    router.push(`/deploy?portfolioId=${portfolioId}&theme=${selectedTheme.id}`);
  };

  const handleBack = () => {
    router.push('/upload');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  PortfolioGen
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Preview Mode Toggle */}
              <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    previewMode === 'desktop' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Desktop
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    previewMode === 'mobile' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Mobile
                </button>
              </div>

              {/* Upload New PDF Button */}
              <button
                onClick={() => router.push('/upload')}
                className="flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload New PDF
              </button>

              <button
                onClick={handleDeploy}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold"
              >
                Deploy
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-row gap-8">
          {/* Theme Selection Sidebar */}
          <div className="w-[320px] flex-shrink-0">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center mb-6">
                  <Palette className="h-6 w-6 text-blue-500 mr-3" />
                  <h2 className="text-xl font-bold text-gray-900">Choose Theme</h2>
                </div>

                {/* Category Tabs */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(themeCategories).map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setSelectedTheme(themeCategories[category][0]);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                          selectedCategory === category
                            ? 'bg-blue-500 text-white shadow-sm'
                            : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Current Category Themes */}
                <div className="space-y-3">
                  {themeCategories[selectedCategory].map((theme) => (
                    <div
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme)}
                      className={`relative p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                        selectedTheme.id === theme.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-6 bg-gradient-to-r ${theme.colors.primary} rounded-md flex-shrink-0`}></div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1 text-sm">{theme.name}</h3>
                          <p className="text-xs text-gray-600 leading-relaxed">{theme.description}</p>
                        </div>
                        {selectedTheme.id === theme.id && (
                          <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customization Panel Preview */}
                <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Coming in Phase 2
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center justify-between">
                      <span>Color Customization</span>
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Font Selection</span>
                      <span className="font-medium">Inter</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Avatar Upload</span>
                      <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  <button
                    onClick={handleDeploy}
                    className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold flex items-center justify-center"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Deploy Portfolio
                  </button>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center">
                      <Download className="h-4 w-4 mr-1" />
                      PDF
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Portfolio Preview */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-500 flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    Live Preview
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    className="px-3 py-1 text-xs font-medium rounded bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
                    onClick={() => {
                      const url = `/portfolio/${portfolioId}?theme=${selectedTheme.id}`;
                      window.open(url, '_blank');
                    }}
                  >
                    Open Full Screen
                  </button>
                  <span className="text-xs text-gray-400">
                    {portfolioData?.name?.toLowerCase().replace(/\s+/g, '-') || 'your-name'}.github.io
                  </span>
                </div>
              </div>
              <div className={`transition-all duration-300 ${
                previewMode === 'mobile'
                  ? 'max-w-sm mx-auto'
                  : 'w-full'
              }`}>
                <div className="max-h-[800px] overflow-y-auto">
                  {portfolioData && (
                    selectedTheme.id === 'minimalist-elegance' ? (
                      <MinimalistElegance data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'editorial-portfolio' ? (
                      <EditorialPortfolio data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'floating-islands-portfolio' ? (
                      <FloatingIslandsPortfolio portfolioData={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'minimalist-classy' ? (
                      <MinimalistClassy data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'developer-portfolio' ? (
                      <DeveloperPortfolio data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'minimalist-classy-v2' ? (
                      <MinimalistClassyV2 data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'modern-classy-v5' ? (
                      <ModernClassyV5 data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'glitch-dark-v2' ? (
                      <GlitchDarkV2 data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'geometric-portfolio' ? (
                      <GeometricPortfolio data={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'terminal-portfolio' ? (
                      <TerminalPortfolio portfolioData={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'circular-portfolio' ? (
                      <CircularPortfolio portfolioData={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'stacked-portfolio' ? (
                      <StackedPortfolio portfolioData={portfolioData} />
                    ) : selectedTheme.id === 'morphing-portfolio' ? (
                      <MorphingPortfolio portfolioData={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'magnetic-portfolio' ? (
                      <MagneticPortfolio portfolioData={portfolioData} theme={selectedTheme} />
                    ) : selectedTheme.id === 'origami-portfolio' ? (
                      <OrigamiPortfolio portfolioData={portfolioData} theme={selectedTheme} />
                    ) : (
                      <BasicTemplate data={portfolioData} theme={selectedTheme} />
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Preview Info */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Portfolio Ready!</h3>
                  <p className="text-blue-700 text-sm">
                    Your portfolio looks great! You can deploy it now or customize further in Phase 2.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
