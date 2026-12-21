import { motion } from 'motion/react';
import { User, Target, Globe, CheckCircle, ShieldCheck } from 'lucide-react';
import AboutBackground from './backgrounds/AboutBackground';

export default function About() {
  const softSkills = [
    { name: 'Fast Learner', detail: 'Rapidly learns and applies new frameworks, libraries, and engineering concepts.' },
    { name: 'Good Communication', detail: 'Clear, concise technical and interpersonal communication in collaborative settings.' },
    { name: 'Teamwork & Adaptability', detail: 'Works productively in diverse teams and adapts readily to project requirements.' },
    { name: 'Analytical Thinking', detail: 'Methodical approach to debugging, algorithmic logic, and database schemas.' },
  ];

  const languages = [
    { language: 'English', proficiency: 'Professional Working Proficiency' },
    { language: 'Hindi', proficiency: 'Native / Bilingual Proficiency' },
    { language: 'Urdu', proficiency: 'Native / Bilingual Proficiency' },
  ];

  return (
    <motion.section
      id="about"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle About Animated Background */}
      <AboutBackground />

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
            <User className="w-4 h-4" />
            <span>Candidate Overview</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            ABOUT ME
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative Summary & Career Objective */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Career Objective Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-6 sm:p-7 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-3">
                <Target className="w-4 h-4" />
                <span>Career Objective</span>
              </div>
              <p className="font-body text-[#f1f5f9] text-base leading-relaxed">
                A motivated and detail-oriented Computer Science undergraduate seeking a part-time or internship
                position to gain practical experience, develop technical proficiency, and enhance communication and
                teamwork skills in a professional environment.
              </p>
            </motion.div>

            {/* Profile Summary Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-6 sm:p-7 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors space-y-4"
            >
              <h3 className="font-lovelo text-xl font-bold text-white tracking-wide">
                PROFILE SUMMARY
              </h3>
              <p className="font-body text-[#cbd5e1] text-base leading-relaxed">
                Third-year B.Tech Computer Science &amp; Engineering student at Aliah University and aspiring MERN Stack Developer
                with a solid foundation in web development using <strong className="text-white font-medium">Java, JavaScript (ES6+), React.js, Express.js, HTML5, and CSS3</strong>.
              </p>
              <p className="font-body text-[#cbd5e1] text-base leading-relaxed">
                Experienced in building interactive web applications, <strong className="text-white font-medium">REST API development, back-end architecture,</strong> and
                core <strong className="text-white font-medium">data structures &amp; algorithms</strong>, with projects spanning real-time collaborative editing,
                data visualization, and offline-first safety applications. Eager to apply and further develop practical software
                development skills through an internship or entry-level opportunity.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Spoken Languages & Professional Competencies */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {/* Spoken Languages */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-6 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-4">
                <Globe className="w-4 h-4" />
                <span>Languages</span>
              </div>
              <div className="space-y-3 font-body">
                {languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="p-3 rounded bg-[#090a0f] border border-[#1e2433] flex items-center justify-between"
                  >
                    <span className="font-semibold text-white text-sm">{lang.language}</span>
                    <span className="text-xs text-[#94a3b8]">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Core Professional Strengths */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="p-6 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Professional Attributes</span>
              </div>
              <div className="space-y-3 font-body">
                {softSkills.map((skill) => (
                  <div key={skill.name} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-white">{skill.name}</div>
                      <div className="text-xs text-[#94a3b8] leading-normal">{skill.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
