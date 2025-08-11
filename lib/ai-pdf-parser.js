import pdf from 'pdf-parse';

export class AILinkedInParser {
  constructor() {
    this.openRouterApiKey = process.env.OPENROUTER_API_KEY;
    this.apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
  }

  async parseLinkedInPDF(buffer) {
    try {
      // Step 1: Extract raw text using pdf-parse
      console.log('Extracting raw text from PDF...');
      const data = await pdf(buffer);
      const rawText = data.text;
      
      if (!rawText || rawText.trim().length < 100) {
        throw new Error('PDF appears to be empty or contains insufficient text');
      }

      console.log('Raw text extracted, length:', rawText.length);
      
      // Step 2: Try AI parsing first, fallback if it fails
      let structuredData;
      try {
        console.log('Sending to AI for intelligent parsing...');
        structuredData = await this.parseWithAI(rawText);
        console.log('AI parsing completed successfully');
      } catch (aiError) {
        console.warn('AI parsing failed, using fallback method:', aiError.message);
        structuredData = await this.fallbackParse(rawText);
      }
      
      // Step 3: Add raw text for debugging
      structuredData.raw_text = rawText;
      
      return structuredData;
      
    } catch (error) {
      console.error('PDF parsing failed completely:', error);
      throw new Error(`PDF parsing failed: ${error.message}`);
    }
  }

  async parseWithAI(rawText) {
    const prompt = this.createLinkedInParsingPrompt();
    
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.openRouterApiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'LinkedIn Portfolio Generator'
        },
        body: JSON.stringify({
          model: 'deepseek/deepseek-chat-v3-0324:free', // Using free DeepSeek model
          messages: [
            {
              role: 'system',
              content: prompt
            },
            {
              role: 'user',
              content: `Please parse this LinkedIn PDF text and extract structured data:\n\n${rawText.substring(0, 8000)}` // Limit text length for free model
            }
          ],
          temperature: 0.1, // Low temperature for consistent, accurate parsing
          max_tokens: 2000 // Reduced for free model
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      
      // Check if choices array exists and has content
      if (!result.choices || !result.choices[0] || !result.choices[0].message) {
        throw new Error('Invalid AI response structure');
      }
      
      const aiResponse = result.choices[0].message.content;
      
      // Parse the JSON response from AI
      let jsonContent;
      
      // Try to extract JSON from markdown code blocks
      const jsonMatch = aiResponse.match(/```json\s*\n([\s\S]*?)\n\s*```/);
      if (jsonMatch) {
        jsonContent = jsonMatch[1].trim();
      } else {
        // Try to find JSON without code blocks
        const cleanResponse = aiResponse.trim();
        if (cleanResponse.startsWith('{') && cleanResponse.endsWith('}')) {
          jsonContent = cleanResponse;
        } else {
          throw new Error('No valid JSON found in AI response');
        }
      }
      
      try {
        return JSON.parse(jsonContent);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.error('Content that failed to parse:', jsonContent);
        throw new Error('Failed to parse AI response as JSON');
      }
      
    } catch (error) {
      console.error('AI parsing error:', error);
      throw new Error(`AI parsing failed: ${error.message}`);
    }
  }

  createLinkedInParsingPrompt() {
    return `You are an expert LinkedIn PDF parser. Your task is to extract structured data from LinkedIn profile PDFs and return it as valid JSON.

IMPORTANT INSTRUCTIONS:
1. Extract ALL available information - do not truncate or summarize
2. If a section is incomplete, include what you can extract
3. Return ONLY valid JSON, no additional text or explanations
4. Use the exact schema provided below
5. If a field is not found, use null or empty array as appropriate

REQUIRED JSON SCHEMA:
{
  "name": "Full name of the person",
  "headline": "Professional headline/title",
  "email": "Email address if found",
  "phone": "Phone number if found", 
  "location": "Location/city",
  "summary": "Complete professional summary/about section - DO NOT TRUNCATE",
  "experience": [
    {
      "title": "Job title",
      "company": "Company name",
      "location": "Job location",
      "startDate": "Start date",
      "endDate": "End date or null if current",
      "duration": "Duration text",
      "description": "Complete job description - DO NOT TRUNCATE",
      "achievements": ["Achievement 1", "Achievement 2"]
    }
  ],
  "education": [
    {
      "institution": "School/University name",
      "degree": "Degree type and field",
      "startDate": "Start date",
      "endDate": "End date",
      "description": "Additional details"
    }
  ],
  "skills": ["Skill 1", "Skill 2", "Skill 3"],
  "projects": [
    {
      "title": "Project name",
      "description": "Project description",
      "technologies": ["Tech 1", "Tech 2"],
      "url": "Project URL if available"
    }
  ],
  "certifications": [
    {
      "name": "Certification name",
      "issuer": "Issuing organization",
      "date": "Issue date",
      "url": "Certificate URL if available"
    }
  ],
  "awards": [
    {
      "name": "Award name",
      "issuer": "Issuing organization",
      "date": "Award date",
      "description": "Award description"
    }
  ],
  "volunteering": [
    {
      "role": "Volunteer role",
      "organization": "Organization name",
      "startDate": "Start date",
      "endDate": "End date",
      "description": "Volunteer work description"
    }
  ],
  "languages": [
    {
      "name": "Language name",
      "proficiency": "Proficiency level"
    }
  ],
  "interests": ["Interest 1", "Interest 2"],
  "publications": [
    {
      "title": "Publication title",
      "publisher": "Publisher",
      "date": "Publication date",
      "url": "Publication URL"
    }
  ],
  "courses": [
    {
      "name": "Course name",
      "provider": "Course provider",
      "date": "Completion date"
    }
  ]
}

PARSING GUIDELINES:
- Look for section headers like "Experience", "Education", "Skills", etc.
- Extract complete text - don't truncate descriptions or summaries
- Parse dates in various formats (e.g., "Jan 2020", "2020-2023", "Present")
- Identify company names, job titles, and locations accurately
- Extract skills from skills sections or mentioned in descriptions
- Look for contact information in headers or contact sections
- If information spans multiple lines, combine it properly
- Handle bullet points and formatting variations

Return the parsed data as valid JSON only.`;
  }

  // Fallback method using the original parser if AI fails
  async fallbackParse(rawText) {
    console.log('Using fallback parsing method...');
    
    // Simple extraction as fallback
    const lines = rawText.split('\n').filter(line => line.trim());
    
    return {
      name: this.extractName(lines),
      headline: this.extractHeadline(lines),
      email: this.extractEmail(rawText),
      phone: this.extractPhone(rawText),
      location: this.extractLocation(rawText),
      summary: this.extractSummary(rawText),
      experience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
      awards: [],
      volunteering: [],
      languages: [],
      interests: [],
      publications: [],
      courses: []
    };
  }

  extractName(lines) {
    // Look for name in first few lines
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i].trim();
      if (line.length > 2 && line.length < 50 && /^[A-Z]/.test(line) && !line.includes('@')) {
        return line;
      }
    }
    return 'Unknown';
  }

  extractHeadline(lines) {
    // Usually appears after name
    for (let i = 1; i < Math.min(10, lines.length); i++) {
      const line = lines[i].trim();
      if (line.length > 10 && line.length < 100 && !line.includes('@') && !line.includes('http')) {
        return line;
      }
    }
    return '';
  }

  extractEmail(text) {
    const emailMatch = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
    return emailMatch ? emailMatch[1] : '';
  }

  extractPhone(text) {
    const phoneMatch = text.match(/(\+?[\d\s\-\(\)]{10,15})/);
    return phoneMatch ? phoneMatch[1].trim() : '';
  }

  extractLocation(text) {
    const locationPatterns = [
      /([A-Z][a-z]+,\s*[A-Z]{2})/,
      /([A-Z][a-z]+,\s*[A-Z][a-z]+)/
    ];

    for (const pattern of locationPatterns) {
      const match = text.match(pattern);
      if (match) return match[1];
    }
    return '';
  }

  extractSummary(text) {
    const summaryPatterns = [
      /(?:Summary|About|Profile)[:\s\n]+([^]+?)(?=\n[A-Z]|\nExperience|\nEducation|$)/i
    ];

    for (const pattern of summaryPatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].trim();
      }
    }
    return '';
  }
}
