import { supabaseAdmin } from '../../lib/supabase';
import { GitHubService } from '../../lib/github-service';
import { PortfolioGenerator } from '../../lib/portfolio-generator';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { portfolioId, userId } = req.body;

  // Check if user is authenticated
  if (!userId) {
    return res.status(401).json({ 
      error: 'Authentication required',
      message: 'You must be logged in to deploy your portfolio. Sign up for free to get started!'
    });
  }

  try {
    // Verify user exists and get subscription status
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select(`
        *,
        user_subscriptions (
          *,
          subscription_plans (*)
        )
      `)
      .eq('id', userId)
      .single();

    if (userError || !user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check deployment limits for free users
    const activeSubscription = user.user_subscriptions?.find(sub => sub.status === 'active');
    
    if (!activeSubscription) {
      // Free user - check deployment limits
      const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
      
      const { data: deployments, error: deployError } = await supabaseAdmin
        .from('portfolios')
        .select('deployed_at')
        .eq('user_id', userId)
        .not('deployed_at', 'is', null)
        .gte('deployed_at', `${currentMonth}-01`);

      if (deployError) {
        console.error('Error checking deployments:', deployError);
      }

      const deploymentCount = deployments?.length || 0;
      const freeLimit = 3; // Free users get 3 deployments per month

      if (deploymentCount >= freeLimit) {
        return res.status(403).json({
          error: 'Deployment limit reached',
          message: `Free users are limited to ${freeLimit} deployments per month. Upgrade to Pro for unlimited deployments.`,
          upgradeRequired: true
        });
      }
    }

    // Get portfolio data with GitHub credentials
    const { data: portfolio, error: portfolioError } = await supabaseAdmin
      .from('portfolios')
      .select('*')
      .eq('id', portfolioId)
      .eq('user_id', userId) // Ensure user owns this portfolio
      .single();

    if (portfolioError) {
      console.error('Portfolio fetch error:', portfolioError);
      throw portfolioError;
    }

    console.log('Portfolio data:', {
      id: portfolio.id,
      name: portfolio.name,
      hasGithubToken: !!portfolio.github_access_token,
      githubUsername: portfolio.github_username,
      githubUserId: portfolio.github_user_id
    });

    if (!portfolio.github_access_token || !portfolio.github_username) {
      console.error('Missing GitHub credentials:', {
        hasToken: !!portfolio.github_access_token,
        hasUsername: !!portfolio.github_username
      });
      return res.status(400).json({ error: 'GitHub authentication required' });
    }

    // Initialize GitHub service
    const githubService = new GitHubService(portfolio.github_access_token);

    // Generate portfolio files
    const generator = new PortfolioGenerator(
      portfolio,
      portfolio.theme_id || 'modern',
      portfolio.customizations || {}
    );
    const files = generator.generateStaticFiles();

    // Create repository
    const repo = await githubService.createRepository(portfolio.github_username, portfolio);

    // Upload files
    await githubService.uploadFiles(portfolio.github_username, repo.name, files);

    // Enable GitHub Pages
    const pagesData = await githubService.enableGitHubPages(portfolio.github_username, repo.name);

    // Generate live URL
    const liveUrl = `https://${portfolio.github_username}.github.io/${repo.name}`;

    // Update portfolio with deployment info
    const { error: updateError } = await supabaseAdmin
      .from('portfolios')
      .update({
        github_repo_url: repo.html_url,
        live_url: liveUrl,
        deployed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        github_access_token: null // Clear token for security
      })
      .eq('id', portfolioId);

    if (updateError) throw updateError;

    res.status(200).json({
      success: true,
      repository: {
        name: repo.name,
        full_name: repo.full_name,
        html_url: repo.html_url,
        description: repo.description
      },
      liveUrl: liveUrl,
      message: 'Portfolio deployed successfully!',
      deploymentTime: new Date().toISOString()
    });

  } catch (error) {
    console.error('Deployment error:', error);
    res.status(500).json({ 
      error: 'Deployment failed', 
      details: error.message 
    });
  }
}
