import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Calendar, ExternalLink, Award, BookOpen, Users, Globe, Heart, Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import { motion, useAnimation, useInView } from 'framer-motion';

export default function Sphere({ data, theme }) {
  const {
    name = 'Your Name',
    headline = 'Professional Title',
    email,
    phone,
    location,
    summary = 'Professional summary will appear here...',
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    awards = [],
    volunteering = [],
    publications = [],
    languages = [],
    courses = [],
    interests = [],
    github,
    linkedin,
    twitter,
    instagram
  } = data || {};

  // Ensure all arrays are actually arrays and not null
  const safeExperience = Array.isArray(experience) ? experience : [];
  const safeEducation = Array.isArray(education) ? education : [];
  const safeSkills = Array.isArray(skills) ? skills : [];
  const safeProjects = Array.isArray(projects) ? projects : [];
  const safeCertifications = Array.isArray(certifications) ? certifications : [];
  const safeAwards = Array.isArray(awards) ? awards : [];
  const safeVolunteering = Array.isArray(volunteering) ? volunteering : [];
  const safeLanguages = Array.isArray(languages) ? languages : [];
  const safeInterests = Array.isArray(interests) ? interests : [];

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short' 
      });
    } catch {
      return dateStr;
    }
  };

  // Sphere theme colors and styling
  const themeColors = {
    primary: 'from-blue-600 to-indigo-600',
    secondary: 'from-gray-50 to-blue-50',
    accent: 'bg-blue-500',
    card: 'bg-white',
    text: 'text-gray-900',
    textLight: 'text-gray-600',
    border: 'border-gray-200'
  };

  const themeFont = 'Inter, sans-serif';

  // Animated Section Header
  const SectionHeader = ({ title, icon: Icon, subtitle }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-center mb-12"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-4 shadow-lg"
        >
          <Icon className="h-8 w-8 text-white" />
        </motion.div>
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-3xl font-bold text-gray-900 mb-2 relative inline-block"
          style={{ fontFamily: themeFont }}
        >
          <span className="relative z-10">{title}</span>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute left-0 bottom-0 w-full h-1 bg-blue-200 origin-left z-0"
            style={{ borderRadius: 2 }}
          />
        </motion.h2>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: themeFont }}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    );
  };

  // Timeline Experience Item (single vertical line, line starts below first circle and ends above last circle)
  const TimelineExperienceItem = ({ item, index, total, circleSize }) => {
    // Split description into bullet points by period
    const bulletPoints = item.description
      ? item.description.split('.').map(s => s.trim()).filter(Boolean)
      : [];
    // Timeline line offset
    const lineTop = circleSize / 2;
    const lineBottom = circleSize / 2;
    return (
      <div className="flex w-full relative" style={{ minHeight: `${circleSize + 40}px` }}>
        {/* Left: Title, Years, Timeline */}
        <div className="flex flex-col items-end pr-4 w-1/4 relative">
          {/* Circle */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.15 }}
            className="absolute left-1/2"
            style={{
              top: 0,
              transform: 'translateX(-50%)',
              width: `${circleSize}px`,
              height: `${circleSize}px`,
              zIndex: 2
            }}
          >
            <div className="w-8 h-8 rounded-full border-4 border-cyan-400 bg-white flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-cyan-400" />
            </div>
          </motion.div>
          <div className="mt-10 text-lg font-semibold text-sky-500 mb-1 text-right" style={{ fontFamily: themeFont }}>
            {item.title || item.position}
          </div>
          <div className="text-gray-500 text-sm mb-1 text-right" style={{ fontFamily: themeFont }}>
            {formatDate(item.startDate)}{item.endDate ? ` - ${formatDate(item.endDate)}` : ' - Present'}
          </div>
        </div>
        {/* Right: Company, Location, Description, Bullets */}
        <div className="flex-[0_0_75%] pl-8 pb-12 border-l-0">
          <div className="flex items-center mb-1">
            <div className="text-lg font-bold text-gray-800 mr-2" style={{ fontFamily: themeFont }}>{item.company || item.organization}</div>
            {item.location && (
              <div className="flex items-center text-gray-500 text-sm"><MapPin className="h-4 w-4 mr-1" />{item.location}</div>
            )}
          </div>
          {bulletPoints.length > 0 && (
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              {bulletPoints.map((point, i) => (
                <li key={i} style={{ fontFamily: themeFont }}>{point}.</li>
              ))}
            </ul>
          )}
          {item.achievements && item.achievements.length > 0 && (
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              {item.achievements.map((ach, i) => (
                <li key={i} style={{ fontFamily: themeFont }}>{ach}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  };

  // Timeline Experience List (single vertical line, circles, staggered animation)
  const TimelineExperienceList = ({ experiences }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    const circleSize = 32;
    const lineTop = circleSize / 2;
    const lineBottom = circleSize / 2;
    return (
      <div ref={ref} className="relative w-full" style={{ minHeight: `${experiences.length * (circleSize + 40)}px` }}>
        {/* Single vertical line */}
        <div
          className="absolute left-1/4 bg-cyan-400 z-0"
          style={{
            top: `${lineTop}px`,
            bottom: `${lineBottom}px`,
            width: '4px',
            transform: 'translateX(-50%)',
            height: `calc(100% - ${lineTop + lineBottom}px)`
          }}
        ></div>
        {experiences.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 + index * 0.15 }}
          >
            <TimelineExperienceItem item={item} index={index} total={experiences.length} circleSize={circleSize} />
          </motion.div>
        ))}
      </div>
    );
  };

  // Project card component
  const ProjectCard = ({ project, index }) => (
    <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: themeFont }}>
        {project.name || project.title}
      </h3>
      
      {project.description && (
        <p className="text-gray-700 leading-relaxed mb-4" style={{ fontFamily: themeFont }}>
          {project.description}
        </p>
      )}
      
      {project.technologies && project.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, i) => (
            <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">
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
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
        >
          <ExternalLink className="h-4 w-4 mr-1" />
          View Project
        </a>
      )}
    </div>
  );

  // Skill card component
  const SkillCard = ({ skill, index }) => (
    <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <Award className="h-8 w-8 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: themeFont }}>
        {skill.name || skill}
      </h3>
      {skill.level && (
        <p className="text-gray-600 text-sm" style={{ fontFamily: themeFont }}>
          {skill.level}
        </p>
      )}
    </div>
  );

  // Education card component
  const EducationCard = ({ item, index }) => (
    <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1" style={{ fontFamily: themeFont }}>
            {item.degree || item.title}
          </h3>
          <p className="text-blue-600 font-semibold text-lg mb-2" style={{ fontFamily: themeFont }}>
            {item.school || item.institution}
          </p>
        </div>
        <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{formatDate(item.startDate)} - {item.endDate ? formatDate(item.endDate) : 'Present'}</span>
        </div>
      </div>
      
      {item.description && (
        <p className="text-gray-700 leading-relaxed" style={{ fontFamily: themeFont }}>
          {item.description}
        </p>
      )}
    </div>
  );

  // Sidebar Navigation Component
  const sidebarLinks = [
    { id: 'experiences', label: 'Experiences' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' },
  ];

  // Animated HorizontalNavBar with underline slide on hover
  const HorizontalNavBar = () => (
    <nav className="w-full" style={{ background: '#0097a7' }}>
      <ul className="flex flex-wrap gap-8 text-white text-lg font-medium justify-center py-4">
        {sidebarLinks.map(link => (
          <li key={link.id} className="relative group">
            <a href={`#${link.id}`} className="hover:text-white/80 transition-colors pb-1">
              {link.label}
              <span className="block h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" style={{ transitionProperty: 'transform' }}></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  // Header/Profile Section
  const ProfileSection = () => (
    <section className="flex flex-col items-center text-center py-12" id="profile" style={{ background: '#00b6c6' }}>
      <div className="w-32 h-32 rounded-full bg-white mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
        {/* Placeholder for profile image or initials */}
        <span className="text-4xl font-bold text-gray-700">{name.split(' ').map(n => n[0]).join('').toUpperCase()}</span>
      </div>
      <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: themeFont }}>{name}</h1>
      <h2 className="text-xl text-cyan-100 font-semibold mb-4" style={{ fontFamily: themeFont }}>{headline}</h2>
      <p className="text-white max-w-xl mb-6" style={{ fontFamily: themeFont }}>{summary}</p>
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {email && <a href={`mailto:${email}`} className="px-4 py-2 bg-cyan-600 text-white rounded-lg font-medium flex items-center gap-2"><Mail className="h-5 w-5" />{email}</a>}
        {phone && <a href={`tel:${phone}`} className="px-4 py-2 bg-cyan-600 text-white rounded-lg font-medium flex items-center gap-2"><Phone className="h-5 w-5" />{phone}</a>}
      </div>
      <div className="flex gap-4 mb-8">
        <a href="#contact" className="px-6 py-2 bg-cyan-700 text-white rounded-full font-semibold shadow-md hover:bg-cyan-800 transition">HIRE ME</a>
        <a href="#" className="px-6 py-2 bg-cyan-700 text-white rounded-full font-semibold shadow-md hover:bg-cyan-800 transition flex items-center gap-2"><svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4' /></svg>DOWNLOAD MY RESUME</a>
      </div>
    </section>
  );

  // --- Skills Section (circular progress, 3-column grid, badges for other skills) ---
  const CircularProgress = ({ percent }) => (
    <svg width="96" height="96" viewBox="0 0 96 96" className="mx-auto mb-4">
      <circle
        cx="48"
        cy="48"
        r="42"
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="8"
      />
      <circle
        cx="48"
        cy="48"
        r="42"
        fill="none"
        stroke="#00b6c6"
        strokeWidth="8"
        strokeDasharray={2 * Math.PI * 42}
        strokeDashoffset={2 * Math.PI * 42 * (1 - percent / 100)}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s' }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".3em"
        fontSize="1.5rem"
        fill="#333"
        fontWeight="bold"
      >
        {percent}%
      </text>
    </svg>
  );
  const TopSkills = (skillsArr) => skillsArr.filter(s => s.level || s.progress);
  const OtherSkills = (skillsArr) => skillsArr.filter(s => !s.level && !s.progress);
  const SkillsSection = () => (
    <section className="mb-0" id="skills">
      <SectionHeader title="Professional Skills" icon={Award} subtitle="Top Skills" />
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {TopSkills(safeSkills).map((skill, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <CircularProgress percent={skill.progress || 0} />
            <div className="text-xl font-bold text-gray-800 mb-1" style={{ fontFamily: themeFont }}>{skill.name}</div>
            <div className="text-gray-500 mb-2">{skill.level}{skill.years ? `, ${skill.years} years` : ''}</div>
            {skill.description && <div className="text-gray-600 text-sm mb-2">{skill.description}</div>}
          </div>
        ))}
      </div>
      <div className="text-center text-gray-500 font-medium mb-4">Other Skills</div>
      <div className="flex flex-wrap justify-center gap-3">
        {OtherSkills(safeSkills).map((skill, i) => (
          <span key={i} className="px-5 py-2 border border-gray-300 rounded-full bg-white text-gray-700 text-base font-medium shadow-sm">
            {skill.name || skill}
          </span>
        ))}
      </div>
    </section>
  );
  // --- Testimonials Section ---
  const testimonials = data.testimonials || [
    { quote: 'James is an excellent software engineer and he is passionate about what he does.', name: 'Rob Olson', role: 'Product Manager', company: 'Apple' },
    { quote: 'Sed massa leo, aliquet non velit eu, volutpat vulputate odio.', name: 'Christina Jensen', role: 'Senior Developer', company: 'Twitter' },
    { quote: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit.', name: 'Austin Ward', role: 'CEO', company: 'Startup Hub' },
  ];
  const TestimonialsSection = () => (
    <section className="mb-20" id="testimonials">
      <SectionHeader title="Testimonials" icon={Users} subtitle="What others say about me" />
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 flex flex-col h-full">
            <blockquote className="text-gray-700 italic mb-4">“{t.quote}”</blockquote>
            <div className="mt-auto">
              <div className="font-semibold text-gray-900">{t.name}</div>
              <div className="text-gray-500 text-sm">{t.role}, {t.company}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
  // --- Portfolio Section ---
  const portfolioTabs = [ 'All', 'Back-end', 'Front-end' ];
  const [portfolioTab, setPortfolioTab] = useState('All');
  const filteredProjects = portfolioTab === 'All' ? safeProjects : safeProjects.filter(p => (p.category || '').toLowerCase() === portfolioTab.toLowerCase());
  const PortfolioSection = () => (
    <section className="mb-20" id="portfolio">
      <SectionHeader title="Portfolio" icon={ExternalLink} subtitle="Some of my recent work" />
      <div className="flex gap-4 mb-6">
        {portfolioTabs.map(tab => (
          <button key={tab} onClick={() => setPortfolioTab(tab)} className={`px-4 py-2 rounded-full font-medium border ${portfolioTab === tab ? 'bg-sky-500 text-white border-sky-500' : 'bg-white text-sky-500 border-sky-200'} transition`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-bold text-gray-900 mb-3">{project.name || project.title}</h3>
            {project.technologies && project.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-sky-100 text-sky-700 text-xs rounded-full">{tech}</span>
                ))}
              </div>
            )}
            {project.description && <p className="text-gray-700 mb-4">{project.description}</p>}
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sky-500 hover:text-sky-700 font-medium">
                <ExternalLink className="h-4 w-4 mr-1" />View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
  // --- Contact Section ---
  const services = [
    'App development with ReactJS',
    'Front-end development with AngularJS',
    'Back-end development with Django/Python',
    'UI development',
    'UX prototyping',
  ];
  const ContactSection = () => (
    <section className="mb-20" id="contact">
      <SectionHeader title="Get in Touch" icon={Mail} subtitle="I’m currently taking on freelance work. Let’s connect!" />
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="mb-4">
            <div className="font-semibold text-gray-800 mb-1">Email</div>
            <a href={`mailto:${email}`} className="text-sky-500 hover:underline">{email}</a>
          </div>
          <div className="mb-4">
            <div className="font-semibold text-gray-800 mb-1">Phone</div>
            <a href={`tel:${phone}`} className="text-sky-500 hover:underline">{phone}</a>
          </div>
          <div className="mb-4">
            <div className="font-semibold text-gray-800 mb-1">Website</div>
            <span className="text-gray-600">{data.website || 'portfoliosite.com'}</span>
          </div>
        </div>
        <div>
          <div className="font-semibold text-gray-800 mb-2">I can help with the following:</div>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-4">
            {services.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
          <div className="text-gray-600 text-sm">Drop me a line at <a href={`mailto:${email}`} className="text-sky-500 hover:underline">{email}</a> or call me at <a href={`tel:${phone}`} className="text-sky-500 hover:underline">{phone}</a></div>
        </div>
      </div>
    </section>
  );
  // --- Education Section (refined) ---
  const EducationSection = () => (
    <section className="mb-20" id="education">
      <SectionHeader title="Education" icon={BookOpen} subtitle="Academic background and qualifications" />
      <div className="grid gap-8">
        {safeEducation.map((item, index) => (
          <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-sky-500 mb-1">{item.degree || item.title}</h3>
                <p className="text-gray-800 font-medium">{item.school || item.institution}</p>
              </div>
              <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
                <Calendar className="h-4 w-4 mr-1" />
                <span>{formatDate(item.startDate)} - {item.endDate ? formatDate(item.endDate) : 'Present'}</span>
              </div>
            </div>
            {item.description && <p className="text-gray-700 mt-2">{item.description}</p>}
          </div>
        ))}
      </div>
    </section>
  );
  // --- Footer ---
  const Footer = () => (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="text-gray-400 text-sm" style={{ fontFamily: themeFont }}>
            <p>© 2024 {name}. All rights reserved. | Template inspired by Sphere - 3rd Wave Media</p>
          </div>
        </div>
      </div>
    </footer>
  );

  // Card container utility
  const CardContainer = ({ children }) => (
    <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 mx-auto my-12 max-w-7xl w-full">
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50" style={{ fontFamily: themeFont }}>
      {/* Full-width Profile and NavBar */}
      <ProfileSection />
      <HorizontalNavBar />
      {/* Main Content (minimal margin, full width) */}
      <div className="flex flex-col w-full px-2">
        <main className="flex-1 w-full">
          {/* Experience Section */}
          {safeExperience.length > 0 && (
            <CardContainer>
              <section className="mb-0" id="experiences">
                <SectionHeader 
                  title="Professional Experience" 
                  icon={Users}
                  subtitle="My journey through various roles and responsibilities"
                />
                <TimelineExperienceList experiences={safeExperience} />
              </section>
            </CardContainer>
          )}
          {/* Education Section */}
          {safeEducation.length > 0 && (
            <CardContainer>
              <EducationSection />
            </CardContainer>
          )}
          {/* Skills Section */}
          {safeSkills.length > 0 && (
            <CardContainer>
              <SkillsSection />
            </CardContainer>
          )}
          {/* Testimonials Section */}
          <CardContainer>
            <TestimonialsSection />
          </CardContainer>
          {/* Portfolio Section */}
          {safeProjects.length > 0 && (
            <CardContainer>
              <PortfolioSection />
            </CardContainer>
          )}
          {/* Contact Section */}
          <CardContainer>
            <ContactSection />
          </CardContainer>
        </main>
      </div>
      <Footer />
    </div>
  );
} 