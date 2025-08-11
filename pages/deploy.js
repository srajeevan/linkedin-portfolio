import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, Github, ExternalLink, CheckCircle, Sparkles, Copy, QrCode, Loader2, Rocket, Star, Heart } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function DeployPage() {
  const router = useRouter();
  const { portfolioId, theme, github_connected, github_username, error } = router.query;
  
  const [deployStep, setDeployStep] = useState('connect'); // 'connect', 'deploying', 'success'
  const [deployedUrl, setDeployedUrl] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [portfolioData, setPortfolioData] = useState(null);
  const [deploymentResult, setDeploymentResult] = useState(null);

  useEffect(() => {
    if (portfolioId) {
      loadPortfolio();
    }
    
    // Handle GitHub connection status
    if (github_connected === 'true') {
      setDeployStep('ready');
    }
    
    // Handle errors
    if (error === 'github_auth_failed') {
      alert('GitHub authentication failed. Please try again.');
    }
  }, [portfolioId, github_connected, error]);

  const loadPortfolio = async () => {
    try {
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
    }
  };

  const generatePortfolioUrl = (name) => {
    if (!name) return 'https://your-name.github.io/portfolio';
    
    // Convert name to GitHub username format (lowercase, replace spaces with hyphens)
    const githubUsername = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    return `http://localhost:3003/portfolio/${portfolioId}`;
  };

  const handleGitHubConnect = () => {
    // Redirect to GitHub OAuth with portfolio ID
    window.location.href = `/api/auth/github?portfolioId=${portfolioId}`;
  };

  const handleDeploy = async () => {
    setDeployStep('deploying');
    
    try {
      const response = await fetch('/api/deploy-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ portfolioId }),
      });

      const result = await response.json();

      if (result.success) {
        setDeployedUrl(result.liveUrl);
        setDeploymentResult(result);
        setDeployStep('success');
        setShowConfetti(true);
        
        // Hide confetti after animation
        setTimeout(() => setShowConfetti(false), 3000);
      } else {
        throw new Error(result.error || 'Deployment failed');
      }
    } catch (error) {
      console.error('Deployment failed:', error);
      alert('Deployment failed: ' + error.message);
      setDeployStep('connect');
    }
  };

  const handleBack = () => {
    router.push(`/customize?portfolioId=${portfolioId}`);
  };

  const handleCreateNew = () => {
    router.push('/upload');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Could add a toast notification here
  };

  const generateQRCode = async (url) => {
    try {
      const response = await fetch('/api/generate-qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, size: 300 }),
      });

      const result = await response.json();

      if (result.success) {
        // Create a modal or new window to show QR code
        const qrWindow = window.open('', '_blank', 'width=400,height=500');
        qrWindow.document.write(`
          <html>
            <head>
              <title>QR Code - Portfolio</title>
              <style>
                body { 
                  font-family: Arial, sans-serif; 
                  text-align: center; 
                  padding: 20px; 
                  background: #f8f9fa;
                }
                .container {
                  background: white;
                  padding: 30px;
                  border-radius: 12px;
                  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                  max-width: 350px;
                  margin: 0 auto;
                }
                h2 { color: #333; margin-bottom: 20px; }
                img { margin: 20px 0; border-radius: 8px; }
                p { color: #666; font-size: 14px; margin-bottom: 20px; }
                button {
                  background: #3B82F6;
                  color: white;
                  border: none;
                  padding: 10px 20px;
                  border-radius: 6px;
                  cursor: pointer;
                  font-size: 14px;
                }
                button:hover { background: #2563EB; }
              </style>
            </head>
            <body>
              <div class="container">
                <h2>📱 Share Your Portfolio</h2>
                <img src="${result.qrCode}" alt="QR Code" />
                <p>Scan this QR code to visit your portfolio</p>
                <button onclick="window.print()">Print QR Code</button>
              </div>
            </body>
          </html>
        `);
      }
    } catch (error) {
      console.error('QR code generation failed:', error);
      alert('Failed to generate QR code');
    }
  };

  const ConfettiAnimation = () => (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        >
          <div className={`w-2 h-2 ${
            ['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-green-500', 'bg-yellow-500'][Math.floor(Math.random() * 5)]
          } rounded-full`}></div>
        </div>
      ))}
    </div>
  );

  if (deployStep === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
        {showConfetti && <ConfettiAnimation />}
        
        {/* Navigation */}
        <nav className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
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
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* Success Animation */}
            <div className="relative mb-8">
              <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Rocket className="h-16 w-16 text-white" />
              </div>
              <div className="absolute inset-0 w-32 h-32 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-ping opacity-20"></div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              🎉 Portfolio Deployed!
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Congratulations! Your portfolio is now live and ready to impress potential employers and clients.
            </p>

            {/* Deployed URL Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <ExternalLink className="h-6 w-6 text-green-500 mr-2" />
                <span className="text-lg font-semibold text-gray-900">Your Live Portfolio</span>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <a
                    href={deployedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium text-lg break-all"
                  >
                    {deployedUrl}
                  </a>
                  <button
                    onClick={() => copyToClipboard(deployedUrl)}
                    className="ml-3 p-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                    title="Copy URL"
                  >
                    <Copy className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href={deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold flex items-center justify-center"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit Site
                </a>
                <button
                  onClick={() => copyToClipboard(deployedUrl)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium flex items-center justify-center"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Link
                </button>
                <button 
                  onClick={() => generateQRCode(deployedUrl)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium flex items-center justify-center"
                >
                  <QrCode className="h-4 w-4 mr-2" />
                  QR Code
                </button>
              </div>
            </div>

            {/* Stats & Features */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Fully Responsive</h3>
                <p className="text-gray-600 text-sm">Looks perfect on desktop, tablet, and mobile devices</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Rocket className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Lightning Fast</h3>
                <p className="text-gray-600 text-sm">Optimized for speed and SEO performance</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Github className="h-6 w-6 text-purple-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">GitHub Hosted</h3>
                <p className="text-gray-600 text-sm">Free hosting with automatic SSL certificate</p>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Next?</h2>
              
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Share Your Portfolio</h3>
                      <p className="text-gray-600 text-sm">Add the link to your LinkedIn, resume, and email signature</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Keep It Updated</h3>
                      <p className="text-gray-600 text-sm">Upload new PDFs as your experience grows</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Customize Further</h3>
                      <p className="text-gray-600 text-sm">More themes and customization options coming in Phase 2</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Get Feedback</h3>
                      <p className="text-gray-600 text-sm">Share with friends and colleagues for input</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCreateNew}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold flex items-center justify-center"
              >
                <Sparkles className="h-5 w-5 mr-2" />
                Create Another Portfolio
              </button>
              <button
                onClick={handleBack}
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Back to Customize
              </button>
            </div>

            {/* Footer Message */}
            <div className="mt-16 p-6 bg-white rounded-xl border border-gray-200 max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-3">
                <Heart className="h-5 w-5 text-red-500 mr-2" />
                <span className="font-semibold text-gray-900">Thank you for using PortfolioGen!</span>
              </div>
              <p className="text-gray-600 text-sm">
                We'd love to hear your feedback. Follow us for updates on new features and themes.
              </p>
              <div className="flex justify-center space-x-4 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (deployStep === 'deploying') {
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
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
                <Rocket className="h-12 w-12 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Deploying Your Portfolio
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We're setting up your GitHub repository and deploying your portfolio...
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>GitHub repository created</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>Portfolio files generated</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-blue-600">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Deploying to GitHub Pages...</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-400">
                  <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                  <span>Setting up custom domain</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-xl">
                <p className="text-blue-700 text-sm">
                  This usually takes 30-60 seconds. Your portfolio will be live shortly!
                </p>
              </div>
            </div>
          </div>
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
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-green-50 border border-green-200 rounded-full text-green-700 text-sm font-medium mb-6">
              <Rocket className="h-4 w-4 mr-2" />
              Final Step
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
              Deploy Your Portfolio
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect your GitHub account to deploy your portfolio to GitHub Pages with a custom domain
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Github className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Connect to GitHub</h2>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                We'll create a repository and deploy your portfolio to GitHub Pages automatically
              </p>
            </div>

            <div className="space-y-6">
              {deployStep === 'connect' ? (
                <button
                  onClick={handleGitHubConnect}
                  className="w-full max-w-md mx-auto bg-gray-900 text-white py-4 px-8 rounded-xl hover:bg-gray-800 transition-all duration-300 font-semibold text-lg flex items-center justify-center"
                >
                  <Github className="h-6 w-6 mr-3" />
                  Connect GitHub Account
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-3 text-green-600 mb-4">
                    <CheckCircle className="h-6 w-6" />
                    <span className="font-medium">GitHub Connected as @{github_username}</span>
                  </div>
                  <button
                    onClick={handleDeploy}
                    className="w-full max-w-md mx-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold text-lg flex items-center justify-center"
                  >
                    <Rocket className="h-6 w-6 mr-3" />
                    Deploy Portfolio
                  </button>
                </div>
              )}

              <div className="text-sm text-gray-500 max-w-md mx-auto">
                <p className="mb-4">🚀 <strong>Phase 1 Preview:</strong> This will simulate the deployment process</p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-amber-700 font-medium mb-2">Coming in Phase 3:</p>
                  <ul className="text-amber-600 text-xs space-y-1 text-left">
                    <li>• Real GitHub OAuth integration</li>
                    <li>• Automatic repository creation</li>
                    <li>• Live GitHub Pages deployment</li>
                    <li>• Custom domain setup</li>
                    <li>• QR code generation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Features Preview */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Rocket className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Instant Deployment</h3>
              <p className="text-gray-600 text-sm">Your portfolio will be live in under 60 seconds</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Free Hosting</h3>
              <p className="text-gray-600 text-sm">GitHub Pages provides free, reliable hosting</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-6 w-6 text-purple-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Custom Domain</h3>
              <p className="text-gray-600 text-sm">Get a professional yourname.github.io URL</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
