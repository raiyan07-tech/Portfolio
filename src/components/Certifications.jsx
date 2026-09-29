import { Award, CheckCircle2, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certs = [
    {
      title: 'Introduction to Generative AI',
      issuer: 'Industry Recognized Certification',
      issueDate: '4th Aug 2026',
      certCode: '10557708',
      description:
        'Covers the architectural foundations of generative models, transformer architectures, large language models (LLMs), and practical generative AI applications.',
      tags: ['Generative AI', 'Deep Learning', 'LLMs', 'Neural Networks'],
      accent: '#ffd700',
      badgeColor: 'border-[#ffd700]/40 text-[#ffd700]',
    },
    {
      title: 'Introduction to Prompt Engineering with GitHub Copilot',
      issuer: 'GitHub / Microsoft Ecosystem',
      issueDate: '11th Aug 2026',
      certCode: '10589109',
      description:
        'Advanced prompt framing, zero-shot and few-shot conditioning, AI-assisted code generation, test automation, and contextual pair programming workflows.',
      tags: ['Prompt Engineering', 'GitHub Copilot', 'Dev Productivity', 'Context Framing'],
      accent: '#00d4ff',
      badgeColor: 'border-[#00d4ff]/40 text-[#00d4ff]',
    },
    {
      title: 'Fundamentals of DevOps on AWS',
      issuer: 'Amazon Web Services (AWS)',
      issueDate: '17th Aug 2026',
      certCode: '10612202',
      description:
        'Core CI/CD deployment pipelines, AWS cloud infrastructure, containerization, infrastructure as code concepts, and cloud reliability standards.',
      tags: ['AWS Cloud', 'DevOps', 'CI/CD Pipelines', 'Cloud Architecture'],
      accent: '#ffd700',
      badgeColor: 'border-[#ffd700]/40 text-[#ffd700]',
    },
  ];

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0f1d] border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Award className="w-4 h-4 text-[#ffd700]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#ffd700] font-semibold">
              Scrolls of Validation
            </span>
          </div>

          <h2 className="font-dragon text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gold-gradient-text">OFFICIAL</span>{' '}
            <span className="blue-gradient-text">CERTIFICATIONS</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Verified technical credentials validating proficiencies across Generative AI, Prompt Engineering,
            and Cloud DevOps infrastructure.
          </p>
        </div>

        {/* Certifications Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert) => (
            <div
              key={cert.certCode}
              className="group relative rounded-2xl bg-gradient-to-b from-[#0e1526]/90 to-[#070b14]/95 border border-[#d4af37]/25 p-7 hover:border-[#00d4ff]/50 transition-all duration-300 hover:-translate-y-2 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl flex flex-col justify-between"
            >
              {/* Ornate Wax Seal Icon */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ffd700]/20 to-[#00d4ff]/20 border border-[#d4af37]/40 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.25)]">
                    <ShieldCheck className="w-6 h-6 text-[#ffd700]" />
                  </div>
                  <span className={`text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#050508] border ${cert.badgeColor}`}>
                    Verified Credential
                  </span>
                </div>

                <h3 className="font-dragon text-xl font-bold text-white group-hover:text-[#ffd700] transition-colors leading-snug">
                  {cert.title}
                </h3>

                <p className="text-xs font-mono text-[#38bdf8] mt-1.5 flex items-center gap-1.5">
                  <span>Issued: {cert.issueDate}</span>
                </p>

                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed mt-4">
                  {cert.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#070b14] text-slate-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificate Verification Code Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="text-[11px] font-mono text-slate-400">
                  Code: <span className="text-[#ffd700] font-semibold">{cert.certCode}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Authenticated</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
