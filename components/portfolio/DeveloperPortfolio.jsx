import React, { useEffect, useRef, useState } from 'react';

// Developer Portfolio Template inspired by chandrikadeb7.github.io
// Features: Modern design, smooth animations, clean typography, professional layout
// Colors: Dark theme with accent colors, gradient backgrounds
// Animations: Advanced scroll-triggered animations, parallax, staggered effects

export default function DeveloperPortfolio({ data }) {
  const {
    name = 'Your Name',
    headline = 'Your Profession or Tagline',
    summary = '',
    projects = [],
    experience = [],
    blog = [],
    publications = [],
    education = [],
    skills = [],
    email = '',
    phone = '',
    location = '',
    github = '',
    instagram = '',
    twitter = '',
    linkedin = '',
    codepen = '',
    // Add more fields as needed
  } = data || {};

  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // AI-assisted mapping: use experience if projects is empty
  const displayProjects = (projects && projects.length > 0)
    ? projects.map(p => ({ ...p, isExperience: false }))
    : (experience && experience.length > 0)
      ? experience.map(exp => ({
          name: exp.title || exp.position,
          description: exp.description,
          technologies: exp.technologies || [],
          url: exp.url || '',
          company: exp.company || exp.organization || '',
          startDate: exp.startDate || '',
          endDate: exp.endDate || '',
          isExperience: true,
        }))
      : [];

  // AI-assisted mapping: use publications if blog is empty
  const displayBlog = (blog && blog.length > 0)
    ? blog
    : (publications && publications.length > 0)
      ? publications.map(pub => ({
          title: pub.title || pub.name,
          summary: pub.summary || pub.description,
          url: pub.url || '',
        }))
      : [];

  // Helper for formatting dates
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
      });
    } catch {
      return dateStr;
    }
  };

  // Scroll and mouse tracking
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Advanced scroll-based animations
  const fadeRefs = useRef([]);
  const slideRefs = useRef([]);
  const scaleRefs = useRef([]);
  const staggerRefs = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      observerOptions
    );

    const slideObserver = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('slide-in-visible');
          }
        });
      },
      observerOptions
    );

    const scaleObserver = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scale-in-visible');
          }
        });
      },
      observerOptions
    );

    const staggerObserver = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.stagger-child');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('stagger-visible');
              }, index * 100);
            });
          }
        });
      },
      observerOptions
    );

    // Observe elements
    fadeRefs.current.forEach((ref) => ref && fadeObserver.observe(ref));
    slideRefs.current.forEach((ref) => ref && slideObserver.observe(ref));
    scaleRefs.current.forEach((ref) => ref && scaleObserver.observe(ref));
    staggerRefs.current.forEach((ref) => ref && staggerObserver.observe(ref));

    return () => {
      fadeObserver.disconnect();
      slideObserver.disconnect();
      scaleObserver.disconnect();
      staggerObserver.disconnect();
    };
  }, []);

  // Helper functions for refs
  let fadeIdx = 0, slideIdx = 0, scaleIdx = 0, staggerIdx = 0;
  
  const fadeRef = (delay = 0) => (el) => {
    if (el) {
      el.classList.add('fade-in');
      el.style.animationDelay = `${delay}ms`;
    }
    fadeRefs.current[fadeIdx++] = el;
  };

  const slideRef = (direction = 'left', delay = 0) => (el) => {
    if (el) {
      el.classList.add(`slide-in-${direction}`);
      el.style.animationDelay = `${delay}ms`;
    }
    slideRefs.current[slideIdx++] = el;
  };

  const scaleRef = (delay = 0) => (el) => {
    if (el) {
      el.classList.add('scale-in');
      el.style.animationDelay = `${delay}ms`;
    }
    scaleRefs.current[scaleIdx++] = el;
  };

  const staggerRef = (delay = 0) => (el) => {
    if (el) {
      el.classList.add('stagger-container');
      el.style.animationDelay = `${delay}ms`;
    }
    staggerRefs.current[staggerIdx++] = el;
  };

  // Reset indices
  fadeIdx = 0; slideIdx = 0; scaleIdx = 0; staggerIdx = 0;

  // Social links array for easy mapping
  const socialLinks = [
    { name: 'GitHub', url: github, icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.686-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.699 1.028 1.593 1.028 2.686 0 3.847-2.338 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .267.18.577.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" /></svg>
    ) },
    { name: 'Instagram', url: instagram, icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" /></svg>
    ) },
    { name: 'Twitter', url: twitter, icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4.36a9.09 9.09 0 01-2.88 1.1A4.52 4.52 0 0016.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.69 5.4 4.07 3.7 1.64 1.15c-.38.65-.6 1.4-.6 2.2 0 1.52.77 2.86 1.95 3.65A4.48 4.48 0 01.96 6v.06c0 2.13 1.52 3.91 3.54 4.31-.37.1-.76.16-1.16.16-.28 0-.55-.03-.81-.08.55 1.72 2.15 2.97 4.05 3A9.05 9.05 0 010 19.54a12.8 12.8 0 006.92 2.03c8.3 0 12.85-6.87 12.85-12.85 0-.2 0-.39-.01-.58A9.22 9.22 0 0023 3z" /></svg>
    ) },
    { name: 'LinkedIn', url: linkedin, icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 8a6 6 0 016 6v6h-4v-6a2 2 0 00-4 0v6h-4v-6a6 6 0 016-6z" /><circle cx="8" cy="8" r="2" /></svg>
    ) },
    { name: 'CodePen', url: codepen, icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 22 7 22 17 12 22 2 17 2 7 12 2" /><line x1="12" y1="22" x2="12" y2="15" /><polyline points="22 7 12 12 2 7" /><polyline points="2 17 12 12 22 17" /></svg>
    ) },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white font-['Inter'] relative overflow-x-hidden">
      {/* Parallax Background Elements */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-full z-0">
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`
          }}
        ></div>
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"
          style={{
            transform: `translate(${scrollY * -0.08}px, ${scrollY * 0.03}px)`
          }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-500/5 rounded-full blur-2xl animate-pulse delay-500"
          style={{
            transform: `translate(${scrollY * 0.05}px, ${scrollY * -0.02}px)`
          }}
        ></div>
      </div>

      {/* Social Links Bar (vertical, left side, only in preview, desktop only) */}
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 pl-4 hidden lg:flex flex-col items-center gap-6">
        {socialLinks.filter(link => !!link.url).map(link => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
            aria-label={link.name}
          >
            {link.icon}
          </a>
        ))}
        {/* Vertical line below icons */}
        <div className="w-px h-24 bg-gray-500 mt-4 opacity-40"></div>
      </div>

      {/* Sticky Social Icons (email/phone) */}
      <div className="absolute left-6 top-1/2 transform -translate-y-1/2 hidden lg:block">
        <div className="flex flex-col space-y-4">
          {email && (
            <a
              href={`mailto:${email}`}
              className="w-12 h-12 bg-gray-800/50 border border-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:text-blue-400 hover:bg-gray-800/70 transition-all duration-300 group"
              style={{
                transform: `translateX(${mousePosition.x * 10}px)`
              }}
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          )}
          {phone && (
            <a
              href={`tel:${phone}`}
              className="w-12 h-12 bg-gray-800/50 border border-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:text-blue-400 hover:bg-gray-800/70 transition-all duration-300 group"
              style={{
                transform: `translateX(${mousePosition.x * 10}px)`
              }}
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Navigation with underline animations (now relative, not fixed) */}
      <nav className="relative bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {name}
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['about', 'projects', 'experience', 'contact'].map((section) => (
                <a 
                  key={section}
                  href={`#${section}`} 
                  className="text-gray-300 hover:text-white transition-colors duration-300 relative group"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        {/* Hero Section with Text Reveal */}
        <section className="min-h-screen flex items-center justify-center px-6" id="about">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <h1 
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent text-reveal"
                ref={fadeRef(0)}
              >
                {name}
              </h1>
              <h2 
                className="text-2xl md:text-3xl text-gray-300 mb-8 font-light"
                ref={fadeRef(300)}
              >
                {headline}
              </h2>
              {summary && (
                <p 
                  className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
                  ref={fadeRef(600)}
                >
                  {summary}
                </p>
              )}
            </div>
            
            {/* Skills showcase with staggered animation */}
            {skills && skills.length > 0 && (
              <div className="mt-12" ref={staggerRef(900)}>
                <h3 className="text-lg text-gray-400 mb-6" ref={fadeRef(900)}>Technologies I work with</h3>
                <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
                  {skills.slice(0, 8).map((skill, idx) => (
                    <span
                      key={idx}
                      className="stagger-child px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-sm text-gray-300 hover:bg-gray-700/50 hover:border-gray-600 transition-all duration-300 hover:scale-110"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons with scale animation */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center" ref={staggerRef(1200)}>
              <a
                href="#projects"
                className="stagger-child px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold hover:scale-105"
                ref={scaleRef(1200)}
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="stagger-child px-8 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 hover:border-gray-500 transition-all duration-300 font-semibold hover:scale-105"
                ref={scaleRef(1350)}
              >
                Get In Touch
              </a>
            </div>
          </div>
        </section>

        {/* Projects Section with card flip effects */}
        <section className="py-20 px-6" id="projects" ref={fadeRef(0)}>
          <div className="max-w-6xl mx-auto">
            <h2 
              className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              ref={slideRef('bottom', 0)}
            >
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" ref={staggerRef(300)}>
              {displayProjects && displayProjects.length > 0 ? (
                displayProjects.map((project, idx) => (
                  <div
                    key={idx}
                    className="stagger-child group bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:bg-gray-800/70 hover:border-gray-600 transition-all duration-500 hover:scale-105 card-3d"
                    style={{
                      transform: `perspective(1000px) rotateX(${mousePosition.y * 5}deg) rotateY(${mousePosition.x * 5}deg)`,
                      transition: 'transform 0.3s ease-out'
                    }}
                  >
                    {/* Project header */}
                    {project.isExperience && (project.company || project.startDate) && (
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-blue-400 font-medium">{project.company}</span>
                        <span className="text-xs text-gray-500">
                          {project.startDate && (
                            <span>{formatDate(project.startDate)}{project.endDate ? ` - ${formatDate(project.endDate)}` : ' - Present'}</span>
                          )}
                        </span>
                      </div>
                    )}
                    
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                      {project.name || project.title}
                    </h3>
                    
                    {project.description && (
                      <p className="text-gray-400 mb-4 line-clamp-3">
                        {project.description}
                      </p>
                    )}
                    
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs hover:bg-gray-600/50 transition-colors">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors font-medium group/link"
                      >
                        View Project
                        <svg className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center text-gray-400 italic">
                  No projects or experience added yet.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Experience Section with Timeline Animation */}
        {experience && experience.length > 0 && (
          <section className="py-20 px-6 bg-gray-800/30" id="experience" ref={fadeRef(0)}>
            <div className="max-w-4xl mx-auto">
              <h2 
                className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                ref={slideRef('bottom', 0)}
              >
                Experience
              </h2>
              <div className="space-y-8" ref={staggerRef(300)}>
                {experience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="stagger-child relative pl-8 border-l-2 border-gray-700 hover:border-blue-500 transition-colors duration-300 timeline-item"
                    ref={slideRef('left', idx * 200)}
                  >
                    <div className="absolute left-0 top-0 w-4 h-4 bg-blue-500 rounded-full transform -translate-x-2 timeline-dot"></div>
                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-[1.02]">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                        <span className="text-sm text-gray-400">
                          {exp.startDate && formatDate(exp.startDate)}
                          {exp.startDate && exp.endDate && ' - '}
                          {exp.endDate && formatDate(exp.endDate)}
                          {!exp.endDate && ' - Present'}
                        </span>
                      </div>
                      <div className="text-blue-400 font-medium mb-3">{exp.company}</div>
                      {exp.description && (
                        <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Education Section */}
        {education && education.length > 0 && (
          <section className="py-20 px-6" id="education" ref={fadeRef(0)}>
            <div className="max-w-4xl mx-auto">
              <h2 
                className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                ref={slideRef('bottom', 0)}
              >
                Education
              </h2>
              <div className="grid md:grid-cols-2 gap-8" ref={staggerRef(300)}>
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="stagger-child bg-gray-800/50 border border-gray-700 rounded-lg p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105"
                    ref={scaleRef(idx * 150)}
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{edu.degree || edu.title}</h3>
                    <div className="text-blue-400 font-medium mb-3">{edu.institution || edu.school}</div>
                    {(edu.startDate || edu.endDate) && (
                      <div className="text-sm text-gray-400 mb-3">
                        {edu.startDate && formatDate(edu.startDate)}
                        {edu.startDate && edu.endDate && ' - '}
                        {edu.endDate && formatDate(edu.endDate)}
                      </div>
                    )}
                    {edu.description && (
                      <p className="text-gray-400">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Blog Section */}
        {displayBlog && displayBlog.length > 0 && (
          <section className="py-20 px-6 bg-gray-800/30" id="blog" ref={fadeRef(0)}>
            <div className="max-w-4xl mx-auto">
              <h2 
                className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                ref={slideRef('bottom', 0)}
              >
                Blog & Publications
              </h2>
              <div className="space-y-6" ref={staggerRef(300)}>
                {displayBlog.map((post, idx) => (
                  <div
                    key={idx}
                    className="stagger-child bg-gray-800/50 border border-gray-700 rounded-lg p-6 hover:bg-gray-800/70 transition-all duration-300 hover:scale-[1.02]"
                    ref={slideRef('right', idx * 150)}
                  >
                    <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                    <p className="text-gray-400 mb-4">{post.summary}</p>
                    {post.url && (
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors font-medium group/link"
                      >
                        Read More
                        <svg className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section className="py-20 px-6" id="contact" ref={fadeRef(0)}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 
              className="text-4xl font-bold mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              ref={slideRef('bottom', 0)}
            >
              Get In Touch
            </h2>
            <div 
              className="bg-gray-800/50 border border-gray-700 rounded-xl p-8 hover:bg-gray-800/70 transition-all duration-300"
              ref={scaleRef(300)}
            >
              <p className="text-xl text-gray-300 mb-8">
                I'm always interested in hearing about new opportunities and exciting projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center" ref={staggerRef(600)}>
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="stagger-child flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold hover:scale-105"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {email}
                  </a>
                )}
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="stagger-child flex items-center justify-center px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 hover:border-gray-500 transition-all duration-300 font-semibold hover:scale-105"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {phone}
                  </a>
                )}
              </div>
              {location && (
                <div className="mt-6 text-gray-400">
                  <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {location}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-700/50 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
      </footer>

      {/* Advanced Animations */}
      <style jsx>{`
        /* Fade In Animations */
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .fade-in-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        /* Slide In Animations */
        .slide-in-left {
          opacity: 0;
          transform: translateX(-60px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .slide-in-right {
          opacity: 0;
          transform: translateX(60px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .slide-in-bottom {
          opacity: 0;
          transform: translateY(60px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .slide-in-visible {
          opacity: 1 !important;
          transform: translateX(0) translateY(0) !important;
        }

        /* Scale In Animations */
        .scale-in {
          opacity: 0;
          transform: scale(0.8);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .scale-in-visible {
          opacity: 1 !important;
          transform: scale(1) !important;
        }

        /* Staggered Animations */
        .stagger-child {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .stagger-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        /* Text Reveal Animation */
        .text-reveal {
          overflow: hidden;
          position: relative;
        }
        .text-reveal::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, #1f2937, transparent);
          animation: textReveal 2s ease-out forwards;
        }

        /* Timeline Animations */
        .timeline-dot {
          transition: all 0.3s ease;
        }
        .timeline-item:hover .timeline-dot {
          transform: translateX(-2px) scale(1.2);
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
        }

        /* 3D Card Effect */
        .card-3d {
          transform-style: preserve-3d;
        }

        /* Line Clamp */
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Keyframes */
        @keyframes textReveal {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #1f2937;
        }
        ::-webkit-scrollbar-thumb {
          background: #374151;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #4b5563;
        }
      `}</style>
    </div>
  );
} 