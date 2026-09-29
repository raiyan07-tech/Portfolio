import { User, Target, Globe, CheckCircle, ShieldCheck } from 'lucide-react';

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
    <section id="about" className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
            <User className="w-4 h-4" />
            <span>Candidate Overview</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            ABOUT ME
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative Summary & Career Objective */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Career Objective Card */}
            <div className="p-6 sm:p-7 rounded-lg bg-[#121520] border border-[#1e2433]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-3">
                <Target className="w-4 h-4" />
                <span>Career Objective</span>
              </div>
              <p className="font-body text-[#f1f5f9] text-base leading-relaxed">
                A motivated and detail-oriented Computer Science undergraduate seeking a part-time or internship
                position to gain practical experience, develop technical proficiency, and enhance communication and
                teamwork skills in a professional environment.
              </p>
            </div>

            {/* Profile Summary Card */}
            <div className="p-6 sm:p-7 rounded-lg bg-[#121520] border border-[#1e2433] space-y-4">
              <h3 className="font-lovelo text-xl font-bold text-white tracking-wide">
                PROFILE SUMMARY
              </h3>
              <p className="font-body text-[#cbd5e1] text-base leading-relaxed">
                Third-year B.Tech Computer Science &amp; Engineering student at Aliah University with a solid foundation
                in full-stack and back-end web development, including <strong className="text-white font-medium">JavaScript, React.js, Java, and Spring Boot</strong>.
              </p>
              <p className="font-body text-[#cbd5e1] text-base leading-relaxed">
                Familiar with relational databases (<strong className="text-white font-medium">SQL, Oracle DB</strong>), REST API development,
                back-end architecture, and blockchain fundamentals. Eager to apply and further develop practical software
                development skills through an internship or entry-level opportunity.
              </p>
            </div>

          </div>

          {/* Right Column: Spoken Languages & Professional Competencies */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Spoken Languages */}
            <div className="p-6 rounded-lg bg-[#121520] border border-[#1e2433]">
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
            </div>

            {/* Core Professional Strengths */}
            <div className="p-6 rounded-lg bg-[#121520] border border-[#1e2433]">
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
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
