import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Crown, Check, Star } from 'lucide-react'
import PricingPlans from '../components/PricingPlans'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </Link>
              <h1 className="text-lg font-semibold text-gray-900">Pricing Plans</h1>
            </div>
            
            <Link
              href="/auth/signin"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <PricingPlans />
      </div>

      {/* FAQ Section */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Can I try before I buy?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Absolutely! You can upload your PDF and preview all templates for free. 
                    No credit card required for the free plan.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    What's included in the free plan?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    The free plan includes 3 basic templates, PDF parsing, and 3 deployments per month. 
                    Perfect for getting started!
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Can I cancel my subscription anytime?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Yes, you can cancel your Pro subscription at any time. 
                    You'll continue to have access until the end of your current billing period.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Is the Lifetime plan really lifetime?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Yes! One payment gets you lifetime access to all current and future templates, 
                    with no recurring fees ever.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    What payment methods do you accept?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    We accept all major credit cards through Stripe. 
                    Your payment information is secure and never stored on our servers.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Do you offer refunds?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Yes, we offer a 30-day money-back guarantee on all plans. 
                    If you're not satisfied, we'll refund your purchase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Crown className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">PortfolioGen</span>
            </div>
            <div className="text-gray-600 text-sm">
              © 2024 PortfolioGen. Built with ❤️ using Next.js and Tailwind CSS.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}