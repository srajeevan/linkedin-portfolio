import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Crown, Download } from 'lucide-react'

export default function PaymentSuccess() {
  const router = useRouter()
  const { session_id } = router.query
  const [sessionData, setSessionData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session_id) {
      fetchSessionData()
    }
  }, [session_id])

  const fetchSessionData = async () => {
    try {
      // In a real implementation, you'd fetch session data from your API
      // For now, we'll simulate success
      setSessionData({
        mode: 'subscription', // or 'payment'
        amount_total: 999,
        customer_details: {
          email: 'user@example.com'
        }
      })
    } catch (error) {
      console.error('Error fetching session data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          {/* Success Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Successful! 🎉
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            Thank you for your purchase. Your account has been upgraded and you now have access to premium features.
          </p>

          {/* Purchase Details */}
          {sessionData && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                Purchase Details
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-medium">Credit Card</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">
                    ${(sessionData.amount_total / 100).toFixed(2)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium">
                    {sessionData.mode === 'subscription' ? 'Monthly Subscription' : 'One-time Payment'}
                  </span>
                </div>
                
                {sessionData.customer_details?.email && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{sessionData.customer_details.email}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* What's Next */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center">
              <Crown className="h-5 w-5 text-purple-600 mr-2" />
              What's Next?
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <div className="font-medium text-gray-900 mb-2">Access Premium Templates</div>
                <p className="text-gray-600">
                  All premium templates are now unlocked in your account
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-4">
                <div className="font-medium text-gray-900 mb-2">Unlimited Deployments</div>
                <p className="text-gray-600">
                  Deploy your portfolios without limits
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/upload"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium"
            >
              Create Portfolio
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
            >
              Back to Home
            </Link>
          </div>

          {/* Receipt */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              A receipt has been sent to your email address.
            </p>
            
            <div className="text-xs text-gray-400">
              If you have any questions, please contact us at support@portfoliogen.com
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}