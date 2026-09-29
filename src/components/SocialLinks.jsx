import { useState } from 'react';
import { ExternalLink, Copy, Check, Sparkles, Flame, ShieldAlert, ArrowUpRight } from 'lucide-react';

export default function SocialLinks() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const linksData = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      actionText: 'Explore my LinkedIn',
      url: 'https://linkedin.com/in/md-raiyan-iqbal-120546401',
      handle: 'in/md-raiyan-iqbal-120546401',
      description:
        'Connect with me professionally, discover my academic milestones, and follow my software engineering career updates.',
      badge: 'Professional Network',
      accentColor: '#0a66c2',
      glowColor: 'rgba(10, 102, 194, 0.4)',
      borderHover: 'hover:border-[#00d4ff]',
      icon: (
        <svg className="w-8 h-8 fill-current text-[#00d4ff]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      id: 'github',
      name: 'GitHub',
      actionText: 'Explore my GitHub',
      url: 'https://github.com/raiyan07-tech',
      handle: '@raiyan07-tech',
      description:
        'Inspect my code repositories, technical projects, algorithms, backend architectures, and open-source contributions.',
      badge: 'Code & Architecture',
      accentColor: '#ffd700',
      glowColor: 'rgba(255, 215, 0, 0.4)',
      borderHover: 'hover:border-[#ffd700]',
      icon: (
        <svg className="w-8 h-8 fill-current text-[#ffd700]" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      id: 'twitter',
      name: 'Twitter (X)',
      actionText: 'Explore my X (Twitter)',
      url: 'https://x.com/MdRaiyanIqbal',
      handle: '@MdRaiyanIqbal',
      description:
        'Follow my thoughts on modern web development, engineering discussions, software tips, and day-to-day coding adventures.',
      badge: 'Dispatches & Tech Discourse',
      accentColor: '#38bdf8',
      glowColor: 'rgba(56, 189, 248, 0.4)',
      borderHover: 'hover:border-[#00d4ff]',
      icon: (
        <svg className="w-8 h-8 fill-current text-white" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      id: 'email',
      name: 'Direct Dispatch',
      actionText: 'Explore my Email Dispatch',
      url: 'mailto:mdraiyaniqbal097@gmail.com',
      handle: 'mdraiyaniqbal097@gmail.com',
      description:
        'Initiate direct communication for internship offers, tech collaborations, or engineering consultations directly to my inbox.',
      badge: 'Direct Correspondence',
      accentColor: '#d4af37',
      glowColor: 'rgba(212, 175, 55, 0.4)',
      borderHover: 'hover:border-[#ffd700]',
      icon: (
        <svg className="w-8 h-8 fill-none stroke-current text-[#ffd700]" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
  ];

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <section id="socials" className="py-24 relative z-10">
      {/* Background radial aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#ffd700]/5 via-[#00d4ff]/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0f1d] border border-[#d4af37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Flame className="w-4 h-4 text-[#ffd700] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#ffd700] font-semibold">
              The Draconic Nexus
            </span>
          </div>

          <h2 className="font-dragon text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gold-gradient-text">EXPLORE MY</span>{' '}
            <span className="blue-gradient-text">DOMAINS</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Navigate through my official web presences. Every link connects you directly with my
            engineering repositories, career updates, and real-time dispatches.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {linksData.map((item, index) => (
            <div
              key={item.id}
              className={`group relative rounded-2xl bg-gradient-to-b from-[#0e1424]/90 to-[#070b14]/95 border border-[#d4af37]/25 p-8 transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_15px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl ${item.borderHover}`}
            >
              {/* Corner Dragon Accents */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden rounded-tr-2xl">
                <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-bl from-[#ffd700]/30 to-transparent transform rotate-45" />
              </div>

              <div className="flex flex-col h-full justify-between space-y-6">
                
                {/* Header: App Logo + Tag + Title */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* App Logo Emblem */}
                    <div className="relative w-16 h-16 rounded-2xl p-[2px] bg-gradient-to-tr from-[#d4af37] via-[#050508] to-[#00d4ff] shadow-[0_0_20px_rgba(0,0,0,0.6)] group-hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-all duration-300">
                      <div className="w-full h-full rounded-[14px] bg-[#070b14] flex items-center justify-center p-3">
                        {item.icon}
                      </div>
                    </div>

                    {/* Badge */}
                    <span className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#050508] text-slate-300 border border-white/10 group-hover:border-[#d4af37]/40 transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  {/* Main Action Text ("Explore my LinkedIn", etc.) */}
                  <h3 className="font-dragon text-2xl font-bold text-white group-hover:text-[#ffd700] transition-colors flex items-center gap-2">
                    <span>{item.actionText}</span>
                  </h3>

                  {/* Handle display */}
                  <div className="mt-1 font-mono text-sm text-[#00d4ff] flex items-center gap-2">
                    <span>{item.handle}</span>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-slate-300 text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Footer Buttons: Clickable Link & Copy */}
                <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                  {/* Clickable primary action link */}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#00d4ff] text-black font-semibold text-sm shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(0,212,255,0.6)] hover:brightness-110 active:scale-98 transition-all duration-300"
                  >
                    <span>{item.actionText}</span>
                    <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
                  </a>

                  {/* Quick Copy button */}
                  <button
                    onClick={() => handleCopy(item.url, index)}
                    title="Copy URL to clipboard"
                    className="p-3 rounded-xl bg-[#070b14] text-slate-300 hover:text-[#ffd700] border border-white/10 hover:border-[#ffd700]/50 transition-all duration-200"
                    aria-label={`Copy link for ${item.name}`}
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Dragon's Oath Banner */}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-[#0c1222] via-[#090d18] to-[#0c1222] border border-[#d4af37]/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#ffd700]/10 border border-[#ffd700]/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-[#ffd700]" />
            </div>
            <div>
              <h4 className="font-dragon text-lg font-bold text-white">
                Always Open for Meaningful Collaborations
              </h4>
              <p className="text-slate-400 text-sm font-light mt-0.5">
                Whether you have an internship position, software challenge, or want to connect — my channels are live.
              </p>
            </div>
          </div>
          <a
            href="mailto:mdraiyaniqbal097@gmail.com"
            className="whitespace-nowrap px-6 py-3 rounded-xl bg-[#050508] border border-[#00d4ff]/40 text-[#00d4ff] hover:text-white hover:bg-[#00d4ff]/10 font-mono text-sm tracking-wide transition-all shadow-[0_0_15px_rgba(0,212,255,0.2)]"
          >
            Dispatch Direct Email →
          </a>
        </div>

      </div>
    </section>
  );
}
