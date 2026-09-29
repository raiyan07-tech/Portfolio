import { useState, useEffect } from 'react';
import { Menu, X, Flame, FileText, Sparkles, Compass } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills & Arsenal', href: '#skills' },
    { name: 'Explore Links', href: '#socials', highlighted: true },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050508]/85 backdrop-blur-md border-b border-[#d4af37]/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Dragon Crest */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] rounded-lg p-1"
        >
          <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-[#d4af37] via-[#00d4ff] to-[#ffd700] shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:shadow-[0_0_25px_rgba(0,212,255,0.6)] transition-all duration-300">
            <img
              src="/assets/dragon_emblem_sigil.jpg"
              alt="Dragon Sigil Emblem"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-dragon tracking-wider text-base sm:text-lg font-bold gold-gradient-text group-hover:brightness-125 transition-all">
              MD RAIYAN IQBAL
            </span>
            <span className="text-[10px] tracking-widest uppercase text-[#38bdf8] flex items-center gap-1 font-mono">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-ping" />
              Draconic Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                link.highlighted
                  ? 'text-[#ffd700] bg-gradient-to-r from-[#d4af37]/15 to-[#00d4ff]/15 border border-[#d4af37]/40 hover:border-[#ffd700] hover:shadow-[0_0_15px_rgba(255,215,0,0.3)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#ffd700] text-black shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.7)] hover:scale-105 transition-all duration-300"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume / CV</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-[#0e1626] border border-[#d4af37]/30 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#ffd700]" /> : <Menu className="w-6 h-6 text-[#00d4ff]" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070a12]/95 backdrop-blur-xl border-b border-[#d4af37]/20 px-6 py-6 transition-all animate-fadeIn">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-3 rounded-lg text-base font-medium flex items-center justify-between ${
                  link.highlighted
                    ? 'text-[#ffd700] bg-[#d4af37]/10 border border-[#d4af37]/30'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                <span>{link.name}</span>
                {link.highlighted && <Compass className="w-4 h-4 text-[#00d4ff]" />}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#00d4ff] text-black font-semibold text-sm"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
