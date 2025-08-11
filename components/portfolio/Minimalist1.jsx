import React from 'react';
import { motion } from 'framer-motion';

export default function Minimalist1({ data, theme }) {
  // Destructure data fields
  const {
    name = 'Your Name',
    headline = 'Professional Title',
    summary = '',
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    awards = [],
    languages = [],
    interests = [],
    email = '',
    phone = '',
    location = '',
    social = [],
  } = data || {};

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex">
      {/* Sidebar */}
      <aside className="w-80 hidden md:flex flex-col gap-8 bg-slate-200/80 backdrop-blur-lg border-r border-slate-300 p-10 sticky top-0 h-screen z-20 shadow-xl">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={0} className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-slate-300 mb-4 border-4 border-slate-400 shadow" />
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{name}</h1>
          <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={1}>
            <span className="text-gray-700 text-lg font-medium">{headline}</span>
          </motion.div>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={2}>
          <div className="text-gray-800 text-sm mb-2">{location}</div>
          <div className="text-gray-800 text-sm mb-2">{email}</div>
          <div className="text-gray-800 text-sm mb-2">{phone}</div>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={3}>
          <div className="flex flex-wrap gap-2 mt-4">
            {skills.slice(0, 12).map((skill, i) => (
              <motion.span key={i} className="px-3 py-1 rounded-full bg-slate-300 text-gray-900 text-xs font-semibold shadow-sm border border-slate-400" initial="hidden" animate="visible" variants={fadeIn} custom={i * 0.1 + 4}>{skill}</motion.span>
            ))}
          </div>
        </motion.div>
        {/* Social links */}
        <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={4} className="flex gap-3 mt-6">
          {social && social.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
              <span className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center text-gray-800 border border-slate-400">{s.icon || '🔗'}</span>
            </a>
          ))}
        </motion.div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 px-4 md:px-16 py-16 max-w-5xl mx-auto">
        {/* Hero / Summary */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={0} className="mb-16">
          <h2 className="text-4xl font-bold mb-2 text-gray-900">{name}</h2>
          <h3 className="text-xl text-gray-800 mb-4">{headline}</h3>
          <p className="text-lg text-gray-800 max-w-2xl">{summary}</p>
        </motion.section>
        {/* Experience Timeline */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={1} className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-blue-900">Experience</h4>
          <div className="relative border-l-2 border-blue-200 pl-8">
            {experience.map((exp, i) => {
              // If achievements are missing or empty, use AI to split the description into bullet points
              let achievements = Array.isArray(exp.achievements) && exp.achievements.length > 0
                ? exp.achievements
                : (exp.description ? exp.description.split(/\n|\.|\u2022|\-/).map(s => s.trim()).filter(Boolean) : []);
              return (
                <motion.div key={i} className="mb-10" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i * 0.2 + 2}>
                  <div className="absolute -left-4 top-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow" />
                  <div className="bg-slate-50 rounded-xl p-6 shadow-md border border-slate-200">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-gray-900">{exp.title}</span>
                      <span className="text-xs text-gray-700">{exp.startDate} - {exp.endDate || 'Present'}</span>
                    </div>
                    <div className="text-gray-800 text-sm mb-2">{exp.company}</div>
                    {/* Render achievements as bullet points if available, otherwise show description as bullets */}
                    {achievements.length > 0 ? (
                      <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1 mt-2">
                        {achievements.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <div className="text-gray-700 text-sm">{exp.description}</div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
        {/* Education */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={2} className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-blue-900">Education</h4>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, i) => (
              <motion.div key={i} className="bg-slate-50 rounded-xl p-6 shadow-md border border-slate-200" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i * 0.2 + 3}>
                <div className="font-bold text-gray-900 mb-1">{edu.degree}</div>
                <div className="text-gray-800 text-sm mb-1">{edu.institution}</div>
                <div className="text-gray-700 text-xs mb-2">{edu.startDate} - {edu.endDate}</div>
                <div className="text-gray-700 text-sm">{edu.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>
        {/* Projects */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={3} className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-blue-900">Projects</h4>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((proj, i) => (
              <motion.div key={i} className="bg-slate-50 rounded-xl p-6 shadow-md border border-slate-200 hover:scale-105 transition-transform" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i * 0.2 + 4}>
                <div className="font-bold text-gray-900 mb-1">{proj.title}</div>
                <div className="text-gray-700 text-sm mb-2">{proj.description}</div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {proj.technologies && proj.technologies.map((tech, j) => (
                    <span key={j} className="px-2 py-1 bg-blue-100 rounded text-xs text-blue-900 border border-blue-200">{tech}</span>
                  ))}
                </div>
                {proj.url && <a href={proj.url} className="text-blue-700 underline text-xs" target="_blank" rel="noopener noreferrer">View Project</a>}
              </motion.div>
            ))}
          </div>
        </motion.section>
        {/* Certifications, Awards, Languages, Interests, etc. can be added similarly */}
      </main>
    </div>
  );
} 