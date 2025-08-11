'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Upload, Palette, Github, Sparkles, CheckCircle, Star, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { signOut } from '../lib/supabase';

export default function LandingPage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const { user, loading, isGuest, subscription } = useAuth();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleGetStarted = () => {
    router.push('/upload');
  };

  const handleSignOut = async () => {
    await signOut();
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                PortfolioGen
              </span>
            </div>
            
            {loading ? (
              <div className="animate-pulse bg-gray-200 h-10 w-24 rounded-lg"></div>
            ) : (
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    {subscription && (
                      <span className="text-xs px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium">
                        {subscription.subscription_plans.name}
                      </span>
                    )}
                    <div className="flex items-center space-x-2 text-gray-700">
                      <User className="h-4 w-4" />
                      <span className="text-sm font-medium">{user.user_metadata?.name || user.email}</span>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-all duration-200 text-sm font-medium"
                    >
                      <LogOut className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleGetStarted}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                    >
                      Dashboard
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full font-medium">
                      Guest Mode
                    </span>
                    <Link
                      href="/auth/signin"
                      className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-all duration-200 text-sm font-medium"
                    >
                      Sign In
                    </Link>
                    <button
                      onClick={handleGetStarted}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 text-sm font-medium"
                    >
                      Try Free
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-sm font-medium mb-8">
            <Sparkles className="h-4 w-4 mr-2" />
            Transform your LinkedIn PDF into a stunning portfolio
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6 leading-tight">
            Your Resume,
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Beautifully Deployed
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Upload your LinkedIn PDF, choose from stunning themes, and deploy your portfolio to GitHub Pages in seconds. 
            No coding required.
          </p>
          
          {isGuest && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8 max-w-2xl mx-auto">
              <p className="text-blue-700 text-sm">
                <strong>Guest Mode:</strong> Upload your PDF and preview templates for free. 
                <Link href="/auth/signup" className="font-semibold underline hover:text-blue-800">
                  Create an account
                </Link> to deploy your portfolio and access premium features.
              </p>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleGetStarted}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold text-lg flex items-center"
            >
              Create Your Portfolio
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium text-lg">
              View Examples
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything you need to shine online
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From PDF upload to live deployment, we've got every step covered
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Upload,
              title: "Smart PDF Parsing",
              description: "Upload your LinkedIn PDF and watch as we intelligently extract all your professional information",
              color: "from-blue-500 to-cyan-500"
            },
            {
              icon: Palette,
              title: "Beautiful Themes",
              description: "Choose from professionally designed themes and customize colors, fonts, and layouts to match your style",
              color: "from-purple-500 to-pink-500"
            },
            {
              icon: Github,
              title: "One-Click Deploy",
              description: "Deploy directly to GitHub Pages with automatic repository creation and live URL generation",
              color: "from-green-500 to-emerald-500"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className={`group p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            From PDF to Portfolio in 3 Steps
          </h2>
          <p className="text-xl text-gray-600">
            It's never been easier to create a professional portfolio
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 hidden md:block"></div>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
              {[
                {
                  step: "01",
                  title: "Upload PDF",
                  description: "Drop your LinkedIn resume PDF and let our AI parse your professional information",
                  color: "bg-blue-500"
                },
                {
                  step: "02", 
                  title: "Customize",
                  description: "Choose themes, customize colors and fonts, and preview your portfolio in real-time",
                  color: "bg-purple-500"
                },
                {
                  step: "03",
                  title: "Deploy",
                  description: "Connect GitHub and deploy your portfolio to GitHub Pages with a single click",
                  color: "bg-green-500"
                }
              ].map((step, index) => (
                <div key={index} className="text-center relative">
                  <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-6 shadow-lg`}>
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Loved by professionals worldwide
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Sarah Chen",
              role: "Software Engineer",
              content: "Created my portfolio in minutes! The themes are beautiful and the deployment was seamless.",
              avatar: "SC"
            },
            {
              name: "Marcus Johnson", 
              role: "Product Designer",
              content: "Finally, a tool that makes portfolio creation effortless. The AI parsing is incredibly accurate.",
              avatar: "MJ"
            },
            {
              name: "Elena Rodriguez",
              role: "Data Scientist", 
              content: "Love how professional my portfolio looks. Got multiple interview requests after sharing it!",
              avatar: "ER"
            }
          ].map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to create your portfolio?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of professionals who've already created stunning portfolios
          </p>
          <button
            onClick={handleGetStarted}
            className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-50 transition-all duration-200 font-semibold text-lg inline-flex items-center"
          >
            Get Started for Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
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
  );
}
