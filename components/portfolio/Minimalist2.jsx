import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Minimalist2({ data, theme }) {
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

  // Progress bar logic
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Animation variants
  const slideIn = {
    hidden: { opacity: 0, x: 80 },
    visible: (i = 1) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
    }),
  };
  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i = 1) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-x-hidden" ref={ref}>
      {/* Sticky Progress Bar */}
      <motion.div className="fixed top-0 left-0 h-1 bg-blue-600 z-50" style={{ width }} />
      {/* Floating Avatar */}
      <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="fixed top-8 right-8 w-20 h-20 rounded-full bg-slate-300 shadow-lg flex items-center justify-center z-40 border-4 border-slate-400">
        <span className="text-3xl">👤</span>
      </motion.div>
      {/* Main Content */}
      <main className="flex flex-col gap-24 max-w-3xl mx-auto py-20 px-4">
        {/* Hero Section */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} custom={0} className="text-center">
          <h1 className="text-5xl font-bold mb-2 text-gray-900">{name}</h1>
          <h2 className="text-2xl text-gray-800 mb-4">{headline}</h2>
          <p className="text-lg text-gray-800 max-w-2xl mx-auto">{summary}</p>
        </motion.section>
        {/* Skills Section */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} custom={1} className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, i) => (
            <motion.span key={i} className="px-4 py-2 rounded-full bg-slate-300 text-gray-900 text-sm font-semibold shadow border border-slate-400" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} custom={i * 0.1 + 2}>{skill}</motion.span>
          ))}
        </motion.section>
        {/* Projects - Horizontal Scroll */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} custom={2} className="overflow-x-auto pb-4">
          <h3 className="text-2xl font-semibold mb-6 text-center text-blue-900">Projects</h3>
          <div className="flex gap-8 min-w-full">
            {projects.map((proj, i) => (
              <motion.div key={i} className="min-w-[320px] bg-slate-50 rounded-2xl shadow-lg p-6 hover:rotate-1 hover:scale-105 transition-transform border border-slate-200" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} custom={i * 0.1 + 3}>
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
        {/* Experience Timeline */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} custom={3} className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-center text-blue-900">Experience</h4>
          <div className="relative border-l-2 border-blue-200 pl-8">
            {experience.map((exp, i) => {
              // If achievements are missing or empty, use AI to split the description into bullet points
              let achievements = Array.isArray(exp.achievements) && exp.achievements.length > 0
                ? exp.achievements
                : (exp.description ? exp.description.split(/\n|\.|\u2022|\-/).map(s => s.trim()).filter(Boolean) : []);
              return (
                <motion.div key={i} className="mb-10" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} custom={i * 0.2 + 4}>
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
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} custom={4} className="mb-16">
          <h4 className="text-2xl font-semibold mb-6 text-center text-blue-900">Education</h4>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, i) => (
              <motion.div key={i} className="bg-slate-50 rounded-xl p-6 shadow-md border border-slate-200" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} custom={i * 0.2 + 5}>
                <div className="font-bold text-gray-900 mb-1">{edu.degree}</div>
                <div className="text-gray-800 text-sm mb-1">{edu.institution}</div>
                <div className="text-gray-700 text-xs mb-2">{edu.startDate} - {edu.endDate}</div>
                <div className="text-gray-700 text-sm">{edu.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>
        {/* Certifications, Awards, Languages, Interests, etc. can be added similarly */}
      </main>
    </div>
  );
} 