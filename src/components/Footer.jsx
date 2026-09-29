import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { LinkedinIcon, GithubIcon, TwitterXIcon } from './Icons';
import FooterBackground from './backgrounds/FooterBackground';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050608] border-t border-[#1e2433] py-12 overflow-hidden">
      <FooterBackground />
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
      >
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#1e2433]">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded bg-[#2563eb] text-white flex items-center justify-center font-lovelo text-xs font-bold">
                RI
              </div>
              <span className="font-lovelo text-lg font-bold tracking-wider text-white">
                MD RAIYAN IQBAL
              </span>
            </div>
            <p className="font-body text-xs text-[#94a3b8] mt-1.5 max-w-sm">
              Third-Year B.Tech Computer Science &amp; Engineering Student at Aliah University, Kolkata.
              Specialized in Java, Spring Boot, React.js, and SQL.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 font-body text-xs text-[#cbd5e1]">
            <a href="#about" className="hover:text-[#3b82f6] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#3b82f6] transition-colors">Skills</a>
            <a href="#experience" className="hover:text-[#3b82f6] transition-colors">Experience</a>
            <a href="#education" className="hover:text-[#3b82f6] transition-colors">Education</a>
            <a href="#projects" className="hover:text-[#3b82f6] transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-[#3b82f6] transition-colors">Certifications</a>
            <a href="#resume" className="hover:text-[#3b82f6] transition-colors">Resume</a>
            <a href="#contact" className="hover:text-[#3b82f6] transition-colors">Contact</a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] text-xs font-body font-medium text-[#cbd5e1] hover:text-white transition-colors cursor-pointer"
            aria-label="Back to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#3b82f6]" />
          </button>

        </div>

        {/* Bottom Metadata */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-body text-[#94a3b8] gap-4">
          <div>
            © {new Date().getFullYear()} Md Raiyan Iqbal. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/md-raiyan-iqbal-120546401"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cbd5e1] hover:text-[#3b82f6] transition-colors inline-flex items-center gap-1.5"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a
              href="https://github.com/raiyan07-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cbd5e1] hover:text-[#3b82f6] transition-colors inline-flex items-center gap-1.5"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span>•</span>
            <a
              href="https://x.com/MdRaiyanIqbal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cbd5e1] hover:text-[#3b82f6] transition-colors inline-flex items-center gap-1.5"
              aria-label="Twitter X Profile"
            >
              <TwitterXIcon className="w-3.5 h-3.5" />
              <span>X (Twitter)</span>
            </a>
            <span>•</span>
            <a
              href="mailto:mdraiyaniqbal097@gmail.com"
              className="text-[#cbd5e1] hover:text-[#3b82f6] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

      </motion.div>
    </footer>
  );
}
