export class GitHubService {
  constructor(accessToken) {
    this.accessToken = accessToken;
    this.baseURL = 'https://api.github.com';
  }

  async createRepository(username, portfolioData) {
    try {
      const repoName = `${username.toLowerCase()}-portfolio`;
      
      // First, check if repository already exists
      try {
        const existingRepo = await this.getRepository(username, repoName);
        console.log('Repository already exists, using existing repository');
        return existingRepo;
      } catch (error) {
        // Repository doesn't exist, create it
        console.log('Repository does not exist, creating new repository');
      }
      
      // Create repository
      const repoResponse = await fetch(`${this.baseURL}/user/repos`, {
        method: 'POST',
        headers: {
          'Authorization': `token ${this.accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: repoName,
          description: `Portfolio website for ${portfolioData.name}`,
          private: false,
          auto_init: true,
        }),
      });

      if (!repoResponse.ok) {
        const error = await repoResponse.json();
        // If repository already exists, try to get it
        if (error.message && error.message.includes('already exists')) {
          return await this.getRepository(username, repoName);
        }
        throw new Error(error.message || 'Failed to create repository');
      }

      const repoData = await repoResponse.json();
      return repoData;
    } catch (error) {
      throw new Error(`Repository creation failed: ${error.message}`);
    }
  }

  async uploadFiles(owner, repo, files) {
    try {
      // Upload files sequentially to avoid rate limiting and conflicts
      for (const file of files) {
        await this.uploadFile(owner, repo, file);
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      throw new Error(`File upload failed: ${error.message}`);
    }
  }

  async uploadFile(owner, repo, file) {
    try {
      // First, try to get the existing file to get its SHA
      const existingFileResponse = await fetch(`${this.baseURL}/repos/${owner}/${repo}/contents/${file.path}`, {
        headers: {
          'Authorization': `token ${this.accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      let sha = null;
      if (existingFileResponse.ok) {
        const existingFile = await existingFileResponse.json();
        sha = existingFile.sha;
      }

      // Upload or update the file
      const uploadBody = {
        message: sha ? `Update ${file.path}` : `Add ${file.path}`,
        content: Buffer.from(file.content).toString('base64'),
      };

      if (sha) {
        uploadBody.sha = sha;
      }

      const response = await fetch(`${this.baseURL}/repos/${owner}/${repo}/contents/${file.path}`, {
        method: 'PUT',
        headers: {
          'Authorization': `token ${this.accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(uploadBody),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `Failed to upload ${file.path}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Failed to upload ${file.path}: ${error.message}`);
    }
  }

  async enableGitHubPages(owner, repo) {
    try {
      const response = await fetch(`${this.baseURL}/repos/${owner}/${repo}/pages`, {
        method: 'POST',
        headers: {
          'Authorization': `token ${this.accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source: {
            branch: 'main',
            path: '/'
          }
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        // GitHub Pages might already be enabled, check if it's a 409 conflict
        if (response.status === 409) {
          console.log('GitHub Pages already enabled');
          return { html_url: `https://${owner}.github.io/${repo}` };
        }
        throw new Error(error.message || 'Failed to enable GitHub Pages');
      }

      const pagesData = await response.json();
      return pagesData;
    } catch (error) {
      throw new Error(`GitHub Pages setup failed: ${error.message}`);
    }
  }

  async getRepository(owner, repo) {
    const response = await fetch(`${this.baseURL}/repos/${owner}/${repo}`, {
      headers: {
        'Authorization': `token ${this.accessToken}`,
        'Accept': 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      throw new Error('Repository not found');
    }

    return await response.json();
  }
}
