import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Create client with fallback for development
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    })
  : null

// Server-side client with service role key
export const supabaseAdmin = supabaseUrl && process.env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : null

// Helper function to check if Supabase is configured
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey)
}

// Authentication helper functions
export const signInWithGoogle = async () => {
  if (!supabase) return { error: 'Supabase not configured' }
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`
    }
  })
  return { data, error }
}

export const signInWithGitHub = async () => {
  if (!supabase) return { error: 'Supabase not configured' }
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`
    }
  })
  return { data, error }
}

export const signInWithEmail = async (email, password) => {
  if (!supabase) return { error: 'Supabase not configured' }
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

export const signUpWithEmail = async (email, password, metadata = {}) => {
  if (!supabase) return { error: 'Supabase not configured' }
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata
    }
  })
  return { data, error }
}

export const signOut = async () => {
  if (!supabase) return { error: 'Supabase not configured' }
  
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  if (!supabase) return { user: null, session: null }
  
  const { data: { user }, error } = await supabase.auth.getUser()
  const { data: { session } } = await supabase.auth.getSession()
  
  return { user, session, error }
}

// Get user subscription status
export const getUserSubscription = async (userId) => {
  if (!supabase) return null
  
  const { data: subscription, error } = await supabase
    .from('user_subscriptions')
    .select(`
      *,
      subscription_plans (*)
    `)
    .eq('user_id', userId)
    .eq('status', 'active')
    .single()
  
  if (error) return null
  return subscription
}

// Check if user has access to template
export const hasTemplateAccess = async (userId, templateId) => {
  if (!supabase) return false
  
  // Get template info
  const { data: template } = await supabase
    .from('templates')
    .select('category, price')
    .eq('id', templateId)
    .single()
  
  if (!template) return false
  
  // Free templates are always accessible
  if (template.category === 'free') return true
  
  // Check if user has active subscription
  const subscription = await getUserSubscription(userId)
  if (subscription && subscription.subscription_plans.features?.templates === 'all') {
    return true
  }
  
  // Check if user purchased this specific template
  const { data: purchase } = await supabase
    .from('user_template_purchases')
    .select('id')
    .eq('user_id', userId)
    .eq('template_id', templateId)
    .single()
  
  return !!purchase
}
