import { GraduationCap, Calendar, MapPin, Sparkles, BookOpen, Award } from 'lucide-react';

export default function Education() {
  const timeline = [
    {
      institution: 'Aliah University, Kolkata',
      degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
      period: '2024 – 2028',
      status: 'Pursuing (3rd Year)',
      statusType: 'active',
      details:
        'Engaged in rigorous undergraduate study covering Data Structures & Algorithms, Object-Oriented Software Design (Java), Relational Database Management Systems (SQL/Oracle), Computer Networks, Operating Systems, and Full-Stack Web Technologies.',
      highlights: ['B.Tech CSE', '3rd Year Undergrad', 'Core CS Curriculum'],
      accent: '#ffd700',
    },
    {
      institution: 'Albany Hall Public School, Kolkata',
      degree: '12th Standard, ISC (Science Stream)',
      period: '2023 – 2024',
      status: 'Completed (64%)',
      statusType: 'completed',
      details:
        'Focused on core scientific and mathematical foundations including Advanced Mathematics, Physics, Chemistry, and Computer Science fundamentals.',
      highlights: ['ISC Board', 'Science Stream', 'Kolkata, WB'],
      accent: '#00d4ff',
    },
    {
      institution: 'Albany Hall Public School, Kolkata',
      degree: '10th Standard, ICSE (Science & Mathematics)',
      period: '2021 – 2022',
      status: 'Completed (71.8%)',
      statusType: 'completed',
      details:
        'Established strong foundational competencies in analytical reasoning, algebraic mathematics, sciences, and foundational digital literacy.',
      highlights: ['ICSE Board', '71.8% Score', 'Secondary Education'],
      accent: '#ffd700',
    },
  ];

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0f1d] border border-[#00d4ff]/40 shadow-[0_0_15px_rgba(0,212,255,0.2)]">
            <GraduationCap className="w-4 h-4 text-[#00d4ff]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#00d4ff] font-semibold">
              Chronicles of Knowledge
            </span>
          </div>

          <h2 className="font-dragon text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gold-gradient-text">ACADEMIC</span>{' '}
            <span className="blue-gradient-text">JOURNEY</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            The educational foundation and institutional milestones that forged my technical discipline
            and problem-solving faculties.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Dragon Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#ffd700] via-[#00d4ff] to-[#ffd700] transform -translate-x-1/2 shadow-[0_0_15px_rgba(0,212,255,0.6)]" />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.institution + item.period}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-4 sm:left-1/2 top-1.5 -translate-x-1/2 z-20 w-8 h-8 rounded-full bg-[#050508] border-2 border-[#ffd700] flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.7)]">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        item.statusType === 'active'
                          ? 'bg-[#00d4ff] animate-ping'
                          : 'bg-[#ffd700]'
                      }`}
                    />
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                    <div className="p-7 rounded-2xl bg-gradient-to-b from-[#0e1526]/90 to-[#070b14]/95 border border-[#d4af37]/25 hover:border-[#00d4ff]/40 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl group">
                      
                      {/* Period & Status Pill */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="flex items-center gap-1.5 text-xs font-mono text-[#00d4ff]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </span>
                        <span
                          className={`text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${
                            item.statusType === 'active'
                              ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/40'
                              : 'bg-amber-950/40 text-[#ffd700] border-amber-500/40'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      {/* Institution Title */}
                      <h3 className="font-dragon text-xl font-bold text-white group-hover:text-[#ffd700] transition-colors">
                        {item.institution}
                      </h3>

                      {/* Degree */}
                      <p className="text-sm font-medium text-[#38bdf8] mt-1 font-cinzel">
                        {item.degree}
                      </p>

                      {/* Description */}
                      <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed mt-3">
                        {item.details}
                      </p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#050508] text-slate-400 border border-white/10"
                          >
                            {h}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
