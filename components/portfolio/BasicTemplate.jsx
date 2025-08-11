import { Mail, Phone, MapPin, Calendar, ExternalLink, Award, BookOpen, Users, Globe, Heart } from 'lucide-react';

export default function BasicTemplate({ data, theme }) {
  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-32 animate-pulse mx-auto"></div>
        </div>
      </div>
    );
  }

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
    interests = []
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

  // Theme defaults
  const themeColors = theme?.colors || { primary: 'from-blue-600 to-purple-600', secondary: 'from-blue-50 to-purple-50' };
  const themeFont = theme?.font || 'Inter, sans-serif';

  // Helper for themed section header
  const Section = ({ title, icon: Icon, children, className = '' }) => {
    // Showcase theme: add animation and glassmorphism
    if (theme?.id === 'showcase') {
      return (
        <section
          className={`mb-12 ${className} opacity-0 translate-y-8 animate-fadein-slidein`}
          style={{ fontFamily: themeFont }}
        >
          <div className="flex items-center mb-6">
            <div className={`w-12 h-12 bg-gradient-to-r ${theme.colors.accent} animate-gradient-x rounded-2xl flex items-center justify-center mr-4 shadow-lg`}>
              <Icon className="h-6 w-6 text-white drop-shadow-lg" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 drop-shadow-md" style={{ fontFamily: themeFont }}>{title}</h2>
          </div>
          <div className={`rounded-3xl p-8 ${theme.colors.glass} shadow-2xl`}>{children}</div>
        </section>
      );
    }
    // Timeline theme: vertical timeline section
    if (theme?.id === 'timeline') {
      return (
        <section className={`mb-16 ${className} opacity-0 translate-y-8 animate-fadein-slidein`} style={{ fontFamily: themeFont }}>
          <div className="flex items-center mb-8">
            <div className={`w-12 h-12 bg-gradient-to-r ${theme.colors.accent} rounded-full flex items-center justify-center mr-4 shadow-lg`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900" style={{ fontFamily: themeFont }}>{title}</h2>
          </div>
          <div className="relative pl-8">
            <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-indigo-300 to-pink-200 rounded-full"></div>
            <div>{children}</div>
          </div>
        </section>
      );
    }
    // Neon Grid theme: glowing card section
    if (theme?.id === 'neon') {
      return (
        <section className={`mb-12 ${className} opacity-0 scale-95 animate-fadein-pop`} style={{ fontFamily: themeFont }}>
          <div className="flex items-center mb-6">
            <div className={`w-12 h-12 bg-gradient-to-r ${theme.colors.accent} rounded-xl flex items-center justify-center mr-4 ${theme.colors.neon}`}>
              <Icon className="h-6 w-6 text-white drop-shadow-lg" />
            </div>
            <h2 className="text-3xl font-extrabold text-cyan-300 drop-shadow-neon" style={{ fontFamily: themeFont }}>{title}</h2>
          </div>
          <div className={`grid md:grid-cols-2 gap-8`}>{children}</div>
        </section>
      );
    }
    // Default for other themes
    return (
      <section className={`mb-12 ${className}`} style={{ fontFamily: themeFont }}>
      <div className="flex items-center mb-6">
          <div className={`w-10 h-10 bg-gradient-to-r ${themeColors.primary} rounded-lg flex items-center justify-center mr-3`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
          <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: themeFont }}>{title}</h2>
      </div>
      {children}
    </section>
  );
  };

  const ExperienceCard = ({ item, index }) => (
    <div key={index} className="relative pl-8 pb-8 last:pb-0">
      <div className="absolute left-0 top-2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
      <div className="absolute left-2 top-6 w-0.5 bg-gray-200 h-full last:hidden"></div>
      
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{item.title || item.position}</h3>
            <p className="text-blue-600 font-medium">{item.company || item.organization}</p>
          </div>
          <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{formatDate(item.startDate)} - {item.endDate ? formatDate(item.endDate) : 'Present'}</span>
          </div>
        </div>
        
        {item.location && (
          <div className="flex items-center text-sm text-gray-500 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{item.location}</span>
          </div>
        )}
        
        {item.description && (
          <p className="text-gray-700 leading-relaxed">{item.description}</p>
        )}
        
        {item.achievements && item.achievements.length > 0 && (
          <ul className="mt-3 space-y-1">
            {item.achievements.map((achievement, i) => (
              <li key={i} className="text-sm text-gray-600 flex items-start">
                <span className="text-blue-500 mr-2 mt-1">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  const SkillBadge = ({ skill, index }) => (
    <span
      key={index}
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${themeColors.secondary} text-blue-700 border border-blue-200 hover:shadow-sm transition-shadow`}
      style={{ fontFamily: themeFont }}
    >
      {skill.name || skill}
    </span>
  );

  // Timeline Experience Card
  const TimelineExperienceCard = ({ item, index, total }) => (
    <div key={index} className="relative mb-12">
      <div className="absolute -left-8 top-2 w-6 h-6 bg-gradient-to-r from-indigo-400 to-pink-400 rounded-full border-4 border-white shadow-lg z-10"></div>
      <div className="ml-4 bg-white rounded-xl p-6 shadow-md border border-indigo-100 animate-fadein-slidein">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{item.title || item.position}</h3>
            <p className="text-pink-600 font-medium">{item.company || item.organization}</p>
          </div>
          <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{formatDate(item.startDate)} - {item.endDate ? formatDate(item.endDate) : 'Present'}</span>
          </div>
        </div>
        {item.location && (
          <div className="flex items-center text-sm text-gray-500 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{item.location}</span>
          </div>
        )}
        {item.description && (
          <p className="text-gray-700 leading-relaxed">{item.description}</p>
        )}
        {item.achievements && item.achievements.length > 0 && (
          <ul className="mt-3 space-y-1">
            {item.achievements.map((achievement, i) => (
              <li key={i} className="text-sm text-gray-600 flex items-start">
                <span className="text-pink-500 mr-2 mt-1">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {index < total - 1 && (
        <div className="absolute left-0 top-8 w-2 h-full bg-gradient-to-b from-indigo-200 to-pink-100 z-0"></div>
      )}
    </div>
  );

  // Neon Grid Card
  const NeonGridCard = ({ children }) => (
    <div className={`rounded-2xl bg-gray-900/80 border border-cyan-400 p-8 shadow-xl hover:scale-105 transition-transform duration-300 ${theme?.colors.neon}`}>
      {children}
    </div>
  );

  return (
    <div
      className={`min-h-screen ${theme?.id === 'showcase' ? 'bg-gradient-to-br from-cyan-200 via-blue-100 to-purple-100 animate-gradient-x' : theme?.id === 'timeline' ? 'bg-gradient-to-b from-indigo-50 to-pink-50' : theme?.id === 'neon' ? 'bg-gradient-to-br from-gray-900 to-blue-900' : `bg-gradient-to-br ${themeColors.secondary}`}`}
      style={{ fontFamily: themeFont }}
    >
      {/* Hero Section */}
      {theme?.id === 'showcase' ? (
        <header
          className={`relative bg-gradient-to-r ${theme.colors.primary} animate-gradient-x text-white overflow-hidden`}
          style={{ fontFamily: themeFont }}
        >
          <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full -translate-x-36 -translate-y-36 blur-2xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-[36rem] h-[36rem] bg-purple-400/20 rounded-full translate-x-48 translate-y-48 blur-3xl animate-pulse"></div>
        </div>
          <div className="relative container mx-auto px-6 py-20">
            <div className="max-w-4xl flex flex-col md:flex-row items-start md:items-center space-y-8 md:space-y-0 md:space-x-12">
              <div className="w-40 h-40 bg-white/40 backdrop-blur-2xl rounded-3xl flex items-center justify-center text-5xl font-extrabold border-4 border-white/30 shadow-2xl animate-float">
                {name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
              <div className="flex-1">
                <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg" style={{ fontFamily: themeFont }}>
                  {name}
                </h1>
                <p className="text-2xl md:text-3xl text-white/80 mb-8 font-light drop-shadow-md" style={{ fontFamily: themeFont }}>
                  {headline}
                </p>
                <div className="flex flex-wrap gap-4 text-base">
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center space-x-2 bg-white/30 backdrop-blur px-5 py-3 rounded-xl hover:bg-white/40 transition-colors border border-white/30 shadow-md"
                      style={{ fontFamily: themeFont }}
                    >
                      <Mail className="h-5 w-5" />
                      <span>{email}</span>
                    </a>
                  )}
                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="flex items-center space-x-2 bg-white/30 backdrop-blur px-5 py-3 rounded-xl hover:bg-white/40 transition-colors border border-white/30 shadow-md"
                      style={{ fontFamily: themeFont }}
                    >
                      <Phone className="h-5 w-5" />
                      <span>{phone}</span>
                    </a>
                  )}
                  {location && (
                    <div className="flex items-center space-x-2 bg-white/30 backdrop-blur px-5 py-3 rounded-xl border border-white/30 shadow-md" style={{ fontFamily: themeFont }}>
                      <MapPin className="h-5 w-5" />
                      <span>{location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>
      ) : theme?.id === 'timeline' ? (
        <header className={`relative bg-gradient-to-r ${theme.colors.primary} text-white overflow-hidden`} style={{ fontFamily: themeFont }}>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative container mx-auto px-6 py-16">
            <div className="max-w-4xl flex flex-col items-center">
              <div className="w-32 h-32 bg-white/30 backdrop-blur-2xl rounded-full flex items-center justify-center text-4xl font-extrabold border-4 border-white/30 shadow-2xl animate-float">
                {name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-2 leading-tight drop-shadow-lg" style={{ fontFamily: themeFont }}>{name}</h1>
              <p className="text-xl md:text-2xl text-white/80 mb-6 font-light drop-shadow-md" style={{ fontFamily: themeFont }}>{headline}</p>
              <div className="flex flex-wrap gap-4 text-base">
                {email && (
                  <a href={`mailto:${email}`} className="flex items-center space-x-2 bg-white/30 backdrop-blur px-5 py-3 rounded-xl hover:bg-white/40 transition-colors border border-white/30 shadow-md" style={{ fontFamily: themeFont }}><Mail className="h-5 w-5" /><span>{email}</span></a>
                )}
                {phone && (
                  <a href={`tel:${phone}`} className="flex items-center space-x-2 bg-white/30 backdrop-blur px-5 py-3 rounded-xl hover:bg-white/40 transition-colors border border-white/30 shadow-md" style={{ fontFamily: themeFont }}><Phone className="h-5 w-5" /><span>{phone}</span></a>
                )}
                {location && (
                  <div className="flex items-center space-x-2 bg-white/30 backdrop-blur px-5 py-3 rounded-xl border border-white/30 shadow-md" style={{ fontFamily: themeFont }}><MapPin className="h-5 w-5" /><span>{location}</span></div>
                )}
              </div>
            </div>
          </div>
        </header>
      ) : theme?.id === 'neon' ? (
        <header className={`relative bg-gradient-to-r ${theme.colors.primary} text-cyan-300 overflow-hidden`} style={{ fontFamily: themeFont }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative container mx-auto px-6 py-16">
            <div className="max-w-4xl flex flex-col items-center">
              <div className="w-32 h-32 bg-gray-900 border-4 border-cyan-400 rounded-2xl flex items-center justify-center text-4xl font-extrabold shadow-xl animate-float ${theme.colors.neon}">
                {name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mt-6 mb-2 leading-tight drop-shadow-neon" style={{ fontFamily: themeFont }}>{name}</h1>
              <p className="text-xl md:text-2xl text-cyan-200 mb-6 font-light drop-shadow-neon" style={{ fontFamily: themeFont }}>{headline}</p>
              <div className="flex flex-wrap gap-4 text-base">
                {email && (
                  <a href={`mailto:${email}`} className="flex items-center space-x-2 bg-gray-900 border border-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-900/40 transition-colors shadow-lg" style={{ fontFamily: themeFont }}><Mail className="h-5 w-5" /><span>{email}</span></a>
                )}
                {phone && (
                  <a href={`tel:${phone}`} className="flex items-center space-x-2 bg-gray-900 border border-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-900/40 transition-colors shadow-lg" style={{ fontFamily: themeFont }}><Phone className="h-5 w-5" /><span>{phone}</span></a>
                )}
                {location && (
                  <div className="flex items-center space-x-2 bg-gray-900 border border-cyan-400 px-5 py-3 rounded-xl shadow-lg" style={{ fontFamily: themeFont }}><MapPin className="h-5 w-5" /><span>{location}</span></div>
                )}
              </div>
            </div>
          </div>
        </header>
      ) : (
        <header className={`relative bg-gradient-to-r ${themeColors.primary} text-white overflow-hidden`} style={{ fontFamily: themeFont }}>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-36 -translate-y-36"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-48 translate-y-48"></div>
          </div>
          <div className="relative container mx-auto px-6 py-16">
            <div className="max-w-4xl">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl font-bold border border-white/30">
                  {name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                <div className="flex-1">
                  <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight" style={{ fontFamily: themeFont }}>
                    {name}
                  </h1>
                  <p className="text-xl md:text-2xl text-blue-100 mb-6 font-light" style={{ fontFamily: themeFont }}>
                    {headline}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-colors border border-white/20"
                        style={{ fontFamily: themeFont }}
                      >
                        <Mail className="h-4 w-4" />
                        <span>{email}</span>
                      </a>
                    )}
                    {phone && (
                      <a
                        href={`tel:${phone}`}
                        className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-colors border border-white/20"
                        style={{ fontFamily: themeFont }}
                      >
                        <Phone className="h-4 w-4" />
                        <span>{phone}</span>
                      </a>
                    )}
                    {location && (
                      <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20" style={{ fontFamily: themeFont }}>
                        <MapPin className="h-4 w-4" />
                      <span>{location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      )}

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* About Section */}
          {summary && (
            <Section title="About" icon={Users}>
              {theme?.id === 'neon' ? (
                <NeonGridCard>
                  <p className="text-cyan-200 leading-relaxed text-lg">{summary}</p>
                </NeonGridCard>
              ) : (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <p className="text-gray-700 leading-relaxed text-lg">{summary}</p>
              </div>
              )}
            </Section>
          )}

          {/* Experience Section */}
          {safeExperience.length > 0 && (
            <Section title="Experience" icon={ExternalLink}>
              {theme?.id === 'timeline' ? (
                <div className="space-y-0">
                  {safeExperience.map((item, index) => (
                    <TimelineExperienceCard key={index} item={item} index={index} total={safeExperience.length} />
                  ))}
                </div>
              ) : theme?.id === 'neon' ? (
                <>
                  {safeExperience.map((item, index) => (
                    <NeonGridCard key={index}>
                      <ExperienceCard item={item} index={index} />
                    </NeonGridCard>
                  ))}
                </>
              ) : (
              <div className="space-y-0">
                {safeExperience.map((item, index) => (
                  <ExperienceCard key={index} item={item} index={index} />
                ))}
              </div>
              )}
            </Section>
          )}

          {/* Education Section */}
          {safeEducation.length > 0 && (
            <Section title="Education" icon={BookOpen}>
              {theme?.id === 'timeline' ? (
                <div className="space-y-0">
                  {safeEducation.map((item, index) => (
                    <TimelineExperienceCard key={index} item={item} index={index} total={safeEducation.length} />
                  ))}
                </div>
              ) : theme?.id === 'neon' ? (
                <>
                  {safeEducation.map((item, index) => (
                    <NeonGridCard key={index}>
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-cyan-200">{item.degree || item.title}</h3>
                          <p className="text-pink-400 font-medium">{item.school || item.institution}</p>
                        </div>
                        <div className="flex items-center text-sm text-cyan-400 mt-2 md:mt-0">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>{formatDate(item.startDate)} - {item.endDate ? formatDate(item.endDate) : 'Present'}</span>
                        </div>
                      </div>
                      {item.description && (
                        <p className="text-cyan-100 mt-2">{item.description}</p>
                      )}
                    </NeonGridCard>
                  ))}
                </>
              ) : (
              <div className="space-y-4">
                {safeEducation.map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.degree || item.title}</h3>
                        <p className="text-blue-600 font-medium">{item.school || item.institution}</p>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{formatDate(item.startDate)} - {item.endDate ? formatDate(item.endDate) : 'Present'}</span>
                      </div>
                    </div>
                    {item.description && (
                      <p className="text-gray-700 mt-2">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
              )}
            </Section>
          )}

          {/* Skills Section */}
          {safeSkills.length > 0 && (
            <Section title="Skills" icon={Award}>
              {theme?.id === 'neon' ? (
                <NeonGridCard>
                  <div className="flex flex-wrap gap-2">
                    {safeSkills.map((skill, index) => (
                      <SkillBadge key={index} skill={skill} index={index} />
                    ))}
                  </div>
                </NeonGridCard>
              ) : (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex flex-wrap gap-2">
                  {safeSkills.map((skill, index) => (
                    <SkillBadge key={index} skill={skill} index={index} />
                  ))}
                </div>
              </div>
              )}
            </Section>
          )}

          {/* Projects Section */}
          {safeProjects.length > 0 && (
            <Section title="Projects" icon={ExternalLink}>
              {theme?.id === 'neon' ? (
                <>
                  {safeProjects.map((project, index) => (
                    <NeonGridCard key={index}>
                      <h3 className="text-lg font-semibold text-cyan-200 mb-2">{project.name || project.title}</h3>
                      {project.description && (
                        <p className="text-cyan-100 mb-4">{project.description}</p>
                      )}
                      {project.technologies && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {project.technologies.map((tech, i) => (
                            <span key={i} className="px-2 py-1 bg-cyan-900 text-cyan-300 text-xs rounded-md">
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
                          className="inline-flex items-center text-pink-400 hover:text-cyan-300 font-medium"
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          View Project
                        </a>
                      )}
                    </NeonGridCard>
                  ))}
                </>
              ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {safeProjects.map((project, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name || project.title}</h3>
                    {project.description && (
                      <p className="text-gray-700 mb-4">{project.description}</p>
                    )}
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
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
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Project
                      </a>
                    )}
                  </div>
                ))}
              </div>
              )}
            </Section>
          )}

          {/* Additional Sections */}
          {(safeCertifications.length > 0 || safeAwards.length > 0 || safeVolunteering.length > 0) && (
            <Section title="Additional Information" icon={Heart}>
              <div className="grid md:grid-cols-2 gap-6">
                {safeCertifications.length > 0 && (
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2 text-blue-500" />
                      Certifications
                    </h3>
                    <div className="space-y-3">
                      {safeCertifications.map((cert, index) => (
                        <div key={index}>
                          <p className="font-medium text-gray-900">{cert.name || cert.title}</p>
                          <p className="text-sm text-gray-600">{cert.issuer || cert.organization}</p>
                          {cert.date && (
                            <p className="text-xs text-gray-500">{formatDate(cert.date)}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {safeAwards.length > 0 && (
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2 text-purple-500" />
                      Awards
                    </h3>
                    <div className="space-y-3">
                      {safeAwards.map((award, index) => (
                        <div key={index}>
                          <p className="font-medium text-gray-900">{award.name || award.title}</p>
                          <p className="text-sm text-gray-600">{award.issuer || award.organization}</p>
                          {award.date && (
                            <p className="text-xs text-gray-500">{formatDate(award.date)}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {safeVolunteering.length > 0 && (
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 md:col-span-2">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-red-500" />
                      Volunteering
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {safeVolunteering.map((vol, index) => (
                        <div key={index}>
                          <p className="font-medium text-gray-900">{vol.role || vol.title}</p>
                          <p className="text-sm text-gray-600">{vol.organization}</p>
                          {vol.description && (
                            <p className="text-sm text-gray-700 mt-1">{vol.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Section>
          )}

          {/* Languages & Interests */}
          {(safeLanguages.length > 0 || safeInterests.length > 0) && (
            <div className="grid md:grid-cols-2 gap-6">
              {safeLanguages.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Globe className="h-5 w-5 mr-2 text-green-500" />
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {safeLanguages.map((lang, index) => (
                      <span key={index} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">
                        {lang.name || lang} {lang.proficiency && `(${lang.proficiency})`}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {safeInterests.length > 0 && (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Heart className="h-5 w-5 mr-2 text-pink-500" />
                    Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {safeInterests.map((interest, index) => (
                      <span key={index} className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-sm">
                        {interest.name || interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>Generated with ❤️ by PortfolioGen</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
