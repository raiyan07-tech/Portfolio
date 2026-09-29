import { ArrowDown, Flame, FileText, Sparkles, Shield, Compass, MapPin, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Draconic Ambient Backdrop Image */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <img
          src="/assets/mythic_dark_dragon.jpg"
          alt="Draconic Background"
          className="w-full h-full object-cover object-center opacity-25 scale-105 filter saturate-150 contrast-125 transition-transform duration-1000"
        />
        {/* Multilayer gradient masks to melt seamlessly into obsidian black */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/70 to-[#050508]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050508] via-transparent to-[#050508]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050508_85%)]" />
      </div>

      {/* Decorative Aura Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#ffd700]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio, Title, & Action buttons */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Draconic Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0c1220]/90 border border-[#d4af37]/40 shadow-[0_0_20px_rgba(212,175,55,0.2)] backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d4ff] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ffd700]"></span>
              </span>
              <span className="text-xs uppercase tracking-widest font-mono text-[#ffd700] font-semibold">
                Draconic Software Architect
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-[#38bdf8] font-mono flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#38bdf8]" /> Kolkata, WB
              </span>
            </div>

            {/* Giant Name with Gold & Blue Draconic Flame Styling */}
            <div className="space-y-2">
              <h1 className="font-dragon text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-none">
                <span className="block gold-gradient-text drop-shadow-[0_2px_15px_rgba(212,175,55,0.4)]">
                  MD RAIYAN
                </span>
                <span className="block blue-gradient-text drop-shadow-[0_2px_20px_rgba(0,212,255,0.4)] mt-1">
                  IQBAL
                </span>
              </h1>
              <p className="font-cinzel text-lg sm:text-xl text-[#e2e8f0] font-medium tracking-wide">
                Third-Year B.Tech CSE • Full-Stack &amp; Backend Engineer
              </p>
            </div>

            {/* Summary Bio */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light leading-relaxed">
              Forging high-performance backend architectures, robust REST APIs, and reactive web interfaces.
              Grounded in the rigor of <span className="text-[#ffd700] font-medium">Java, Spring Boot, SQL</span>,
              and modern <span className="text-[#00d4ff] font-medium">JavaScript &amp; React.js</span>.
              Ready to bring relentless curiosity and execution to impactful software engineering roles.
            </p>

            {/* Core Stats / Feature Badges */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-lg py-2">
              <div className="bg-[#0b101c]/80 border border-[#d4af37]/25 rounded-xl p-3 text-center backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#ffd700]">3rd Year</div>
                <div className="text-[11px] text-slate-400 font-mono tracking-wider uppercase mt-0.5">Aliah University</div>
              </div>
              <div className="bg-[#0b101c]/80 border border-[#00d4ff]/25 rounded-xl p-3 text-center backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#00d4ff]">Full-Stack</div>
                <div className="text-[11px] text-slate-400 font-mono tracking-wider uppercase mt-0.5">Java &amp; React</div>
              </div>
              <div className="bg-[#0b101c]/80 border border-[#d4af37]/25 rounded-xl p-3 text-center backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#ffd700]">3+ Certs</div>
                <div className="text-[11px] text-slate-400 font-mono tracking-wider uppercase mt-0.5">AWS &amp; GenAI</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#socials"
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-black bg-gradient-to-r from-[#ffd700] via-[#d4af37] to-[#00d4ff] shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(0,212,255,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Compass className="w-4 h-4 text-black group-hover:rotate-45 transition-transform duration-300" />
                <span>Explore My Links</span>
              </a>

              <a
                href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-slate-200 bg-[#0c1220]/80 border border-[#d4af37]/40 hover:border-[#ffd700] hover:text-[#ffd700] hover:bg-[#d4af37]/10 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300"
              >
                <FileText className="w-4 h-4 text-[#ffd700]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm text-slate-300 hover:text-white bg-transparent hover:bg-white/5 border border-white/10 transition-all duration-300"
              >
                <Flame className="w-4 h-4 text-[#00d4ff]" />
                <span>Summon Me</span>
              </a>
            </div>

          </div>

          {/* Right Column: User's Photo framed in Draconic Armor & Glowing Runes */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-72 sm:w-84 md:w-96 aspect-square flex items-center justify-center">
              
              {/* Outer Pulsing Dragon Flame Aura */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#d4af37]/25 via-[#00d4ff]/25 to-[#ffd700]/25 blur-2xl animate-flame-pulse" />

              {/* Rotating Draconic Rune Ring */}
              <div className="absolute inset-[-14px] rounded-full border border-dashed border-[#d4af37]/40 animate-rune-spin pointer-events-none" />
              
              {/* Inner Glowing Ring */}
              <div className="absolute inset-[-4px] rounded-full p-[3px] bg-gradient-to-r from-[#ffd700] via-[#00d4ff] to-[#d4af37] shadow-[0_0_30px_rgba(0,212,255,0.4)]" />

              {/* The Photo Container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#050508] bg-[#070b14] shadow-2xl z-10 group">
                <img
                  src="/assets/raiyan_avatar.jpg"
                  alt="Md Raiyan Iqbal"
                  className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Subtle dark gradient overlay at bottom of photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/70 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Status Pill: Open to Opportunities */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-4 py-2 rounded-full bg-[#0a0f1d]/95 border border-[#d4af37]/50 shadow-[0_10px_25px_rgba(0,0,0,0.8),0_0_15px_rgba(212,175,55,0.3)] backdrop-blur-md flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-xs font-semibold tracking-wide text-slate-100 font-mono">
                  Open for Internship Roles
                </span>
              </div>

              {/* Floating Dragon Sigil Badge */}
              <div className="absolute -top-3 -right-2 z-20 w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#ffd700] to-[#00d4ff] shadow-[0_0_20px_rgba(212,175,55,0.6)]">
                <img
                  src="/assets/dragon_emblem_sigil.jpg"
                  alt="Sigil"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Down arrow scroll hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
        <a href="#socials" className="flex flex-col items-center text-xs font-mono text-slate-400 hover:text-[#ffd700]">
          <span className="tracking-widest uppercase text-[10px]">Descend</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#00d4ff] mt-1" />
        </a>
      </div>
    </section>
  );
}
