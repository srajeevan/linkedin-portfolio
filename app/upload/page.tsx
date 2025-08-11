'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Upload, Loader2, CheckCircle, AlertCircle, User, Crown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import FileUpload from '../../components/upload/FileUpload';

interface PortfolioData {
  id: string;
  name: string;
  headline?: string;
  email?: string;
  phone?: string;
  location?: string;
  summary?: string;
  experience?: any[];
  education?: any[];
  skills?: any[];
  projects?: any[];
  [key: string]: any;
}

interface UploadResult {
  success: boolean;
  portfolio: PortfolioData;
  message?: string;
}

export default function UploadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadStep, setUploadStep] = useState<'upload' | 'processing'>('upload');
  const { user, isGuest, guestSession } = useAuth();

  const handleFileUpload = async (uploadResult: UploadResult) => {
    setLoading(true);
    setUploadStep('processing');
    
    try {
      if (uploadResult.success) {
        // Store portfolio data in localStorage for the customize page
        localStorage.setItem('currentPortfolio', JSON.stringify(uploadResult.portfolio));
        
        // For guest users, also store in a temporary session
        if (isGuest && guestSession) {
          localStorage.setItem('guestPortfolio', JSON.stringify({
            ...uploadResult.portfolio,
            guestSession: guestSession,
            createdAt: new Date().toISOString()
          }));
        }
        
        // Simulate processing time for better UX (shorter delay)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Redirect directly to template selection
        router.push(`/customize?portfolioId=${uploadResult.portfolio.id}`);
      }
    } catch (error) {
      console.error('Error processing PDF:', error);
      setUploadStep('upload');
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.push('/');
  };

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
              <h1 className="text-lg font-semibold text-gray-900">LinkedIn Portfolio Generator</h1>
            </div>
            
            {/* Progress Steps */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${uploadStep === 'upload' ? 'bg-blue-500 text-white' : 'bg-green-100 text-green-600'}`}>
                  1
                </div>
                <span className="text-sm font-medium">Upload</span>
              </div>
              <div className="flex-1 h-0.5 bg-gray-200 mx-2 max-w-16">
                <div className={`h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-1000 ${uploadStep === 'processing' ? 'w-full' : 'w-0'}`}></div>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${uploadStep === 'processing' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  2
                </div>
                <span className="text-sm font-medium">Process & Select Template</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        {uploadStep === 'upload' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-sm font-medium mb-6">
                <Upload className="h-4 w-4 mr-2" />
                Upload Your LinkedIn PDF
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
                Transform Your LinkedIn Into a Portfolio
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
                Upload your LinkedIn PDF export and we'll instantly create beautiful portfolio templates for you
              </p>
              
              {isGuest && (
                <div className="max-w-3xl mx-auto bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6 mb-8">
                  <div className="flex items-center justify-center mb-4">
                    <User className="h-5 w-5 text-amber-600 mr-2" />
                    <h3 className="text-lg font-semibold text-amber-800">Guest Mode</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="text-amber-700">
                      <strong>What you can do:</strong>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Upload and parse your PDF</li>
                        <li>Preview all template designs</li>
                        <li>Customize templates</li>
                      </ul>
                    </div>
                    <div className="text-amber-700">
                      <strong>Sign up to unlock:</strong>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Deploy to live website</li>
                        <li>Save your portfolio</li>
                        <li>Access premium templates</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Link 
                      href="/auth/signup" 
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 text-sm font-medium"
                    >
                      <Crown className="h-4 w-4 mr-2" />
                      Create Free Account
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <FileUpload onFileUpload={handleFileUpload} />

            <div className="mt-12 text-center">
              <div className="inline-flex items-center px-4 py-2 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
                <AlertCircle className="h-4 w-4 mr-2" />
                <span>Export your LinkedIn profile as PDF for best results</span>
              </div>
            </div>
          </div>
        )}

        {uploadStep === 'processing' && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <Loader2 className="h-10 w-10 text-white animate-spin" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Processing Your Resume
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our AI is extracting your information and preparing beautiful templates...
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>PDF uploaded successfully</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-blue-600">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Extracting professional information...</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-blue-600">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Preparing template selection...</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}