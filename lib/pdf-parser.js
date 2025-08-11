import pdf from 'pdf-parse';

export class PDFParser {
  constructor() {
    this.sectionKeywords = {
      experience: ['Experience', 'Work Experience', 'Employment', 'Professional Experience'],
      education: ['Education', 'Academic Background', 'Qualifications'],
      skills: ['Skills', 'Technical Skills', 'Core Competencies', 'Expertise'],
      projects: ['Projects', 'Key Projects', 'Notable Projects'],
      certifications: ['Certifications', 'Certificates', 'Professional Certifications'],
      awards: ['Awards', 'Honors', 'Recognition', 'Achievements'],
      volunteering: ['Volunteering', 'Volunteer Experience', 'Community Service'],
      publications: ['Publications', 'Articles', 'Papers'],
      languages: ['Languages', 'Language Skills'],
      courses: ['Courses', 'Training', 'Professional Development'],
      interests: ['Interests', 'Hobbies', 'Personal Interests']
    };
  }

  async parseLinkedInPDF(buffer) {
    try {
      const data = await pdf(buffer);
      const text = data.text;
      
      return {
        ...this.extractBasicInfo(text),
        ...this.extractAllSections(text),
        raw_text: text // Keep for debugging
      };
    } catch (error) {
      throw new Error(`PDF parsing failed: ${error.message}`);
    }
  }

  extractBasicInfo(text) {
    // Enhanced name extraction
    const namePatterns = [
      /^([A-Z][a-z]+ [A-Z][a-z]+(?:\s[A-Z][a-z]+)?)/m,
      /([A-Z][A-Z\s]+)\n/,
      /^(.+)\n.*@/m
    ];

    let name = 'Unknown';
    for (const pattern of namePatterns) {
      const match = text.match(pattern);
      if (match && match[1].length < 50) {
        name = match[1].trim();
        break;
      }
    }

    // Enhanced contact extraction
    const email = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/)?.[1] || '';
    const phone = text.match(/(\+?[\d\s\-\(\)]{10,15})/)?.[1] || '';
    const location = this.extractLocation(text);
    const headline = this.extractHeadline(text, name);
    const summary = this.extractSummary(text);

    return { name, email, phone, location, headline, summary };
  }

  extractLocation(text) {
    const locationPatterns = [
      /([A-Z][a-z]+,\s*[A-Z]{2})/,
      /([A-Z][a-z]+,\s*[A-Z][a-z]+)/,
      /Location[:\s]+([^\n]+)/i
    ];

    for (const pattern of locationPatterns) {
      const match = text.match(pattern);
      if (match) return match[1].trim();
    }
    return '';
  }

  extractHeadline(text, name) {
    const lines = text.split('\n').filter(line => line.trim());
    const nameIndex = lines.findIndex(line => line.includes(name));
    
    if (nameIndex !== -1 && nameIndex + 1 < lines.length) {
      const potentialHeadline = lines[nameIndex + 1].trim();
      if (potentialHeadline.length < 100 && !potentialHeadline.includes('@')) {
        return potentialHeadline;
      }
    }
    return '';
  }

  extractSummary(text) {
    const summaryPatterns = [
      /Summary[:\s\n]+([^]+?)(?=\n[A-Z]|\nExperience|\nEducation|$)/i,
      /About[:\s\n]+([^]+?)(?=\n[A-Z]|\nExperience|\nEducation|$)/i,
      /Profile[:\s\n]+([^]+?)(?=\n[A-Z]|\nExperience|\nEducation|$)/i
    ];

    for (const pattern of summaryPatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].trim().substring(0, 500);
      }
    }
    return '';
  }

  extractAllSections(text) {
    const sections = {};
    
    for (const [sectionKey, keywords] of Object.entries(this.sectionKeywords)) {
      const sectionData = this.extractSection(text, keywords);
      if (sectionData.length > 0) {
        sections[sectionKey] = sectionData;
      }
    }

    return sections;
  }

  extractSection(text, keywords) {
    for (const keyword of keywords) {
      const startIndex = text.search(new RegExp(keyword, 'i'));
      if (startIndex === -1) continue;

      // Find the end of this section
      const nextSectionIndex = this.findNextSectionStart(text, startIndex + keyword.length);
      const sectionText = text.substring(startIndex, nextSectionIndex);

      return this.parseSection(sectionText, keyword);
    }
    return [];
  }

  findNextSectionStart(text, fromIndex) {
    const allKeywords = Object.values(this.sectionKeywords).flat();
    let nearestIndex = text.length;

    for (const keyword of allKeywords) {
      const index = text.search(new RegExp(keyword, 'i'));
      if (index > fromIndex && index < nearestIndex) {
        nearestIndex = index;
      }
    }

    return nearestIndex;
  }

  parseSection(sectionText, sectionType) {
    const lines = sectionText.split('\n').filter(line => line.trim());
    
    switch (sectionType.toLowerCase()) {
      case 'experience':
      case 'work experience':
        return this.parseExperience(lines);
      case 'education':
        return this.parseEducation(lines);
      case 'skills':
        return this.parseSkills(lines);
      case 'projects':
        return this.parseProjects(lines);
      default:
        return this.parseGenericSection(lines);
    }
  }

  parseExperience(lines) {
    const experiences = [];
    let currentExp = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      // Skip section header
      if (line.toLowerCase().includes('experience')) continue;
      
      // Check if this looks like a job title or company
      if (this.isJobTitle(line) || this.isCompanyLine(line)) {
        if (currentExp) {
          experiences.push(currentExp);
        }
        
        currentExp = {
          title: this.isJobTitle(line) ? line : '',
          company: this.isCompanyLine(line) ? line.split('·')[0].trim() : '',
          duration: this.extractDuration(line),
          description: ''
        };
      } else if (currentExp && line.length > 20) {
        // This might be a description
        currentExp.description += (currentExp.description ? ' ' : '') + line;
      }
    }

    if (currentExp) {
      experiences.push(currentExp);
    }

    return experiences;
  }

  parseEducation(lines) {
    const education = [];
    let currentEdu = null;

    for (const line of lines) {
      if (line.toLowerCase().includes('education')) continue;
      
      if (this.isEducationEntry(line)) {
        if (currentEdu) {
          education.push(currentEdu);
        }
        
        currentEdu = {
          institution: this.extractInstitution(line),
          degree: this.extractDegree(line),
          year: this.extractYear(line),
          description: ''
        };
      } else if (currentEdu && line.length > 10) {
        currentEdu.description += (currentEdu.description ? ' ' : '') + line;
      }
    }

    if (currentEdu) {
      education.push(currentEdu);
    }

    return education;
  }

  parseSkills(lines) {
    const skills = [];
    
    for (const line of lines) {
      if (line.toLowerCase().includes('skills')) continue;
      
      // Split by common delimiters
      const skillsInLine = line.split(/[,·•\n]/).map(s => s.trim()).filter(s => s.length > 0);
      skills.push(...skillsInLine);
    }

    return skills.slice(0, 20); // Limit to 20 skills
  }

  parseProjects(lines) {
    const projects = [];
    let currentProject = null;

    for (const line of lines) {
      if (line.toLowerCase().includes('projects')) continue;
      
      if (this.isProjectTitle(line)) {
        if (currentProject) {
          projects.push(currentProject);
        }
        
        currentProject = {
          title: line,
          description: '',
          technologies: []
        };
      } else if (currentProject) {
        currentProject.description += (currentProject.description ? ' ' : '') + line;
      }
    }

    if (currentProject) {
      projects.push(currentProject);
    }

    return projects;
  }

  parseGenericSection(lines) {
    return lines.filter(line => !this.isSectionHeader(line)).map(line => ({
      title: line.split(':')[0] || line,
      description: line.split(':')[1] || ''
    }));
  }

  // Helper methods
  isJobTitle(line) {
    return /^[A-Z]/.test(line) && !line.includes('·') && !line.includes('@') && line.length < 100;
  }

  isCompanyLine(line) {
    return line.includes('·') || /\d{4}/.test(line);
  }

  isEducationEntry(line) {
    const eduKeywords = ['University', 'College', 'Institute', 'School', 'Bachelor', 'Master', 'PhD', 'Degree'];
    return eduKeywords.some(keyword => line.includes(keyword));
  }

  isProjectTitle(line) {
    return /^[A-Z]/.test(line) && line.length < 80 && !line.includes('·');
  }

  isSectionHeader(line) {
    const headers = Object.values(this.sectionKeywords).flat();
    return headers.some(header => line.toLowerCase().includes(header.toLowerCase()));
  }

  extractDuration(line) {
    const durationMatch = line.match(/(\d{4}.*?\d{4}|\d{4}.*?present|present)/i);
    return durationMatch ? durationMatch[1] : '';
  }

  extractInstitution(line) {
    const parts = line.split('·');
    return parts[0] ? parts[0].trim() : line;
  }

  extractDegree(line) {
    const degreePatterns = [
      /(Bachelor.*?|Master.*?|PhD.*?|MBA.*?|BS.*?|MS.*?|BA.*?|MA.*?)(?=\s|$|,)/i
    ];
    
    for (const pattern of degreePatterns) {
      const match = line.match(pattern);
      if (match) return match[1];
    }
    return '';
  }

  extractYear(line) {
    const yearMatch = line.match(/(\d{4})/);
    return yearMatch ? yearMatch[1] : '';
  }
}
