import { useState } from 'react'
import { Check, Crown, Zap, Star, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { getStripe } from '../lib/stripe'

const plans = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for getting started',
    price: 0,
    billing: 'forever',
    stripePrice: null,
    features: [
      '3 basic templates',
      '3 deployments per month',
      'LinkedIn PDF parsing',
      'Basic customization',
      'Community support'
    ],
    limitations: [
      'No premium templates',
      'Limited deployments',
      'Basic features only'
    ],
    buttonText: 'Get Started Free',
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For professionals who want it all',
    price: 999,
    billing: 'month',
    stripePrice: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID,
    features: [
      'All premium templates',
      'Unlimited deployments',
      'Advanced customization',
      'Custom domain support',
      'Priority support',
      'Analytics dashboard',
      'SEO optimization',
      'No branding'
    ],
    buttonText: 'Start Pro Trial',
    popular: true
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    description: 'One payment, lifetime access',
    price: 4999,
    billing: 'once',
    stripePrice: process.env.NEXT_PUBLIC_STRIPE_LIFETIME_PRICE_ID,
    features: [
      'Everything in Pro',
      'Lifetime updates',
      'Priority feature requests',
      'Exclusive templates',
      'Direct developer access',
      'Commercial license',
      'White-label option'
    ],
    buttonText: 'Get Lifetime Access',
    popular: false,
    badge: 'Best Value'
  }
]

const templatePrices = [
  { id: 'circular', name: 'Circular Portfolio', price: 999 },
  { id: 'developer', name: 'Developer Portfolio', price: 999 },
  { id: 'editorial', name: 'Editorial Portfolio', price: 1499 },
  { id: 'floating-islands', name: 'Floating Islands', price: 1999 },
  { id: 'geometric', name: 'Geometric Portfolio', price: 1499 },
  { id: 'glitch-dark', name: 'Glitch Dark', price: 1999 },
  { id: 'magnetic', name: 'Magnetic Portfolio', price: 2499 },
  { id: 'morphing', name: 'Morphing Portfolio', price: 2999 },
  { id: 'sphere', name: 'Sphere Portfolio', price: 2999 },
  { id: 'terminal', name: 'Terminal Portfolio', price: 1999 }
]

export default function PricingPlans() {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [loading, setLoading] = useState(null)
  const { user, isGuest } = useAuth()

  const handlePlanSelect = async (plan) => {
    if (plan.id === 'free') {
      // Redirect to sign up for free plan
      if (isGuest) {
        window.location.href = '/auth/signup'
      }
      return
    }

    if (isGuest) {
      window.location.href = '/auth/signin'
      return
    }

    setLoading(plan.id)

    try {
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: plan.stripePrice,
          userId: user.id,
          planType: plan.billing === 'once' ? 'one_time' : 'subscription'
        }),
      })

      const { sessionId, url } = await response.json()

      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Error creating checkout session:', error)
    } finally {
      setLoading(null)
    }
  }

  const formatPrice = (price, billing) => {
    if (price === 0) return 'Free'
    
    const formattedPrice = `$${(price / 100).toFixed(0)}`
    
    if (billing === 'once') return formattedPrice
    return `${formattedPrice}/${billing}`
  }

  const calculateSavings = (templateIds) => {
    const totalCost = templateIds.reduce((sum, id) => {
      const template = templatePrices.find(t => t.id === id)
      return sum + (template?.price || 0)
    }, 0)
    return totalCost
  }

  return (
    <div className="py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Choose Your Plan
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Start free and upgrade when you need more templates and features
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white rounded-2xl border-2 p-8 ${
              plan.popular
                ? 'border-blue-500 shadow-lg scale-105'
                : 'border-gray-200 hover:border-gray-300'
            } transition-all duration-300`}
          >
            {/* Badge */}
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}
            
            {plan.badge && !plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                  {plan.badge}
                </span>
              </div>
            )}

            {/* Plan Header */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-4">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">
                  {formatPrice(plan.price, plan.billing).split('/')[0]}
                </span>
                {plan.billing !== 'forever' && plan.billing !== 'once' && (
                  <span className="text-gray-600 ml-1">/{plan.billing}</span>
                )}
                {plan.billing === 'once' && (
                  <div className="text-sm text-gray-500 mt-1">One-time payment</div>
                )}
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={() => handlePlanSelect(plan)}
              disabled={loading === plan.id}
              className={`w-full py-3 px-6 rounded-lg font-semibold text-sm transition-all duration-200 ${
                plan.popular
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : plan.id === 'free'
                  ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              } disabled:opacity-50`}
            >
              {loading === plan.id ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : (
                plan.buttonText
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Individual Template Pricing */}
      <div className="border-t border-gray-200 pt-16">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Or Buy Individual Templates
          </h3>
          <p className="text-gray-600">
            Purchase specific premium templates one at a time
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {templatePrices.map((template) => (
            <div
              key={template.id}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
            >
              <div className="text-center">
                <h4 className="font-semibold text-gray-900 text-sm mb-2">
                  {template.name}
                </h4>
                <div className="text-xl font-bold text-gray-900 mb-3">
                  ${(template.price / 100).toFixed(0)}
                </div>
                <button
                  className="w-full py-2 px-3 bg-gray-100 text-gray-900 rounded hover:bg-gray-200 transition-colors text-sm font-medium"
                  onClick={() => {
                    // Handle individual template purchase
                    console.log('Purchase template:', template.id)
                  }}
                >
                  Buy Template
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
            <Star className="h-5 w-5 text-blue-500 mr-2" />
            <span className="text-blue-700 text-sm">
              Save over ${((calculateSavings(templatePrices.map(t => t.id)) - 4999) / 100).toFixed(0)} 
              with the Lifetime plan compared to buying all templates individually
            </span>
          </div>
        </div>
      </div>

      {/* FAQ or Additional Info */}
      <div className="text-center mt-16">
        <div className="bg-gray-50 rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            30-Day Money Back Guarantee
          </h3>
          <p className="text-gray-600">
            Not satisfied? Get a full refund within 30 days, no questions asked.
            All plans include email support and regular updates.
          </p>
        </div>
      </div>
    </div>
  )
}