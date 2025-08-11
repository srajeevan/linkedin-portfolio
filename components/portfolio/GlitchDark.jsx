import React, { useEffect, useRef } from 'react';

export default function GlitchDark({ data }) {
  // Destructure data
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

  // Split skills into categories if possible
  const skillCategories = [
    { title: 'Frontend Development', items: skills.filter(s => /react|vue|html|css|javascript|typescript|sass|tailwind/i.test(s)) },
    { title: 'Backend Development', items: skills.filter(s => /node|python|express|django|rest|graphql|mongo|postgre/i.test(s)) },
    { title: 'Design & UX', items: skills.filter(s => /figma|adobe|ui|ux|design|responsive|user/i.test(s)) },
    { title: 'Tools & Technologies', items: skills.filter(s => /git|docker|aws|ci|cd|webpack|jest|linux|agile/i.test(s)) },
  ];

  // Animated cursor effect
  useEffect(() => {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;
    let mouseX = 0, mouseY = 0;
    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX - 10 + 'px';
      cursor.style.top = mouseY - 10 + 'px';
    };
    document.addEventListener('mousemove', move);
    return () => document.removeEventListener('mousemove', move);
  }, []);

  // Typing effect for subtitle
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

  // Helper for project tech tags
  const getTechTags = (project) => Array.isArray(project.technologies) ? project.technologies : [];

  return (
    <>
      <div style={{ maxWidth: '900px', width: '100%', margin: '0 auto', position: 'relative' }}>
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
          {skillCategories.map((cat, i) => cat.items.length > 0 && (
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
      </div>
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%); color: #fff; overflow-x: hidden; line-height: 1.6; }
        .cursor { width: 20px; height: 20px; border: 2px solid #64ffda; border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999; mix-blend-mode: difference; transition: all 0.1s ease; }
        nav { position: static !important; width: 100% !important; padding: 1.2rem 2% !important; background: rgba(0,0,0,0.1); backdrop-filter: blur(10px); z-index: 10; animation: slideDown 1s ease-out; }
        nav ul { display: flex; justify-content: center; list-style: none; gap: 2rem; }
        nav a { color: #fff; text-decoration: none; font-weight: 300; font-size: 0.9rem; letter-spacing: 1px; position: relative; transition: all 0.3s ease; }
        nav a:hover { color: #64ffda; }
        nav a::after { content: ''; position: absolute; bottom: -5px; left: 0; width: 0; height: 1px; background: #64ffda; transition: width 0.3s ease; }
        nav a:hover::after { width: 100%; }
        .hero { min-height: 60vh; height: auto; display: flex; align-items: center; justify-content: center; text-align: center; position: relative; padding-top: 4rem; }
        .hero-content h1 { font-size: clamp(3rem, 8vw, 8rem); font-weight: 100; margin-bottom: 1rem; opacity: 0; animation: fadeInUp 1.5s ease-out 0.5s forwards; }
        .hero-content .subtitle { font-size: clamp(1.2rem, 3vw, 2rem); color: #64ffda; font-weight: 300; letter-spacing: 3px; opacity: 0; animation: fadeInUp 1.5s ease-out 1s forwards; }
        .hero-content .description { font-size: 1.1rem; color: #a0a0a0; max-width: 600px; margin: 2rem auto 0; opacity: 0; animation: fadeInUp 1.5s ease-out 1.5s forwards; }
        .glitch { position: relative; color: #fff; animation: glitch 2s infinite; }
        .glitch:before, .glitch:after { content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
        .glitch:before { animation: glitch-1 0.5s infinite; color: #64ffda; z-index: -1; }
        .glitch:after { animation: glitch-2 0.5s infinite; color: #ff6b6b; z-index: -2; }
        section { padding: 8rem 5%; max-width: 1200px; margin: 0 auto; }
        .section-title { font-size: 3rem; font-weight: 100; margin-bottom: 4rem; text-align: center; position: relative; opacity: 0; animation: slideInFromLeft 1s ease-out forwards; }
        .section-title::after { content: ''; position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%); width: 80px; height: 1px; background: #64ffda; }
        .about-content { display: grid; grid-template-columns: 1fr 300px; gap: 4rem; align-items: center; }
        .about-text { font-size: 1.1rem; color: #b0b0b0; line-height: 1.8; }
        .about-image { width: 300px; height: 300px; border-radius: 50%; background: linear-gradient(45deg, #64ffda, #ff6b6b); padding: 3px; position: relative; animation: float 6s ease-in-out infinite; }
        .about-image img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; background: #1a1a1a; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; }
        .skill-card { background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 10px; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s ease; opacity: 0; animation: fadeInUp 1s ease-out forwards; }
        .skill-card:hover { transform: translateY(-10px); background: rgba(100,255,218,0.1); border-color: #64ffda; }
        .skill-card h3 { color: #64ffda; margin-bottom: 1rem; font-size: 1.2rem; font-weight: 400; }
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 3rem; }
        .project-card { background: rgba(255,255,255,0.05); border-radius: 15px; overflow: hidden; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); transition: all 0.5s ease; opacity: 0; animation: slideInFromBottom 1s ease-out forwards; }
        .project-card:hover { transform: scale(1.05); box-shadow: 0 20px 40px rgba(100,255,218,0.2); }
        .project-image { height: 200px; background: linear-gradient(45deg, #64ffda, #1a1a1a); position: relative; overflow: hidden; }
        .project-content { padding: 2rem; }
        .project-title { font-size: 1.5rem; color: #fff; margin-bottom: 1rem; font-weight: 300; }
        .project-description { color: #b0b0b0; margin-bottom: 1.5rem; line-height: 1.6; }
        .project-tech { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
        .tech-tag { background: rgba(100,255,218,0.2); color: #64ffda; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; }
        .contact-content { text-align: center; max-width: 600px; margin: 0 auto; }
        .contact-links { display: flex; justify-content: center; gap: 2rem; margin-top: 3rem; }
        .contact-link { display: inline-flex; align-items: center; gap: 0.5rem; color: #64ffda; text-decoration: none; font-size: 1.1rem; transition: all 0.3s ease; border: 1px solid #64ffda; padding: 1rem 2rem; border-radius: 30px; }
        .contact-link:hover { background: #64ffda; color: #0c0c0c; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(100,255,218,0.3); }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-100%); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInFromLeft { from { opacity: 0; transform: translateX(-100px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInFromBottom { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes glitch { 0% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 40% { transform: translate(-2px, -2px); } 60% { transform: translate(2px, 2px); } 80% { transform: translate(2px, -2px); } 100% { transform: translate(0); } }
        @keyframes glitch-1 { 0% { clip-path: inset(40% 0 61% 0); } 20% { clip-path: inset(92% 0 1% 0); } 40% { clip-path: inset(43% 0 1% 0); } 60% { clip-path: inset(25% 0 58% 0); } 80% { clip-path: inset(54% 0 7% 0); } 100% { clip-path: inset(58% 0 43% 0); } }
        @keyframes glitch-2 { 0% { clip-path: inset(25% 0 58% 0); } 20% { clip-path: inset(54% 0 7% 0); } 40% { clip-path: inset(58% 0 43% 0); } 60% { clip-path: inset(40% 0 61% 0); } 80% { clip-path: inset(92% 0 1% 0); } 100% { clip-path: inset(43% 0 1% 0); } }
        @media (max-width: 768px) { .about-content { grid-template-columns: 1fr; text-align: center; } .contact-links { flex-direction: column; align-items: center; } nav ul { gap: 1.5rem; } nav a { font-size: 0.8rem; } }
      `}</style>
    </>
  );
} 