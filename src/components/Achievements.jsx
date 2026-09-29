import { motion } from 'motion/react';
import { Trophy, Flame, Globe, Code2 } from 'lucide-react';
import AchievementsBackground from './backgrounds/AchievementsBackground';

export default function Achievements() {
  const achievements = [
    {
      title: '100 Days of Code & Problem Solving Milestone',
      category: 'Algorithmic Discipline',
      period: 'Verified Milestone',
      description:
        'Awarded 100 Days and 50 Days algorithmic problem-solving consistency badges for continuous practice in data structures, recursion, and search algorithms.',
      icon: <Flame className="w-5 h-5 text-[#3b82f6]" />,
      stats: '100+ Days Practice',
    },
    {
      title: 'Multi-Language Algorithmic Benchmarking',
      category: 'Technical Versatility',
      period: 'Engineering Projects',
      description:
        'Successfully authored and benchmarked core algorithms across four distinct programming languages: Java, Python, C++, and C.',
      icon: <Code2 className="w-5 h-5 text-[#3b82f6]" />,
      stats: '4 Languages Tested',
    },
    {
      title: 'Trilingual Professional Communication',
      category: 'Language Proficiency',
      period: 'Global & Regional Collaboration',
      description:
        'Fluent communication across English, Hindi, and Urdu, facilitating smooth collaboration within cross-functional, multi-regional engineering teams.',
      icon: <Globe className="w-5 h-5 text-[#3b82f6]" />,
      stats: '3 Languages Spoken',
    },
  ];

  return (
    <motion.section
      id="achievements"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Achievements Background */}
      <AchievementsBackground />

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
            <Trophy className="w-4 h-4" />
            <span>Honors &amp; Milestones</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            ACHIEVEMENTS &amp; CREDENTIALS
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </motion.div>

        {/* Achievements Grid - Responsive 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              className="p-6 sm:p-7 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded bg-[#090a0f] border border-[#1e2433] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-body font-semibold uppercase tracking-wider text-[#3b82f6] px-2.5 py-0.5 rounded bg-[#090a0f] border border-[#1e2433]">
                    {item.stats}
                  </span>
                </div>

                <span className="text-xs font-medium text-[#94a3b8] font-body uppercase tracking-wider">
                  {item.category}
                </span>

                <h3 className="font-lovelo text-lg sm:text-xl font-bold text-white tracking-wide mt-1 mb-2.5">
                  {item.title}
                </h3>

                <p className="font-body text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#1e2433] flex items-center justify-between text-xs font-body text-[#94a3b8]">
                <span>Status: Verified</span>
                <span className="text-white font-medium">{item.period}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
