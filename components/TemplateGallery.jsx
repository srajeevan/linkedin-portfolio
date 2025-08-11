import { useState } from 'react'
import { Crown, Lock, Eye, Check, Star } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

// Template configurations with pricing
const templates = [
  // Free templates
  {
    id: 'basic',
    name: 'Basic Template',
    description: 'Clean, professional design perfect for any field',
    category: 'free',
    tier: 'free',
    price: 0,
    tags: ['Clean', 'Professional', 'Simple'],
    color: 'from-slate-600 to-slate-800',
    preview: '/previews/basic.jpg'
  },
  {
    id: 'minimalist1',
    name: 'Minimalist 1',
    description: 'Elegant minimalist design with subtle animations',
    category: 'free', 
    tier: 'free',
    price: 0,
    tags: ['Minimal', 'Elegant', 'Clean'],
    color: 'from-gray-500 to-gray-700',
    preview: '/previews/minimalist1.jpg'
  },
  {
    id: 'minimalist2',
    name: 'Minimalist 2',
    description: 'Another take on minimalist design',
    category: 'free',
    tier: 'free', 
    price: 0,
    tags: ['Minimal', 'Modern', 'Simple'],
    color: 'from-blue-500 to-blue-700',
    preview: '/previews/minimalist2.jpg'
  },
  
  // Premium templates
  {
    id: 'circular',
    name: 'Circular Portfolio',
    description: 'Creative circular design with unique interactions',
    category: 'premium',
    tier: 'premium',
    price: 999,
    tags: ['Creative', 'Unique', 'Interactive'],
    color: 'from-purple-500 to-pink-500',
    preview: '/previews/circular.jpg',
    popular: true
  },
  {
    id: 'developer',
    name: 'Developer Portfolio',
    description: 'Perfect for developers with code-inspired design',
    category: 'premium',
    tier: 'premium',
    price: 999,
    tags: ['Developer', 'Dark', 'Modern'],
    color: 'from-blue-600 to-purple-600',
    preview: '/previews/developer.jpg'
  },
  {
    id: 'editorial',
    name: 'Editorial Portfolio',
    description: 'Magazine-style layout with editorial flair',
    category: 'premium',
    tier: 'premium',
    price: 1499,
    tags: ['Editorial', 'Creative', 'Magazine'],
    color: 'from-indigo-600 to-blue-600',
    preview: '/previews/editorial.jpg'
  },
  {
    id: 'floating-islands',
    name: 'Floating Islands',
    description: 'Unique floating card design with 3D effects',
    category: 'premium',
    tier: 'premium',
    price: 1999,
    tags: ['3D', 'Floating', 'Creative'],
    color: 'from-teal-500 to-green-500',
    preview: '/previews/floating-islands.jpg'
  },
  {
    id: 'geometric',
    name: 'Geometric Portfolio',
    description: 'Modern geometric patterns and shapes',
    category: 'premium',
    tier: 'premium',
    price: 1499,
    tags: ['Geometric', 'Modern', 'Patterns'],
    color: 'from-yellow-500 to-orange-500',
    preview: '/previews/geometric.jpg'
  },
  {
    id: 'glitch-dark',
    name: 'Glitch Dark',
    description: 'Cyberpunk-inspired with glitch effects',
    category: 'premium',
    tier: 'premium',
    price: 1999,
    tags: ['Cyberpunk', 'Dark', 'Glitch'],
    color: 'from-pink-600 to-purple-600',
    preview: '/previews/glitch-dark.jpg'
  },
  {
    id: 'magnetic',
    name: 'Magnetic Portfolio',
    description: 'Interactive magnetic hover effects',
    category: 'premium',
    tier: 'premium',
    price: 2499,
    tags: ['Interactive', 'Magnetic', 'Modern'],
    color: 'from-red-500 to-pink-500',
    preview: '/previews/magnetic.jpg',
    featured: true
  },
  {
    id: 'morphing',
    name: 'Morphing Portfolio',
    description: 'Dynamic morphing animations throughout',
    category: 'premium',
    tier: 'premium',
    price: 2999,
    tags: ['Morphing', 'Dynamic', 'Animated'],
    color: 'from-cyan-500 to-blue-500',
    preview: '/previews/morphing.jpg',
    featured: true
  },
  {
    id: 'sphere',
    name: 'Sphere Portfolio',
    description: '3D sphere interactions and animations',
    category: 'premium',
    tier: 'premium',
    price: 2999,
    tags: ['3D', 'Sphere', 'Interactive'],
    color: 'from-purple-600 to-blue-600',
    preview: '/previews/sphere.jpg',
    featured: true
  },
  {
    id: 'terminal',
    name: 'Terminal Portfolio',
    description: 'Terminal-inspired developer interface',
    category: 'premium',
    tier: 'premium',
    price: 1999,
    tags: ['Terminal', 'Developer', 'CLI'],
    color: 'from-green-600 to-emerald-600',
    preview: '/previews/terminal.jpg'
  }
]

export default function TemplateGallery({ onTemplateSelect, selectedTemplate }) {
  const [filterTier, setFilterTier] = useState('all') // 'all', 'free', 'premium'
  const [filterCategory, setFilterCategory] = useState('all')
  const { user, isGuest, hasTemplateAccess } = useAuth()
  
  const filteredTemplates = templates.filter(template => {
    const tierMatch = filterTier === 'all' || template.tier === filterTier
    const categoryMatch = filterCategory === 'all' || template.category === filterCategory
    return tierMatch && categoryMatch
  })
  
  const handleTemplateClick = (template) => {
    onTemplateSelect(template)
  }
  
  const formatPrice = (price) => {
    return `$${(price / 100).toFixed(2)}`
  }

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setFilterTier('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterTier === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Templates
          </button>
          <button
            onClick={() => setFilterTier('free')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterTier === 'free'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Free
          </button>
          <button
            onClick={() => setFilterTier('premium')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
              filterTier === 'premium'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Crown className="h-4 w-4" />
            Premium
          </button>
        </div>
        
        {isGuest && (
          <div className="text-sm text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
            Sign up to unlock premium templates
          </div>
        )}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => {
          const hasAccess = hasTemplateAccess(template.id)
          const isSelected = selectedTemplate?.id === template.id
          const isPremium = template.tier === 'premium'
          
          return (
            <div
              key={template.id}
              onClick={() => handleTemplateClick(template)}
              className={`group relative bg-white rounded-xl border-2 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                isSelected
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {/* Template Preview */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                <div className={`absolute inset-0 bg-gradient-to-br ${template.color} opacity-90`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-2xl font-bold mb-2">{template.name}</div>
                    <div className="text-sm opacity-80">Preview</div>
                  </div>
                </div>
                
                {/* Overlay indicators */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {template.popular && (
                    <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Popular
                    </span>
                  )}
                  {template.featured && (
                    <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Featured
                    </span>
                  )}
                  {template.tier === 'free' && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Free
                    </span>
                  )}
                </div>
                
                {/* Access indicator */}
                <div className="absolute top-3 right-3">
                  {isPremium && !hasAccess ? (
                    <div className="bg-black/70 text-white p-2 rounded-full">
                      <Lock className="h-4 w-4" />
                    </div>
                  ) : isSelected ? (
                    <div className="bg-blue-500 text-white p-2 rounded-full">
                      <Check className="h-4 w-4" />
                    </div>
                  ) : (
                    <div className="bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="h-4 w-4" />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Template Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {template.name}
                  </h3>
                  {isPremium && (
                    <div className="flex items-center gap-1 text-purple-600">
                      <Crown className="h-4 w-4" />
                      <span className="text-sm font-semibold">
                        {template.price === 0 ? 'Free' : formatPrice(template.price)}
                      </span>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {template.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {template.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Access Status */}
                <div className="text-sm">
                  {isPremium && !hasAccess ? (
                    <div className="text-amber-600 flex items-center gap-1">
                      <Lock className="h-4 w-4" />
                      {isGuest ? 'Sign up to unlock' : 'Premium template'}
                    </div>
                  ) : (
                    <div className="text-green-600 flex items-center gap-1">
                      <Check className="h-4 w-4" />
                      {isPremium ? 'Premium access' : 'Free to use'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 mb-4">No templates found for the selected filters</div>
          <button
            onClick={() => {
              setFilterTier('all')
              setFilterCategory('all')
            }}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}