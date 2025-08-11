export class AIPortfolioEnhancer {
  constructor() {
    this.openRouterApiKey = process.env.OPENROUTER_API_KEY;
    this.apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
  }

  async enhancePortfolioData(portfolioData) {
    try {
      console.log('Enhancing portfolio data with AI...');
      
      // Check what needs enhancement
      const enhancementNeeds = this.assessEnhancementNeeds(portfolioData);
      
      if (enhancementNeeds.length === 0) {
        console.log('No enhancement needed');
        return portfolioData;
      }

      // Get AI enhancements
      const enhancements = await this.getAIEnhancements(portfolioData, enhancementNeeds);
      
      // Apply enhancements
      const enhancedData = this.applyEnhancements(portfolioData, enhancements);
      
      console.log('Portfolio data enhanced successfully');
      return enhancedData;
      
    } catch (error) {
      console.warn('AI enhancement failed, using original data:', error.message);
      return portfolioData;
    }
  }

  assessEnhancementNeeds(portfolioData) {
    const needs = [];
    
    // Check if summary is too short or missing
    if (!portfolioData.summary || portfolioData.summary.length < 100) {
      needs.push('summary');
    }
    
    // Check if project descriptions are lacking
    const projects = portfolioData.projects || [];
    if (projects.some(p => !p.description || p.description.length < 50)) {
      needs.push('project_descriptions');
    }
    
    // Check if missing key sections
    if (!portfolioData.skills || portfolioData.skills.length < 5) {
      needs.push('skills_inference');
    }
    
    // Check for missing achievements in experience
    const experience = portfolioData.experience || [];
    if (experience.some(exp => !exp.achievements || exp.achievements.length === 0)) {
      needs.push('experience_achievements');
    }

    return needs;
  }

  async getAIEnhancements(portfolioData, needs) {
    const prompt = this.createEnhancementPrompt(needs);
    
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.openRouterApiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'LinkedIn Portfolio Enhancer'
        },
        body: JSON.stringify({
          model: 'deepseek/deepseek-chat-v3-0324:free',
          messages: [
            {
              role: 'system',
              content: prompt
            },
            {
              role: 'user',
              content: `Please enhance this portfolio data based on the identified needs: ${needs.join(', ')}\n\nPortfolio Data:\n${JSON.stringify(portfolioData, null, 2).substring(0, 4000)}`
            }
          ],
          temperature: 0.3,
          max_tokens: 1500
        })
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status}`);
      }

      const result = await response.json();
      const aiResponse = result.choices[0].message.content;
      
      // Parse the JSON response from AI
      const jsonMatch = aiResponse.match(/```json\n([\s\S]*?)\n```/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[1]);
      } else {
        return JSON.parse(aiResponse);
      }
      
    } catch (error) {
      console.error('AI enhancement error:', error);
      throw error;
    }
  }

  createEnhancementPrompt() {
    return `You are an expert portfolio enhancer. Your task is to analyze portfolio data and suggest intelligent enhancements while maintaining authenticity and professionalism.

ENHANCEMENT GUIDELINES:
1. Only enhance based on existing data - never invent false information
2. Expand brief descriptions with relevant technical details
3. Infer likely skills from job titles and experience
4. Generate professional achievement statements from job descriptions
5. Enhance project descriptions with technical insights
6. Keep all content authentic and industry-appropriate

RESPONSE FORMAT:
Return a JSON object with only the enhanced fields:

{
  "summary": "Enhanced professional summary (if needed)",
  "skills": ["Additional inferred skills based on experience"],
  "projects": [
    {
      "index": 0,
      "enhanced_description": "Enhanced project description"
    }
  ],
  "experience": [
    {
      "index": 0,
      "enhanced_achievements": ["Achievement 1", "Achievement 2"]
    }
  ]
}

ENHANCEMENT RULES:
- For summary: Create a compelling 2-3 sentence professional summary
- For skills: Infer technical skills from job titles, companies, and descriptions
- For projects: Add technical depth and impact metrics where logical
- For achievements: Convert job descriptions into measurable achievements
- Keep language professional and industry-standard
- Only include enhancements for fields that need improvement

Return only valid JSON with enhancements.`;
  }

  applyEnhancements(originalData, enhancements) {
    const enhanced = { ...originalData };

    // Apply summary enhancement
    if (enhancements.summary && (!originalData.summary || originalData.summary.length < 100)) {
      enhanced.summary = enhancements.summary;
    }

    // Apply skills enhancement
    if (enhancements.skills && Array.isArray(enhancements.skills)) {
      const existingSkills = originalData.skills || [];
      const existingSkillNames = existingSkills.map(s => typeof s === 'string' ? s.toLowerCase() : s.name?.toLowerCase());
      
      const newSkills = enhancements.skills.filter(skill => 
        !existingSkillNames.includes(skill.toLowerCase())
      );
      
      enhanced.skills = [...existingSkills, ...newSkills];
    }

    // Apply project enhancements
    if (enhancements.projects && Array.isArray(enhancements.projects)) {
      enhanced.projects = (originalData.projects || []).map((project, index) => {
        const enhancement = enhancements.projects.find(e => e.index === index);
        if (enhancement && enhancement.enhanced_description) {
          return {
            ...project,
            description: enhancement.enhanced_description
          };
        }
        return project;
      });
    }

    // Apply experience enhancements
    if (enhancements.experience && Array.isArray(enhancements.experience)) {
      enhanced.experience = (originalData.experience || []).map((exp, index) => {
        const enhancement = enhancements.experience.find(e => e.index === index);
        if (enhancement && enhancement.enhanced_achievements) {
          return {
            ...exp,
            achievements: enhancement.enhanced_achievements
          };
        }
        return exp;
      });
    }

    return enhanced;
  }

  // Intelligent skill level assignment based on experience and context
  assignSkillLevels(skills, experience) {
    return skills.map(skillName => {
      const skill = typeof skillName === 'string' ? skillName : skillName.name || skillName;
      let level = 75; // Default level

      // Analyze experience to determine skill level
      const relevantExperience = experience.filter(exp => 
        exp.description?.toLowerCase().includes(skill.toLowerCase()) ||
        exp.title?.toLowerCase().includes(skill.toLowerCase())
      );

      if (relevantExperience.length > 0) {
        // Calculate years of relevant experience
        let totalYears = 0;
        relevantExperience.forEach(exp => {
          if (exp.startDate) {
            const start = new Date(exp.startDate);
            const end = exp.endDate ? new Date(exp.endDate) : new Date();
            const years = (end - start) / (1000 * 60 * 60 * 24 * 365);
            totalYears += years;
          }
        });

        // Assign level based on experience
        if (totalYears >= 5) level = 95;
        else if (totalYears >= 3) level = 88;
        else if (totalYears >= 1) level = 82;
        else level = 78;
      }

      return {
        name: skill,
        level: level,
        category: 'Inferred'
      };
    });
  }
}