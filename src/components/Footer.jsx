import { ArrowUp, Flame, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#d4af37]/20 bg-[#04060b] py-12 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-[#d4af37] via-[#00d4ff] to-[#ffd700]">
              <img
                src="/assets/dragon_emblem_sigil.jpg"
                alt="Dragon Sigil"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <span className="font-dragon text-lg font-bold gold-gradient-text block">
                MD RAIYAN IQBAL
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Kolkata, WB • B.Tech CSE (2024–2028)
              </span>
            </div>
          </div>

          {/* Social quick links */}
          <div className="flex items-center gap-6 text-xs font-mono">
            <a
              href="https://linkedin.com/in/md-raiyan-iqbal-120546401"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#00d4ff] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/raiyan07-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#ffd700] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://x.com/MdRaiyanIqbal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#38bdf8] transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href="mailto:mdraiyaniqbal097@gmail.com"
              className="text-slate-400 hover:text-[#ffd700] transition-colors"
            >
              Email
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#090e1c] border border-white/10 hover:border-[#ffd700]/50 text-xs font-mono text-slate-300 hover:text-[#ffd700] transition-all cursor-pointer"
            aria-label="Ascend to top"
          >
            <span>Ascend</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#00d4ff]" />
          </button>

        </div>

        {/* Sub-footer text */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 gap-2">
          <div>
            © {new Date().getFullYear()} Md Raiyan Iqbal. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Forged in Gold &amp; Blue Dragonfire</span>
            <span>•</span>
            <span className="text-[#38bdf8]">Ready for Vercel Deployment</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
