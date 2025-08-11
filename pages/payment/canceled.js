import { useRouter } from 'next/router'
import Link from 'next/link'
import { XCircle, ArrowRight, ArrowLeft } from 'lucide-react'

export default function PaymentCanceled() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Cancel Icon */}
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <XCircle className="h-12 w-12 text-red-600" />
          </div>

          {/* Cancel Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Canceled
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            No worries! Your payment has been canceled and no charges were made to your account.
          </p>

          {/* Why Users Cancel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 text-left">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Need Help Deciding?
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <strong>Try our free plan first</strong> - Access 3 basic templates and see how the platform works
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <strong>30-day money back guarantee</strong> - Full refund if you're not satisfied
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <strong>Start with individual templates</strong> - Buy only the templates you need
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <strong>Questions?</strong> Contact us at support@portfoliogen.com
                </div>
              </div>
            </div>
          </div>

          {/* Special Offer */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              🎯 Limited Time Offer
            </h3>
            <p className="text-gray-600 mb-4">
              Get 20% off your first month with code <strong>WELCOME20</strong>
            </p>
            <p className="text-sm text-gray-500">
              Valid for the next 24 hours
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.back()}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Try Again with Discount
            </button>
            
            <Link
              href="/upload"
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
            >
              Start with Free Plan
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Alternative Options */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Other Ways to Get Started
            </h4>
            
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <Link
                href="/upload"
                className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                <h5 className="font-medium text-gray-900 mb-2">Free Plan</h5>
                <p className="text-gray-600">3 basic templates, 3 deployments/month</p>
              </Link>
              
              <Link
                href="/templates"
                className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                <h5 className="font-medium text-gray-900 mb-2">Individual Templates</h5>
                <p className="text-gray-600">Buy only the templates you need</p>
              </Link>
              
              <Link
                href="/contact"
                className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                <h5 className="font-medium text-gray-900 mb-2">Contact Sales</h5>
                <p className="text-gray-600">Custom plans for teams</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}