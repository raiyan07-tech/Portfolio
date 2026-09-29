import { useState } from 'react';
import { Code, Database, Cpu, Layers, Sparkles, Flame, CheckCircle2 } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Powers' },
    { id: 'languages', name: 'Languages & Frameworks' },
    { id: 'databases', name: 'Databases & Storage' },
    { id: 'architecture', name: 'Architecture & Concepts' },
  ];

  const skillsData = [
    // Languages & Frameworks
    {
      name: 'Java',
      category: 'languages',
      level: 'Proficient',
      pct: 88,
      desc: 'Object-Oriented design, multithreading, robust core backend logic, collections framework.',
      color: '#ffd700',
    },
    {
      name: 'Spring Boot',
      category: 'languages',
      level: 'Intermediate',
      pct: 82,
      desc: 'Enterprise REST services, dependency injection, JPA/Hibernate, secure backend APIs.',
      color: '#00d4ff',
    },
    {
      name: 'JavaScript (ES6+)',
      category: 'languages',
      level: 'Proficient',
      pct: 86,
      desc: 'Modern asynchronous programming, promises, DOM manipulation, functional paradigms.',
      color: '#ffd700',
    },
    {
      name: 'React.js',
      category: 'languages',
      level: 'Intermediate',
      pct: 84,
      desc: 'Component lifecycle, hooks, state management, SPA architecture, dynamic interfaces.',
      color: '#00d4ff',
    },
    {
      name: 'Python',
      category: 'languages',
      level: 'Intermediate',
      pct: 80,
      desc: 'Backend scripting, algorithmic problem solving, data manipulation, automation.',
      color: '#ffd700',
    },
    {
      name: 'HTML5 & Modern CSS3',
      category: 'languages',
      level: 'Advanced',
      pct: 90,
      desc: 'Responsive semantic layout, Flexbox/Grid, Tailwind styling, glassmorphism, animations.',
      color: '#00d4ff',
    },

    // Databases & Storage
    {
      name: 'SQL (Structured Query Language)',
      category: 'databases',
      level: 'Proficient',
      pct: 85,
      desc: 'Complex JOINs, subqueries, relational schema design, transaction integrity, indexing.',
      color: '#ffd700',
    },
    {
      name: 'Oracle DB',
      category: 'databases',
      level: 'Intermediate',
      pct: 78,
      desc: 'Relational database administration fundamentals, PL/SQL blocks, constraint models.',
      color: '#00d4ff',
    },

    // Architecture & Concepts
    {
      name: 'REST API Development',
      category: 'architecture',
      level: 'Proficient',
      pct: 88,
      desc: 'HTTP protocols, RESTful endpoints, status codes, payload serialization, API security.',
      color: '#ffd700',
    },
    {
      name: 'Back-End Architecture',
      category: 'architecture',
      level: 'Proficient',
      pct: 84,
      desc: 'Layered MVC patterns, service-repository layer decoupling, scalable server pipelines.',
      color: '#00d4ff',
    },
    {
      name: 'Blockchain Fundamentals',
      category: 'architecture',
      level: 'Foundational',
      pct: 75,
      desc: 'Decentralized ledgers, consensus algorithms, cryptographic hashing, smart contracts.',
      color: '#ffd700',
    },
    {
      name: 'Data Structures & Algorithms',
      category: 'architecture',
      level: 'Proficient',
      pct: 85,
      desc: 'Searching, sorting, tree traversals, recursion, algorithmic complexity (Big-O).',
      color: '#00d4ff',
    },
  ];

  const filteredSkills =
    activeCategory === 'all'
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0f1d] border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Cpu className="w-4 h-4 text-[#ffd700]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#ffd700] font-semibold">
              The Forge of Mastery
            </span>
          </div>

          <h2 className="font-dragon text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gold-gradient-text">TECHNICAL</span>{' '}
            <span className="blue-gradient-text">ARSENAL</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            A battle-tested set of languages, frameworks, and architectural principles forged through
            academic rigor and continuous practical projects.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#00d4ff] text-black font-semibold shadow-[0_0_20px_rgba(0,212,255,0.4)]'
                    : 'bg-[#0d1424] text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#0c1222]/90 to-[#070b14]/95 border border-[#d4af37]/20 hover:border-[#00d4ff]/50 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_5px_20px_rgba(0,0,0,0.5)] backdrop-blur-md group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-dragon text-lg font-bold text-white group-hover:text-[#ffd700] transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-xs font-mono text-[#00d4ff] flex items-center gap-1 mt-0.5">
                    <Sparkles className="w-3 h-3 text-[#ffd700]" />
                    {skill.level}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-slate-400 group-hover:text-white transition-colors">
                  {skill.pct}%
                </span>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed mb-4">
                {skill.desc}
              </p>

              {/* Glowing Progress Bar */}
              <div className="w-full h-1.5 bg-[#050508] rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full rounded-full transition-all duration-1000 group-hover:shadow-[0_0_10px_rgba(0,212,255,0.7)]"
                  style={{
                    width: `${skill.pct}%`,
                    background: `linear-gradient(90deg, #d4af37, #00d4ff)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills & Working Principles */}
        <div className="mt-14 p-8 rounded-2xl bg-[#090e1c]/80 border border-[#00d4ff]/25 backdrop-blur-md">
          <h4 className="font-dragon text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#00d4ff]" />
            <span>Operational Strengths &amp; Soft Attributes</span>
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Fast Learner', sub: 'Rapid Technology Adoption' },
              { label: 'Clear Communication', sub: 'Articulate & Cohesive' },
              { label: 'Teamwork & Adaptability', sub: 'Cross-functional Synergy' },
              { label: 'Analytical Problem Solver', sub: 'Root Cause Resolution' },
            ].map((trait) => (
              <div
                key={trait.label}
                className="p-4 rounded-xl bg-[#050508]/80 border border-white/10 hover:border-[#ffd700]/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-[#ffd700] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#00d4ff]" />
                  <span className="font-semibold text-sm text-white">{trait.label}</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">{trait.sub}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
