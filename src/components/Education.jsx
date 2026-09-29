import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import EducationBackground from './backgrounds/EducationBackground';

export default function Education() {
  const educationList = [
    {
      institution: 'Aliah University',
      degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
      period: '2024 – 2028',
      status: 'Pursuing 3rd Year',
      location: 'Kolkata, West Bengal, India',
      description:
        'Comprehensive computer science curriculum focused on core engineering principles, system architecture, algorithmic analysis, and software engineering methodologies.',
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java)',
        'Database Management Systems (SQL & Oracle DB)',
        'Operating Systems',
        'Computer Networks',
        'RESTful API & Web Engineering'
      ],
      current: true,
    },
    {
      institution: 'Albany Hall Public School, Kolkata',
      degree: '12th Standard, ISC (Science Stream)',
      period: '2023 – 2024',
      status: 'Completed',
      location: 'Kolkata, West Bengal, India',
      description:
        'Higher secondary education focusing on advanced physical sciences, mathematics, physics, chemistry, and computer science fundamentals.',
      coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      current: false,
    },
    {
      institution: 'Albany Hall Public School, Kolkata',
      degree: '10th Standard, ICSE (Science Stream)',
      period: '2021 – 2022',
      status: 'Completed',
      location: 'Kolkata, West Bengal, India',
      description:
        'Secondary school education covering foundational sciences, mathematics, and computer applications.',
      coursework: ['Science', 'Mathematics', 'Computer Applications', 'English Literature'],
      current: false,
    },
  ];

  return (
    <motion.section
      id="education"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Education Structured Background */}
      <EducationBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            EDUCATION
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </motion.div>

        {/* Timeline List */}
        <div className="max-w-4xl space-y-8">
          {educationList.map((edu, idx) => (
            <motion.div
              key={idx}
              className="p-6 sm:p-8 rounded-lg bg-[#121520] border border-[#1e2433] transition-colors hover:border-[#3b82f6]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body">
                      {edu.status}
                    </span>
                    {edu.current && (
                      <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                    )}
                  </div>
                  <h3 className="font-lovelo text-xl sm:text-2xl font-bold text-white tracking-wide">
                    {edu.institution}
                  </h3>
                  <div className="font-body text-base text-[#cbd5e1] font-medium mt-1">
                    {edu.degree}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 font-body text-xs text-[#94a3b8]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090a0f] border border-[#1e2433] text-white">
                    <Calendar className="w-3.5 h-3.5 text-[#3b82f6]" />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#3b82f6]" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <p className="font-body text-sm sm:text-base text-[#cbd5e1] leading-relaxed mb-5">
                {edu.description}
              </p>

              {/* Coursework Tags */}
              <div className="pt-4 border-t border-[#1e2433]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94a3b8] font-body mb-2.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#3b82f6]" />
                  <span>Key Coursework &amp; Subjects</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-2.5 py-1 rounded bg-[#090a0f] border border-[#1e2433] text-xs font-body text-[#cbd5e1]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
