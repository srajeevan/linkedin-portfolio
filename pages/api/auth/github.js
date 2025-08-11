export default function handler(req, res) {
  const { portfolioId } = req.query;
  
  const githubAuthURL = `https://github.com/login/oauth/authorize?` +
    `client_id=${process.env.GITHUB_CLIENT_ID}&` +
    `scope=repo,user&` +
    `redirect_uri=${process.env.NEXTAUTH_URL}/api/auth/github/callback&` +
    `state=${portfolioId || ''}`;
  
  res.redirect(githubAuthURL);
}
