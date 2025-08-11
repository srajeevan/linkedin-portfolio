import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, getCurrentUser, getUserSubscription } from '../lib/supabase'
import { v4 as uuidv4 } from 'uuid'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading] = useState(true)
  const [guestSession, setGuestSession] = useState(null)

  useEffect(() => {
    // Get initial session
    getCurrentUser().then(({ user, session }) => {
      setUser(user)
      setSession(session)
      
      if (user) {
        getUserSubscription(user.id).then(setSubscription)
      } else {
        // Create guest session if no user
        createGuestSession()
      }
      
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase?.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user || null)
        
        if (session?.user) {
          const userSubscription = await getUserSubscription(session.user.id)
          setSubscription(userSubscription)
          // Clear guest session when user logs in
          setGuestSession(null)
          if (typeof window !== 'undefined') {
            localStorage.removeItem('guestSession')
          }
        } else {
          setSubscription(null)
          createGuestSession()
        }
        
        setLoading(false)
      }
    ) || { data: { subscription: null } }

    return () => subscription?.unsubscribe()
  }, [])

  const createGuestSession = () => {
    if (typeof window !== 'undefined') {
      let guestId = localStorage.getItem('guestSession')
      if (!guestId) {
        guestId = uuidv4()
        localStorage.setItem('guestSession', guestId)
      }
      setGuestSession(guestId)
    }
  }

  const hasTemplateAccess = (templateId) => {
    // Always allow free templates
    const freeTemplates = ['basic', 'minimalist1', 'minimalist2']
    if (freeTemplates.includes(templateId)) {
      return true
    }

    // If not logged in, no access to premium templates
    if (!user) {
      return false
    }

    // Check subscription access
    if (subscription?.subscription_plans?.features?.templates === 'all') {
      return true
    }

    // Check individual purchases (you'd need to implement this check)
    return false
  }

  const canDeploy = () => {
    // Guest users cannot deploy
    if (!user) {
      return false
    }

    // Free users have limited deployments
    if (!subscription) {
      return true // Allow some free deployments
    }

    return true
  }

  const getAvailableTemplates = () => {
    const allTemplates = [
      { id: 'basic', name: 'Basic Template', category: 'free' },
      { id: 'minimalist1', name: 'Minimalist 1', category: 'free' },
      { id: 'minimalist2', name: 'Minimalist 2', category: 'free' },
      { id: 'circular', name: 'Circular Portfolio', category: 'premium', price: 999 },
      { id: 'developer', name: 'Developer Portfolio', category: 'premium', price: 999 },
      { id: 'editorial', name: 'Editorial Portfolio', category: 'premium', price: 1499 },
      { id: 'floating-islands', name: 'Floating Islands', category: 'premium', price: 1999 },
      { id: 'geometric', name: 'Geometric Portfolio', category: 'premium', price: 1499 },
      { id: 'glitch-dark', name: 'Glitch Dark', category: 'premium', price: 1999 },
      { id: 'glitch-dark-v2', name: 'Glitch Dark V2', category: 'premium', price: 1999 },
      { id: 'magnetic', name: 'Magnetic Portfolio', category: 'premium', price: 2499 },
      { id: 'minimalist-classy', name: 'Minimalist Classy', category: 'premium', price: 1299 },
      { id: 'minimalist-classy-v2', name: 'Minimalist Classy V2', category: 'premium', price: 1299 },
      { id: 'minimalist-classy-v3', name: 'Minimalist Classy V3', category: 'premium', price: 1299 },
      { id: 'minimalist-classy-v4', name: 'Minimalist Classy V4', category: 'premium', price: 1299 },
      { id: 'minimalist-elegance', name: 'Minimalist Elegance', category: 'premium', price: 1499 },
      { id: 'modern-classy-v5', name: 'Modern Classy V5', category: 'premium', price: 1999 },
      { id: 'morphing', name: 'Morphing Portfolio', category: 'premium', price: 2999 },
      { id: 'origami', name: 'Origami Portfolio', category: 'premium', price: 1999 },
      { id: 'osama-modern', name: 'Osama Modern', category: 'premium', price: 1499 },
      { id: 'sphere', name: 'Sphere Portfolio', category: 'premium', price: 2999 },
      { id: 'stacked', name: 'Stacked Portfolio', category: 'premium', price: 1299 },
      { id: 'terminal', name: 'Terminal Portfolio', category: 'premium', price: 1999 }
    ]

    return allTemplates.map(template => ({
      ...template,
      hasAccess: hasTemplateAccess(template.id),
      canPreview: true // All templates can be previewed
    }))
  }

  const value = {
    user,
    session,
    subscription,
    loading,
    guestSession,
    hasTemplateAccess,
    canDeploy,
    getAvailableTemplates,
    isGuest: !user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}