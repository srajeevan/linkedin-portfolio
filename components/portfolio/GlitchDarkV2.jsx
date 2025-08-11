import React, { useEffect, useRef } from 'react';

export default function GlitchDarkV2({ data }) {
  const {
    name = 'Your Name',
    headline = 'CREATIVE DEVELOPER',
    summary = '',
    about = '',
    skills = [],
    projects = [],
    email = '',
    linkedin = '',
    github = '',
    profileImage = '',
  } = data || {};

  // AI-like skill categorization
  const skillCategoryMap = [
    { title: 'Frontend Development', keywords: [/react/i, /vue/i, /angular/i, /html/i, /css/i, /javascript/i, /typescript/i, /sass/i, /tailwind/i, /next/i, /redux/i, /bootstrap/i] },
    { title: 'Backend Development', keywords: [/node/i, /express/i, /django/i, /flask/i, /spring/i, /java/i, /python/i, /php/i, /ruby/i, /rest/i, /graphql/i, /mongo/i, /mysql/i, /postgre/i, /api/i, /c#|dotnet/i, /go/i, /fastapi/i] },
    { title: 'DevOps & Cloud', keywords: [/docker/i, /kubernetes/i, /aws/i, /azure/i, /gcp/i, /ci\/?cd/i, /jenkins/i, /terraform/i, /linux/i, /nginx/i, /heroku/i, /cloud/i] },
    { title: 'Testing & QA', keywords: [/jest/i, /mocha/i, /chai/i, /cypress/i, /testing/i, /qa/i, /unit test/i, /integration test/i, /selenium/i] },
    { title: 'Design & UX', keywords: [/figma/i, /adobe/i, /photoshop/i, /illustrator/i, /ui/i, /ux/i, /design/i, /responsive/i, /user/i, /xd/i, /sketch/i] },
    { title: 'Data & Analytics', keywords: [/sql/i, /excel/i, /tableau/i, /powerbi/i, /data/i, /analytics/i, /pandas/i, /numpy/i, /matplotlib/i, /statistics/i, /machine learning/i, /ml/i, /ai/i, /deep learning/i, /tensorflow/i, /keras/i, /scikit/i] },
    { title: 'Mobile Development', keywords: [/android/i, /ios/i, /react native/i, /flutter/i, /swift/i, /kotlin/i, /mobile/i] },
    { title: 'Project Management', keywords: [/agile/i, /scrum/i, /kanban/i, /jira/i, /trello/i, /project/i, /management/i, /leadership/i, /planning/i] },
    { title: 'Version Control', keywords: [/git/i, /github/i, /gitlab/i, /bitbucket/i, /svn/i] },
    { title: 'Security', keywords: [/security/i, /auth/i, /oauth/i, /jwt/i, /encryption/i, /pentest/i, /vulnerability/i] },
    { title: 'Other', keywords: [] },
  ];

  // Categorize skills
  const categorizedSkills = {};
  const usedSkills = new Set();
  (skills || []).forEach(skill => {
    let found = false;
    for (const cat of skillCategoryMap) {
      if (cat.keywords.some(re => re.test(skill))) {
        if (!categorizedSkills[cat.title]) categorizedSkills[cat.title] = [];
        categorizedSkills[cat.title].push(skill);
        usedSkills.add(skill);
        found = true;
        break;
      }
    }
    if (!found) {
      if (!categorizedSkills['Other']) categorizedSkills['Other'] = [];
      categorizedSkills['Other'].push(skill);
      usedSkills.add(skill);
    }
  });
  // Remove empty categories
  const skillCategories = Object.entries(categorizedSkills)
    .filter(([_, arr]) => arr.length > 0)
    .map(([title, items]) => ({ title, items }));

  useEffect(() => {
    const cursor = document.querySelector('.glitch-dark-v2-root .cursor');
    if (!cursor) return;
    let mouseX = 0, mouseY = 0;
    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX - 10 + 'px';
      cursor.style.top = mouseY - 10 + 'px';
    };
    document.querySelector('.glitch-dark-v2-root').addEventListener('mousemove', move);
    return () => document.querySelector('.glitch-dark-v2-root')?.removeEventListener('mousemove', move);
  }, []);

  const subtitleRef = useRef(null);
  useEffect(() => {
    const subtitle = subtitleRef.current;
    if (!subtitle) return;
    const text = subtitle.dataset.text;
    subtitle.textContent = '';
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    };
    setTimeout(typeWriter, 2000);
  }, []);

  const getTechTags = (project) => Array.isArray(project.technologies) ? project.technologies : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];

  return (
    <div className="glitch-dark-v2-root" style={{ maxWidth: '900px', width: '100%', margin: '0 auto', position: 'relative' }}>
      <div className="cursor" />
      <nav style={{ position: 'static', width: '100%', padding: '1.2rem 2%' }}>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <section id="home" className="hero" style={{ minHeight: '60vh', height: 'auto', paddingTop: '4rem' }}>
        <div className="hero-content">
          <h1 className="glitch" data-text={name}>{name}</h1>
          <p className="subtitle" ref={subtitleRef} data-text={headline}>{headline}</p>
          <p className="description">{summary || about}</p>
        </div>
      </section>
      <section id="about">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>{about || summary}</p>
          </div>
          <div className="about-image">
            {profileImage ? (
              <img src={profileImage} alt={name} />
            ) : (
              <img src="data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='300' height='300' fill='%23333'/%3E%3Ctext x='50%25' y='50%25' font-size='20' fill='%2364ffda' text-anchor='middle' dy='.3em'%3EYour Photo%3C/text%3E%3C/svg%3E" alt="Profile" />
            )}
          </div>
        </div>
      </section>
      <section id="skills">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div className="skill-card" key={cat.title} style={{ animationDelay: `${i * 0.2}s` }}>
              <h3>{cat.title}</h3>
              <p>{cat.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="projects">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div className="project-card" key={proj.title || i} style={{ animationDelay: `${i * 0.2}s` }}>
              <div className="project-image"></div>
              <div className="project-content">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-description">{proj.description}</p>
                <div className="project-tech">
                  {getTechTags(proj).map((tech, j) => (
                    <span className="tech-tag" key={j}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {experience.length > 0 && (
          <div className="experience-vertical-list">
            {experience.map((exp, i) => {
              // Always display all achievements and all sentences from description as bullet points (no duplicates)
              const achievements = Array.isArray(exp.achievements) ? exp.achievements.filter(a => a && a.trim()) : [];
              const descPoints = exp.description
                ? exp.description.split(/\n|\r|\u2022|\-|(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean)
                : [];
              // Merge, remove duplicates
              const details = [...achievements, ...descPoints.filter(pt => !achievements.includes(pt))];
              return (
                <div className="project-card" key={exp.title + exp.company + i} style={{ animationDelay: `${(projects.length + i) * 0.2}s` }}>
                  <div className="project-content">
                    <h3 className="project-title">{exp.title}</h3>
                    <div style={{ color: '#64ffda', marginBottom: '0.5rem', fontWeight: 400 }}>{exp.company}</div>
                    <div style={{ color: '#b0b0b0', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{exp.duration || `${exp.startDate || ''}${exp.endDate ? ' - ' + exp.endDate : ''}`}</div>
                    <ul style={{ margin: '1rem 0 0 1.2rem', color: '#b0b0b0', fontSize: '1rem', paddingLeft: 0, lineHeight: 1.7 }}>
                      {details.map((point, j) => (
                        <li key={j} style={{ marginBottom: '0.3rem', listStyle: 'disc inside' }}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
      <section id="contact">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <p>
            I'm always interested in new opportunities and collaborations. Whether you have a project in mind or just want to connect, feel free to reach out!
          </p>
          <div className="contact-links">
            {email && (
              <a href={`mailto:${email}`} className="contact-link">Email Me</a>
            )}
            {linkedin && (
              <a href={linkedin} className="contact-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            )}
            {github && (
              <a href={github} className="contact-link" target="_blank" rel="noopener noreferrer">GitHub</a>
            )}
          </div>
        </div>
      </section>
      <style jsx>{`
        .glitch-dark-v2-root { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%); color: #fff; overflow-x: hidden; line-height: 1.6; }
        .glitch-dark-v2-root .cursor { width: 20px; height: 20px; border: 2px solid #64ffda; border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999; mix-blend-mode: difference; transition: all 0.1s ease; }
        .glitch-dark-v2-root nav { position: static !important; width: 100% !important; padding: 1.2rem 2% !important; background: rgba(0,0,0,0.1); backdrop-filter: blur(10px); z-index: 10; animation: slideDown 1s ease-out; }
        .glitch-dark-v2-root nav ul { display: flex; justify-content: center; list-style: none; gap: 2rem; }
        .glitch-dark-v2-root nav a { color: #fff; text-decoration: none; font-weight: 300; font-size: 0.9rem; letter-spacing: 1px; position: relative; transition: all 0.3s ease; }
        .glitch-dark-v2-root nav a:hover { color: #64ffda; }
        .glitch-dark-v2-root nav a::after { content: ''; position: absolute; bottom: -5px; left: 0; width: 0; height: 1px; background: #64ffda; transition: width 0.3s ease; }
        .glitch-dark-v2-root nav a:hover::after { width: 100%; }
        .glitch-dark-v2-root .hero { min-height: 60vh; height: auto; display: flex; align-items: center; justify-content: center; text-align: center; position: relative; padding-top: 4rem; }
        .glitch-dark-v2-root .hero-content h1 { font-size: clamp(3rem, 8vw, 8rem); font-weight: 100; margin-bottom: 1rem; opacity: 0; animation: fadeInUp 1.5s ease-out 0.5s forwards; }
        .glitch-dark-v2-root .hero-content .subtitle { font-size: clamp(1.2rem, 3vw, 2rem); color: #64ffda; font-weight: 300; letter-spacing: 3px; opacity: 0; animation: fadeInUp 1.5s ease-out 1s forwards; }
        .glitch-dark-v2-root .hero-content .description { font-size: 1.1rem; color: #a0a0a0; max-width: 600px; margin: 2rem auto 0; opacity: 0; animation: fadeInUp 1.5s ease-out 1.5s forwards; }
        .glitch-dark-v2-root .glitch { position: relative; color: #fff; animation: glitch 2s infinite; }
        .glitch-dark-v2-root .glitch:before, .glitch-dark-v2-root .glitch:after { content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
        .glitch-dark-v2-root .glitch:before { animation: glitch-1 0.5s infinite; color: #64ffda; z-index: -1; }
        .glitch-dark-v2-root .glitch:after { animation: glitch-2 0.5s infinite; color: #ff6b6b; z-index: -2; }
        .glitch-dark-v2-root section { padding: 8rem 5%; max-width: 1200px; margin: 0 auto; }
        .glitch-dark-v2-root .section-title { font-size: 3rem; font-weight: 100; margin-bottom: 4rem; text-align: center; position: relative; opacity: 0; animation: slideInFromLeft 1s ease-out forwards; }
        .glitch-dark-v2-root .section-title::after { content: ''; position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%); width: 80px; height: 1px; background: #64ffda; }
        .glitch-dark-v2-root .about-content { display: grid; grid-template-columns: 1fr 300px; gap: 4rem; align-items: center; }
        .glitch-dark-v2-root .about-text { font-size: 1.1rem; color: #b0b0b0; line-height: 1.8; }
        .glitch-dark-v2-root .about-image { width: 300px; height: 300px; border-radius: 50%; background: linear-gradient(45deg, #64ffda, #ff6b6b); padding: 3px; position: relative; animation: float 6s ease-in-out infinite; }
        .glitch-dark-v2-root .about-image img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; background: #1a1a1a; }
        .glitch-dark-v2-root .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; }
        .glitch-dark-v2-root .skill-card { background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 10px; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s ease; opacity: 0; animation: fadeInUp 1s ease-out forwards; }
        .glitch-dark-v2-root .skill-card:hover { transform: translateY(-10px); background: rgba(100,255,218,0.1); border-color: #64ffda; }
        .glitch-dark-v2-root .skill-card h3 { color: #64ffda; margin-bottom: 1rem; font-size: 1.2rem; font-weight: 400; }
        .glitch-dark-v2-root .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 3rem; }
        .glitch-dark-v2-root .project-card { background: rgba(255,255,255,0.05); border-radius: 15px; overflow: hidden; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); transition: all 0.5s ease; opacity: 0; animation: slideInFromBottom 1s ease-out forwards; }
        .glitch-dark-v2-root .project-card:hover { transform: scale(1.05); box-shadow: 0 20px 40px rgba(100,255,218,0.2); }
        .glitch-dark-v2-root .project-image { height: 200px; background: linear-gradient(45deg, #64ffda, #1a1a1a); position: relative; overflow: hidden; }
        .glitch-dark-v2-root .project-content { padding: 2rem; }
        .glitch-dark-v2-root .project-title { font-size: 1.5rem; color: #fff; margin-bottom: 1rem; font-weight: 300; }
        .glitch-dark-v2-root .project-description { color: #b0b0b0; margin-bottom: 1.5rem; line-height: 1.6; }
        .glitch-dark-v2-root .project-tech { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
        .glitch-dark-v2-root .tech-tag { background: rgba(100,255,218,0.2); color: #64ffda; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; }
        .glitch-dark-v2-root .contact-content { text-align: center; max-width: 600px; margin: 0 auto; }
        .glitch-dark-v2-root .contact-links { display: flex; justify-content: center; gap: 2rem; margin-top: 3rem; }
        .glitch-dark-v2-root .contact-link { display: inline-flex; align-items: center; gap: 0.5rem; color: #64ffda; text-decoration: none; font-size: 1.1rem; transition: all 0.3s ease; border: 1px solid #64ffda; padding: 1rem 2rem; border-radius: 30px; }
        .glitch-dark-v2-root .contact-link:hover { background: #64ffda; color: #0c0c0c; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(100,255,218,0.3); }
        .glitch-dark-v2-root .experience-vertical-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-top: 3rem;
        }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-100%); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInFromLeft { from { opacity: 0; transform: translateX(-100px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInFromBottom { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes glitch { 0% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 40% { transform: translate(-2px, -2px); } 60% { transform: translate(2px, 2px); } 80% { transform: translate(2px, -2px); } 100% { transform: translate(0); } }
        @keyframes glitch-1 { 0% { clip-path: inset(40% 0 61% 0); } 20% { clip-path: inset(92% 0 1% 0); } 40% { clip-path: inset(43% 0 1% 0); } 60% { clip-path: inset(25% 0 58% 0); } 80% { clip-path: inset(54% 0 7% 0); } 100% { clip-path: inset(58% 0 43% 0); } }
        @keyframes glitch-2 { 0% { clip-path: inset(25% 0 58% 0); } 20% { clip-path: inset(54% 0 7% 0); } 40% { clip-path: inset(58% 0 43% 0); } 60% { clip-path: inset(40% 0 61% 0); } 80% { clip-path: inset(92% 0 1% 0); } 100% { clip-path: inset(43% 0 1% 0); } }
        @media (max-width: 768px) { .glitch-dark-v2-root .about-content { grid-template-columns: 1fr; text-align: center; } .glitch-dark-v2-root .contact-links { flex-direction: column; align-items: center; } .glitch-dark-v2-root nav ul { gap: 1.5rem; } .glitch-dark-v2-root nav a { font-size: 0.8rem; } }
      `}</style>
    </div>
  );
} 