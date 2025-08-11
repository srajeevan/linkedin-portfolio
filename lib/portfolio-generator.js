export class PortfolioGenerator {
  constructor(portfolioData, theme, customizations) {
    this.data = portfolioData;
    this.theme = theme || 'modern';
    this.customizations = customizations || {
      colors: { name: 'Blue', primary: '#3B82F6', secondary: '#1E40AF' },
      font: { name: 'Inter', value: 'Inter, sans-serif' },
      avatar: null
    };
  }

  generateStaticFiles() {
    return [
      {
        path: 'index.html',
        content: this.generateHTML()
      },
      {
        path: 'styles.css',
        content: this.generateCSS()
      },
      {
        path: 'script.js',
        content: this.generateJS()
      }
    ];
  }

  generateHTML() {
    const { colors, font } = this.customizations;
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.data.name} - Portfolio</title>
    <link rel="stylesheet" href="styles.css">
    <link href="https://fonts.googleapis.com/css2?family=${font?.name?.replace(' ', '+')}:wght@300;400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <meta name="description" content="${this.data.summary || `Portfolio of ${this.data.name}`}">
    <meta property="og:title" content="${this.data.name} - Portfolio">
    <meta property="og:description" content="${this.data.summary || `Portfolio of ${this.data.name}`}">
    <meta property="og:type" content="website">
</head>
<body>
    ${this.generateThemeHTML()}
    <script src="script.js"></script>
</body>
</html>`;
  }

  generateThemeHTML() {
    switch (this.theme) {
      case 'modern':
        return this.generateModernHTML();
      case 'classic':
        return this.generateClassicHTML();
      case 'creative':
        return this.generateCreativeHTML();
      case 'minimal':
        return this.generateMinimalHTML();
      default:
        return this.generateModernHTML();
    }
  }

  generateModernHTML() {
    return `
    <div class="portfolio-container modern-theme">
        <div class="sidebar">
            <div class="profile-section">
                ${this.customizations.avatar ? 
                  `<img src="data:image/jpeg;base64,${this.customizations.avatar.split(',')[1]}" alt="Profile" class="profile-image">` :
                  '<div class="profile-placeholder"><i class="fas fa-user"></i></div>'
                }
                <h1 class="name">${this.data.name}</h1>
                <p class="headline">${this.data.headline || 'Professional'}</p>
            </div>
            
            <div class="contact-info">
                ${this.data.email ? `<div class="contact-item"><i class="fas fa-envelope"></i> ${this.data.email}</div>` : ''}
                ${this.data.phone ? `<div class="contact-item"><i class="fas fa-phone"></i> ${this.data.phone}</div>` : ''}
                ${this.data.location ? `<div class="contact-item"><i class="fas fa-map-marker-alt"></i> ${this.data.location}</div>` : ''}
            </div>

            ${this.data.skills && this.data.skills.length > 0 ? `
            <div class="skills-section">
                <h3>Skills</h3>
                <div class="skills-list">
                    ${this.data.skills.slice(0, 10).map(skill => `
                        <div class="skill-item">
                            <span class="skill-name">${skill}</span>
                            <div class="skill-bar">
                                <div class="skill-progress" style="width: ${Math.floor(Math.random() * 30) + 70}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        </div>

        <div class="main-content">
            ${this.data.summary ? `
            <section class="about-section">
                <h2>About Me</h2>
                <p>${this.data.summary}</p>
            </section>
            ` : ''}

            ${this.data.experience && this.data.experience.length > 0 ? `
            <section class="experience-section">
                <h2>Experience</h2>
                <div class="timeline">
                    ${this.data.experience.map(exp => `
                        <div class="timeline-item">
                            <div class="timeline-marker"></div>
                            <div class="timeline-content">
                                <h3>${exp.title}</h3>
                                <h4>${exp.company}</h4>
                                <span class="duration">${exp.duration || exp.startDate}</span>
                                <p>${exp.description}</p>
                                ${exp.achievements && exp.achievements.length > 0 ? `
                                <ul class="achievements">
                                    ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                                </ul>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            ${this.data.education && this.data.education.length > 0 ? `
            <section class="education-section">
                <h2>Education</h2>
                <div class="education-list">
                    ${this.data.education.map(edu => `
                        <div class="education-item">
                            <h3>${edu.degree}</h3>
                            <h4>${edu.institution}</h4>
                            <span class="year">${edu.endDate || edu.year}</span>
                            ${edu.description ? `<p>${edu.description}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            ${this.data.projects && this.data.projects.length > 0 ? `
            <section class="projects-section">
                <h2>Projects</h2>
                <div class="projects-grid">
                    ${this.data.projects.map(project => `
                        <div class="project-item">
                            <h3>${project.title}</h3>
                            <p>${project.description}</p>
                            ${project.technologies && project.technologies.length > 0 ? `
                            <div class="tech-stack">
                                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                            </div>
                            ` : ''}
                            ${project.url ? `<a href="${project.url}" target="_blank" class="project-link">View Project</a>` : ''}
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            ${this.data.certifications && this.data.certifications.length > 0 ? `
            <section class="certifications-section">
                <h2>Certifications</h2>
                <div class="certifications-list">
                    ${this.data.certifications.map(cert => `
                        <div class="certification-item">
                            <h3>${cert.name}</h3>
                            <p>${cert.issuer}</p>
                            <span class="cert-date">${cert.date}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}
        </div>
    </div>`;
  }

  generateClassicHTML() {
    return `
    <div class="portfolio-container classic-theme">
        <header class="header">
            <div class="header-content">
                <h1 class="name">${this.data.name}</h1>
                <p class="headline">${this.data.headline || 'Professional'}</p>
                <div class="contact-info">
                    ${this.data.email ? `<span>${this.data.email}</span>` : ''}
                    ${this.data.phone ? `<span>${this.data.phone}</span>` : ''}
                    ${this.data.location ? `<span>${this.data.location}</span>` : ''}
                </div>
            </div>
        </header>

        <main class="main-content">
            ${this.data.summary ? `
            <section class="section">
                <h2>Professional Summary</h2>
                <p>${this.data.summary}</p>
            </section>
            ` : ''}

            ${this.data.experience && this.data.experience.length > 0 ? `
            <section class="section">
                <h2>Professional Experience</h2>
                ${this.data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="experience-header">
                            <div>
                                <h3>${exp.title}</h3>
                                <h4>${exp.company}</h4>
                            </div>
                            <span class="duration">${exp.duration || exp.startDate}</span>
                        </div>
                        <p>${exp.description}</p>
                    </div>
                `).join('')}
            </section>
            ` : ''}

            <div class="two-column">
                ${this.data.education && this.data.education.length > 0 ? `
                <section class="section">
                    <h2>Education</h2>
                    ${this.data.education.map(edu => `
                        <div class="education-item">
                            <h3>${edu.degree}</h3>
                            <h4>${edu.institution}</h4>
                            <span class="year">${edu.endDate || edu.year}</span>
                        </div>
                    `).join('')}
                </section>
                ` : ''}

                ${this.data.skills && this.data.skills.length > 0 ? `
                <section class="section">
                    <h2>Core Competencies</h2>
                    <div class="skills-grid">
                        ${this.data.skills.map(skill => `<div class="skill-item">• ${skill}</div>`).join('')}
                    </div>
                </section>
                ` : ''}
            </div>
        </main>
    </div>`;
  }

  generateCreativeHTML() {
    return `<div class="portfolio-container creative-theme">
        <div class="creative-header">
            <h1>${this.data.name}</h1>
            <p>${this.data.headline}</p>
        </div>
        <div class="creative-content">
            ${this.data.summary ? `<section><h2>About</h2><p>${this.data.summary}</p></section>` : ''}
        </div>
    </div>`;
  }

  generateMinimalHTML() {
    return `<div class="portfolio-container minimal-theme">
        <div class="minimal-content">
            <h1>${this.data.name}</h1>
            <p>${this.data.headline}</p>
            ${this.data.summary ? `<div class="summary">${this.data.summary}</div>` : ''}
        </div>
    </div>`;
  }

  generateCSS() {
    const { colors, font } = this.customizations;
    
    return `
/* Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: ${font?.value || 'Inter, sans-serif'};
    line-height: 1.6;
    color: #333;
}

.portfolio-container {
    min-height: 100vh;
}

/* Modern Theme Styles */
.modern-theme {
    display: grid;
    grid-template-columns: 350px 1fr;
}

.sidebar {
    background: #1a1a1a;
    color: white;
    padding: 2rem;
}

.profile-section {
    text-align: center;
    margin-bottom: 2rem;
}

.profile-image {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 1rem;
}

.profile-placeholder {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: #333;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-size: 2rem;
    color: #666;
}

.name {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
}

.headline {
    color: #ccc;
    margin-bottom: 1rem;
}

.contact-info {
    margin-bottom: 2rem;
}

.contact-item {
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
}

.contact-item i {
    margin-right: 0.5rem;
    width: 16px;
}

.skills-section h3 {
    margin-bottom: 1rem;
    color: ${colors?.primary || '#3B82F6'};
}

.skill-item {
    margin-bottom: 1rem;
}

.skill-name {
    display: block;
    margin-bottom: 0.25rem;
    font-size: 0.9rem;
}

.skill-bar {
    width: 100%;
    height: 6px;
    background: #333;
    border-radius: 3px;
    overflow: hidden;
}

.skill-progress {
    height: 100%;
    background: ${colors?.primary || '#3B82F6'};
    border-radius: 3px;
    transition: width 1s ease-in-out;
}

.main-content {
    padding: 2rem;
    background: white;
}

.main-content section {
    margin-bottom: 3rem;
}

.main-content h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
    color: #1a1a1a;
}

.timeline {
    position: relative;
    padding-left: 2rem;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${colors?.primary || '#3B82F6'};
}

.timeline-item {
    position: relative;
    margin-bottom: 2rem;
}

.timeline-marker {
    position: absolute;
    left: -2rem;
    top: 0;
    width: 12px;
    height: 12px;
    background: ${colors?.primary || '#3B82F6'};
    border-radius: 50%;
    transform: translateX(-50%);
}

.timeline-content h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
}

.timeline-content h4 {
    color: ${colors?.primary || '#3B82F6'};
    font-weight: 600;
    margin-bottom: 0.25rem;
}

.duration {
    color: #666;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
    display: block;
}

.achievements {
    margin-top: 0.5rem;
    padding-left: 1rem;
}

.achievements li {
    margin-bottom: 0.25rem;
    color: #555;
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
}

.project-item {
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    border-left: 4px solid ${colors?.primary || '#3B82F6'};
}

.project-item h3 {
    margin-bottom: 0.5rem;
    color: #1a1a1a;
}

.tech-stack {
    margin: 1rem 0;
}

.tech-tag {
    display: inline-block;
    background: ${colors?.primary || '#3B82F6'};
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    margin-right: 0.5rem;
    margin-bottom: 0.25rem;
}

.project-link {
    color: ${colors?.primary || '#3B82F6'};
    text-decoration: none;
    font-weight: 600;
}

.project-link:hover {
    text-decoration: underline;
}

.certifications-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.certification-item {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
}

.certification-item h3 {
    margin-bottom: 0.25rem;
    color: #1a1a1a;
}

.cert-date {
    color: #666;
    font-size: 0.9rem;
}

/* Classic Theme Styles */
.classic-theme {
    max-width: 800px;
    margin: 0 auto;
    background: white;
    box-shadow: 0 0 20px rgba(0,0,0,0.1);
}

.classic-theme .header {
    background: #f8f9fa;
    padding: 3rem 2rem;
    text-align: center;
    border-top: 8px solid ${colors?.secondary || '#1E40AF'};
}

.classic-theme .name {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: #1a1a1a;
}

.classic-theme .headline {
    font-size: 1.25rem;
    color: #666;
    margin-bottom: 1.5rem;
}

.classic-theme .contact-info {
    display: flex;
    justify-content: center;
    gap: 2rem;
    font-size: 0.9rem;
    color: #666;
}

.classic-theme .main-content {
    padding: 3rem;
}

.classic-theme .section {
    margin-bottom: 3rem;
}

.classic-theme .section h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #e5e7eb;
}

.experience-item {
    margin-bottom: 2rem;
}

.experience-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.5rem;
}

.experience-header h3 {
    font-size: 1.125rem;
    font-weight: 600;
}

.experience-header h4 {
    color: ${colors?.secondary || '#1E40AF'};
    font-weight: 600;
}

.two-column {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
}

.skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.25rem;
}

/* Creative Theme */
.creative-theme {
    background: linear-gradient(135deg, ${colors?.primary || '#3B82F6'}, ${colors?.secondary || '#1E40AF'});
    color: white;
    padding: 2rem;
    text-align: center;
}

/* Minimal Theme */
.minimal-theme {
    max-width: 600px;
    margin: 0 auto;
    padding: 4rem 2rem;
    font-family: 'Georgia', serif;
}

.minimal-theme h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
}

.minimal-theme .summary {
    margin-top: 2rem;
    font-size: 1.1rem;
    line-height: 1.8;
}

/* Responsive Design */
@media (max-width: 768px) {
    .modern-theme {
        grid-template-columns: 1fr;
    }
    
    .sidebar {
        padding: 1rem;
    }
    
    .main-content {
        padding: 1rem;
    }
    
    .classic-theme .contact-info {
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .two-column {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .timeline {
        padding-left: 1rem;
    }
    
    .projects-grid {
        grid-template-columns: 1fr;
    }
}

/* Print Styles */
@media print {
    .portfolio-container {
        box-shadow: none;
    }
    
    .modern-theme {
        grid-template-columns: 1fr;
    }
    
    .sidebar {
        background: white;
        color: black;
        border: 1px solid #ddd;
        margin-bottom: 1rem;
    }
}

/* Animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.timeline-item,
.project-item,
.certification-item {
    animation: fadeInUp 0.6s ease-out;
}
`;
  }

  generateJS() {
    return `
// Portfolio Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add skill bar animations
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 200);
            }
        });
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // Add typing effect to name (optional)
    const nameElement = document.querySelector('.name');
    if (nameElement && window.innerWidth > 768) {
        const originalText = nameElement.textContent;
        nameElement.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < originalText.length) {
                nameElement.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }

    // Add click tracking for analytics
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('project-link')) {
            console.log('Project link clicked:', e.target.href);
        }
    });
});
`;
  }
}
