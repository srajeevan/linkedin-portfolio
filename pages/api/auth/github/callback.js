import { supabaseAdmin } from '../../../../lib/supabase';

export default async function handler(req, res) {
  const { code, state } = req.query;

  if (!code) {
    return res.redirect(`/deploy?portfolioId=${state}&error=github_auth_failed`);
  }

  try {
    // Exchange code for access token
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code: code,
      }),
    });

    const tokenData = await tokenResponse.json();

    if (tokenData.error) {
      throw new Error(tokenData.error_description);
    }

    // Get user info
    const userResponse = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${tokenData.access_token}`,
        'Accept': 'application/vnd.github.v3+json',
      },
    });

    const userData = await userResponse.json();

    // Store user data and token in session/database
    // For now, we'll store it temporarily in the portfolio record
    if (supabaseAdmin && state) {
      console.log('Storing GitHub data for portfolio:', state);
      console.log('GitHub user data:', {
        id: userData.id,
        login: userData.login,
        hasToken: !!tokenData.access_token
      });

      const { data, error } = await supabaseAdmin
        .from('portfolios')
        .update({
          github_user_id: userData.id,
          github_username: userData.login,
          github_access_token: tokenData.access_token, // Store temporarily for deployment
          updated_at: new Date().toISOString()
        })
        .eq('id', state);

      if (error) {
        console.error('Error storing GitHub data:', error);
        throw error;
      }

      console.log('GitHub data stored successfully');
    }

    // Redirect back to deployment page with success
    res.redirect(`/deploy?portfolioId=${state}&github_connected=true&github_username=${userData.login}`);
  } catch (error) {
    console.error('GitHub OAuth error:', error);
    res.redirect(`/deploy?portfolioId=${state}&error=github_auth_failed`);
  }
}
