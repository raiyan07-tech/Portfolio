import { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section scrollspy
      const sections = [
        'hero',
        'about',
        'skills',
        'experience',
        'education',
        'projects',
        'certifications',
        'achievements',
        'resume',
        'contact',
      ];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Resume', href: '#resume', id: 'resume' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#090a0f] border-b border-[#1e2433] py-3 shadow-md'
          : 'bg-[#090a0f]/90 backdrop-blur-sm border-b border-[#1e2433]/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Name in Lovelo */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded py-1"
          aria-label="Md Raiyan Iqbal Home"
        >
          <div className="w-8 h-8 rounded bg-[#2563eb] text-white flex items-center justify-center font-lovelo text-sm font-bold shadow-sm">
            RI
          </div>
          <div className="flex flex-col">
            <span className="font-lovelo text-base sm:text-lg font-bold tracking-wider text-white">
              MD RAIYAN IQBAL
            </span>
            <span className="text-[11px] font-body text-[#94a3b8] -mt-0.5">
              Software Developer • B.Tech CSE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1 font-body text-sm" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 rounded transition-colors ${
                  isActive
                    ? 'text-white bg-[#1e2433] font-medium border border-[#2563eb]'
                    : 'text-[#cbd5e1] hover:text-white hover:bg-[#121520]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded bg-[#121520] border border-[#1e2433] text-[#cbd5e1] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-[#3b82f6]" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0d0f17] border-b border-[#1e2433] px-6 py-5 shadow-xl">
          <nav className="flex flex-col gap-1 font-body">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded text-sm text-[#cbd5e1] hover:text-white hover:bg-[#121520] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#1e2433]">
              <a
                href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume (PDF)</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
