import React, { useEffect, useRef } from 'react';

// Fonts: Playfair Display (serif) for headings, Lato for body
// Styling: whitespace-heavy, black-and-white, pastel pink accent, sidebar nav
// Animations: fade-in, slide-up, underline on hover

export default function MinimalistElegance({ data }) {
  const {
    name = 'Your Name',
    headline = 'Your Profession or Tagline',
    summary = '',
    projects = [],
    experience = [],
    blog = [],
    publications = [],
    education = [],
    email = '',
    phone = '',
    location = '',
    // Add more fields as needed
  } = data || {};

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

  // Scroll-based fade-in animation
  const fadeRefs = useRef([]);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  // Helper to assign refs for fade-in, with animation type and delay
  let fadeIdx = 0;
  const fadeRef = (animation = 'fade-in', delay = 0) => (el) => {
    if (el) {
      el.classList.add(animation);
      el.style.animationDelay = `${delay}ms`;
    }
    fadeRefs.current[fadeIdx++] = el;
  };
  fadeIdx = 0;

  return (
    <div className="min-h-screen bg-white font-[Lato] flex justify-center relative overflow-x-hidden">
      {/* Animated pastel background shapes */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-full z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-60 animate-float-slow"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-100 rounded-full blur-2xl opacity-50 animate-float-medium"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-100 rounded-full blur-2xl opacity-40 animate-float-fast"></div>
      </div>
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-gray-50 border-r border-gray-100 py-12 px-8 h-full z-10">
        <div className="mb-12">
          <span className="block text-3xl font-serif font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>{name}</span>
          <span className="block text-lg text-gray-500 mt-2">{headline}</span>
        </div>
        <nav className="flex flex-col gap-6 mt-8 text-lg">
          <a href="#about" className="group transition-colors text-black hover:text-pink-400 relative sidebar-link">
            About
            <span className="sidebar-underline"></span>
          </a>
          <a href="#projects" className="group transition-colors text-black hover:text-pink-400 relative sidebar-link">
            Projects
            <span className="sidebar-underline"></span>
          </a>
          {blog && blog.length > 0 && (
            <a href="#blog" className="group transition-colors text-black hover:text-pink-400 relative sidebar-link">
              Blog
              <span className="sidebar-underline"></span>
            </a>
          )}
          <a href="#contact" className="group transition-colors text-black hover:text-pink-400 relative sidebar-link">
            Contact
            <span className="sidebar-underline"></span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl px-4 md:px-12 py-16 mx-auto z-10">
        {/* Hero Section */}
        <section className="mb-24" id="about" ref={fadeRef('fade-in-left', 0)}>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 fade-in" style={{ fontFamily: 'Playfair Display, serif' }}>{name}</h1>
          <h2 className="text-2xl md:text-3xl text-gray-700 font-light mb-8 fade-in" style={{ fontFamily: 'Lato, sans-serif' }}>{headline}</h2>
          {summary && <p className="text-xl text-gray-700 max-w-2xl fade-in" style={{ fontFamily: 'Lato, sans-serif' }}>{summary}</p>}
        </section>

        {/* Projects Section */}
        <section className="mb-24" id="projects" ref={fadeRef('fade-in-right', 0)}>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 fade-in" style={{ fontFamily: 'Playfair Display, serif' }}>Projects</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {displayProjects && displayProjects.length > 0 ? (
              displayProjects.map((project, idx) => (
                <div
                  key={idx}
                  className="relative group p-0 bg-gradient-to-br from-gray-50 to-pink-50 border border-gray-100 rounded-3xl shadow-lg hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 fade-in-up overflow-hidden"
                  ref={fadeRef(idx % 2 === 0 ? 'scale-up' : 'fade-in-up', idx * 120)}
                >
                  <div className="px-8 pt-8 pb-6">
                    {/* Company and time period as a header bar */}
                    {project.isExperience && (project.company || project.startDate) && (
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-base font-semibold text-pink-700">{project.company}</span>
                        <span className="text-xs text-gray-400 font-mono">
                          {project.startDate && (
                            <span>{formatDate(project.startDate)}{project.endDate ? ` - ${formatDate(project.endDate)}` : ' - Present'}</span>
                          )}
                        </span>
                      </div>
                    )}
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{project.name || project.title}</h3>
                    {project.description && <p className="text-gray-700 mb-3">{project.description}</p>}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium">{tech}</span>
                        ))}
                      </div>
                    )}
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-pink-600 hover:text-pink-800 underline transition-colors font-medium">View Project</a>
                    )}
                  </div>
                  {/* Decorative accent bar */}
                  <div className="absolute left-0 bottom-0 w-full h-2 bg-gradient-to-r from-pink-200 via-pink-100 to-transparent group-hover:from-pink-400 group-hover:via-pink-200 transition-all"></div>
                </div>
              ))
            ) : (
              <div className="text-gray-400 italic">No projects or experience added yet.</div>
            )}
          </div>
        </section>

        {/* Education Section */}
        {education && education.length > 0 && (
          <section className="mb-24" id="education" ref={fadeRef('fade-in-left', 0)}>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 fade-in" style={{ fontFamily: 'Playfair Display, serif' }}>Education</h2>
            <div className="space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:scale-[1.03] hover:shadow-lg transition-all duration-300 fade-in-up" ref={fadeRef(idx % 2 === 0 ? 'scale-up' : 'fade-in-up', idx * 120)}>
                  <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{edu.degree || edu.title}</h3>
                  {edu.institution && <div className="text-lg text-gray-700 mb-1">{edu.institution || edu.school}</div>}
                  {(edu.startDate || edu.endDate) && (
                    <div className="text-sm text-gray-500 mb-2">
                      {edu.startDate && <span>{formatDate(edu.startDate)}</span>}
                      {edu.startDate && edu.endDate && ' - '}
                      {edu.endDate && <span>{formatDate(edu.endDate)}</span>}
                    </div>
                  )}
                  {edu.description && <p className="text-gray-700 mt-2">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Blog Section (if any) */}
        {displayBlog && displayBlog.length > 0 && (
          <section className="mb-24" id="blog" ref={fadeRef('fade-in-right', 0)}>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 fade-in" style={{ fontFamily: 'Playfair Display, serif' }}>Blog</h2>
            <div className="space-y-8">
              {displayBlog.map((post, idx) => (
                <div key={idx} className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:scale-[1.03] hover:shadow-lg transition-all duration-300 fade-in-up" ref={fadeRef(idx % 2 === 0 ? 'scale-up' : 'fade-in-up', idx * 120)}>
                  <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{post.title}</h3>
                  <p className="text-gray-700 mb-2">{post.summary}</p>
                  {post.url && (
                    <a href={post.url} target="_blank" rel="noopener noreferrer" className="text-black hover:text-pink-400 underline transition-colors">Read More</a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section className="mb-24" id="contact" ref={fadeRef('fade-in-left', 0)}>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 fade-in" style={{ fontFamily: 'Playfair Display, serif' }}>Contact</h2>
          <div className="space-y-4 text-lg">
            {email && <div className="fade-in"><span className="font-semibold">Email:</span> <a href={`mailto:${email}`} className="underline text-black hover:text-pink-400 transition-colors">{email}</a></div>}
            {phone && <div className="fade-in"><span className="font-semibold">Phone:</span> <a href={`tel:${phone}`} className="underline text-black hover:text-pink-400 transition-colors">{phone}</a></div>}
            {location && <div className="fade-in"><span className="font-semibold">Location:</span> <span>{location}</span></div>}
          </div>
        </section>
      </main>

      {/* Animations (TailwindCSS custom classes or add to global CSS) */}
      <style jsx>{`
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.8s forwards;
          transition: opacity 0.8s, transform 0.8s;
        }
        .fade-in-up {
          opacity: 0;
          transform: translateY(40px);
          animation: fadeInUp 0.8s forwards;
          transition: opacity 0.8s, transform 0.8s;
        }
        .fade-in-visible {
          opacity: 1 !important;
          transform: none !important;
          transition: opacity 0.8s, transform 0.8s;
        }
        .fade-in-left {
          opacity: 0;
          transform: translateX(-60px);
          animation: fadeInLeft 0.9s forwards;
          transition: opacity 0.9s, transform 0.9s;
        }
        .fade-in-right {
          opacity: 0;
          transform: translateX(60px);
          animation: fadeInRight 0.9s forwards;
          transition: opacity 0.9s, transform 0.9s;
        }
        .scale-up {
          opacity: 0;
          transform: scale(0.95);
          animation: scaleUp 0.9s forwards;
          transition: opacity 0.9s, transform 0.9s;
        }
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes fadeInLeft {
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes fadeInRight {
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes scaleUp {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .sidebar-link .sidebar-underline {
          display: block;
          position: absolute;
          left: 0;
          bottom: -2px;
          height: 2px;
          width: 0;
          background: linear-gradient(90deg, #fbc2eb 0%, #a6c1ee 100%);
          border-radius: 2px;
          transition: width 0.4s cubic-bezier(.4,0,.2,1);
        }
        .sidebar-link:hover .sidebar-underline {
          width: 100%;
        }
        .animate-float-slow {
          animation: floatY 8s ease-in-out infinite alternate;
        }
        .animate-float-medium {
          animation: floatY 5s ease-in-out infinite alternate;
        }
        .animate-float-fast {
          animation: floatY 3s ease-in-out infinite alternate;
        }
        @keyframes floatY {
          0% { transform: translateY(0); }
          100% { transform: translateY(40px); }
        }
      `}</style>
    </div>
  );
} 