import { Shield, BookOpen, Flame, Compass, Code, Brain, Globe, Heart } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Code className="w-5 h-5 text-[#ffd700]" />,
      title: 'Architectural Rigor',
      description:
        'Writing clean, maintainable, and type-safe systems with Java, Spring Boot, and robust relational models.',
    },
    {
      icon: <Brain className="w-5 h-5 text-[#00d4ff]" />,
      title: 'Perpetual Evolution',
      description:
        'Rapidly absorbing modern frameworks, emerging generative AI workflows, and AWS cloud principles.',
    },
    {
      icon: <Shield className="w-5 h-5 text-[#ffd700]" />,
      title: 'Reliability & Standards',
      description:
        'Committed to sound REST API specifications, modular frontend patterns in React, and clean data structures.',
    },
    {
      icon: <Globe className="w-5 h-5 text-[#00d4ff]" />,
      title: 'Collaborative Agility',
      description:
        'Energetic team player with strong interpersonal communication, adaptability, and dedication to shared wins.',
    },
  ];

  const languages = [
    { name: 'English', level: 'Professional & Technical Proficiency' },
    { name: 'Hindi', level: 'Native / Conversational Fluency' },
    { name: 'Urdu', level: 'Native / Conversational Fluency' },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0f1d] border border-[#00d4ff]/40 shadow-[0_0_15px_rgba(0,212,255,0.2)]">
            <Shield className="w-4 h-4 text-[#00d4ff]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#00d4ff] font-semibold">
              The Genesis &amp; Lore
            </span>
          </div>

          <h2 className="font-dragon text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gold-gradient-text">ABOUT THE</span>{' '}
            <span className="blue-gradient-text">CRAFTSMAN</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            An ambitious software artisan fueled by curiosity, engineering discipline, and a desire to
            construct transformative digital systems.
          </p>
        </div>

        {/* Two-Column About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Narrative Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0c1324]/90 to-[#070b14]/95 border border-[#d4af37]/30 shadow-2xl relative overflow-hidden backdrop-blur-xl">
              
              {/* Subtle draconic watermarks */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#d4af37]/5 rounded-full blur-2xl pointer-events-none" />

              <h3 className="font-dragon text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Flame className="w-6 h-6 text-[#ffd700]" />
                <span>The Journey &amp; Ambition</span>
              </h3>

              <div className="space-y-4 text-slate-300 font-light leading-relaxed text-sm sm:text-base">
                <p>
                  I am <strong className="text-[#ffd700] font-semibold">Md Raiyan Iqbal</strong>, an aspiring Computer Science &amp; Engineering undergraduate currently pursuing my Bachelor of Technology at <strong className="text-[#00d4ff] font-semibold">Aliah University, Kolkata</strong> (2024–2028).
                </p>
                <p>
                  My engineering journey is driven by deep fascination with how distributed backends, robust databases, and fluid interactive frontends converge. Whether orchestrating transactional data layers with <span className="text-white font-medium">Java, Spring Boot, and SQL</span> or crafting responsive interfaces in <span className="text-white font-medium">React.js</span>, I prioritize precision, architectural clarity, and user value.
                </p>
                <p>
                  Beyond raw syntax, I view software as craftsmanship: solving real-world challenges through elegant abstractions, continuous learning, and adaptable team collaboration. I am currently seeking software engineering internships where I can contribute immediately while leveling up alongside seasoned engineers.
                </p>
              </div>

              {/* Language proficiencies */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#ffd700] mb-3 flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Communication Tongues</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="p-3 rounded-xl bg-[#050508]/80 border border-white/10 text-center"
                    >
                      <div className="font-semibold text-white text-sm">{lang.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Pillar Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-[#0a0f1c]/80 border border-white/10 hover:border-[#00d4ff]/40 transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#070b14] border border-[#d4af37]/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                    {pillar.icon}
                  </div>
                  <h4 className="font-dragon text-lg font-bold text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#38bdf8]">
                  <span>PILLAR 0{idx + 1}</span>
                  <span className="text-[#ffd700]">★ CORE</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
