import { AIPortfolioEnhancer } from '../../lib/ai-enhancer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { portfolioData } = req.body;

    if (!portfolioData) {
      return res.status(400).json({ error: 'Portfolio data is required' });
    }

    // Initialize AI enhancer
    const enhancer = new AIPortfolioEnhancer();
    
    // Enhance the portfolio data
    const enhancedData = await enhancer.enhancePortfolioData(portfolioData);

    res.status(200).json({ 
      success: true, 
      enhancedData,
      message: 'Portfolio enhanced successfully'
    });

  } catch (error) {
    console.error('Portfolio enhancement error:', error);
    
    // Return original data on error to prevent breaking the UI
    res.status(200).json({ 
      success: false, 
      enhancedData: req.body.portfolioData,
      message: 'Enhancement failed, using original data',
      error: error.message 
    });
  }
}