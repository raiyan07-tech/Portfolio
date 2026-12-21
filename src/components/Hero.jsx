import { motion } from 'motion/react';
import { Download, Mail, MapPin, Briefcase, GraduationCap, ArrowUpRight, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import HeroBackground from './backgrounds/HeroBackground';

export default function Hero() {
  const actionTabs = [
    {
      id: 'github',
      label: 'Explore My GitHub',
      href: 'https://github.com/raiyan07-tech',
      isExternal: true,
      icon: <GithubIcon className="w-4 h-4 text-[#3b82f6] shrink-0" />,
      endIcon: <ArrowUpRight className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#3b82f6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />,
    },
    {
      id: 'linkedin',
      label: 'Explore My LinkedIn',
      href: 'https://linkedin.com/in/md-raiyan-iqbal-120546401',
      isExternal: true,
      icon: <LinkedinIcon className="w-4 h-4 text-[#3b82f6] shrink-0" />,
      endIcon: <ArrowUpRight className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#3b82f6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />,
    },
    {
      id: 'resume',
      label: 'Download Resume',
      href: '/assets/Md_Raiyan_Iqbal_Resume.pdf',
      download: 'Md_Raiyan_Iqbal_Resume.pdf',
      isExternal: false,
      icon: <Download className="w-4 h-4 text-[#3b82f6] shrink-0" />,
      endIcon: <span className="text-[10px] text-[#94a3b8] font-body uppercase tracking-wider">PDF</span>,
    },
    {
      id: 'contact',
      label: 'Contact Me',
      href: '#contact',
      isExternal: false,
      icon: <Mail className="w-4 h-4 text-[#3b82f6] shrink-0" />,
      endIcon: <ArrowDown className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#3b82f6] group-hover:translate-y-0.5 transition-transform" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[#1e2433] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Hero Animated Background */}
      <HeroBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Professional Intro */}
          <motion.div
            className="lg:col-span-8 flex flex-col items-start text-left space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#121520] border border-[#1e2433]">
              <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
              <span className="text-xs font-body font-medium text-[#cbd5e1] tracking-wide">
                Available for Software Engineering Internships &amp; Entry-Level Roles
              </span>
            </div>

            {/* Main Heading in Lovelo */}
            <div className="space-y-3">
              <h1 className="font-lovelo text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-none">
                MD RAIYAN IQBAL
              </h1>
              <p className="font-body text-xl sm:text-2xl text-[#3b82f6] font-medium tracking-normal">
                MERN STACK DEVELOPER
              </p>
            </div>

            {/* Professional Summary Statement */}
            <p className="font-body text-[#cbd5e1] text-base sm:text-lg leading-relaxed max-w-2xl">
              Third-year B.Tech Computer Science &amp; Engineering student at <strong className="text-white font-medium">Aliah University, Kolkata</strong> (2024–2028).
              Focused on building modern full-stack web applications using the <strong className="text-white font-medium">MERN stack</strong>,
              developing interactive user interfaces with <strong className="text-white font-medium">React.js &amp; JavaScript</strong>,
              creating backend functionality with <strong className="text-white font-medium">Express.js</strong>,
              and managing structured application data using <strong className="text-white font-medium">MongoDB</strong>.
            </p>

            {/* Quick Professional Fact Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl pt-1">
              <div className="p-3.5 rounded bg-[#121520] border border-[#1e2433] flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase font-semibold text-[#94a3b8] font-body">Location</div>
                  <div className="text-xs sm:text-sm font-medium text-white font-body">Kolkata, WB, India</div>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#121520] border border-[#1e2433] flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase font-semibold text-[#94a3b8] font-body">Education</div>
                  <div className="text-xs sm:text-sm font-medium text-white font-body">B.Tech CSE (3rd Year)</div>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#121520] border border-[#1e2433] flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <div>
                  <div className="text-[11px] uppercase font-semibold text-[#94a3b8] font-body">Core Stack</div>
                  <div className="text-xs sm:text-sm font-medium text-white font-body">MERN Stack (MongoDB, Express.js, React.js)</div>
                </div>
              </div>
            </div>

            {/* Small Professional Action Tabs (Motion for React) */}
            <motion.div
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 w-full max-w-2xl"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              role="navigation"
              aria-label="Quick Actions"
            >
              {actionTabs.map((tab) => (
                <motion.a
                  key={tab.id}
                  href={tab.href}
                  target={tab.isExternal ? '_blank' : undefined}
                  rel={tab.isExternal ? 'noopener noreferrer' : undefined}
                  download={tab.download}
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] hover:bg-[#151928] text-xs sm:text-sm font-body font-medium text-[#f1f5f9] transition-colors focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:outline-none cursor-pointer shadow-sm"
                  aria-label={tab.label}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {tab.endIcon}
                </motion.a>
              ))}
            </motion.div>

          </motion.div>

          {/* Right Column: Profile Photo in Perfect 1:1 Square Frame with Motion */}
          <motion.div
            className="lg:col-span-4 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 aspect-square">
              {/* Perfect 1:1 Square Frame with clean solid blue border */}
              <div className="w-full h-full rounded-lg bg-[#121520] border-2 border-[#2563eb] p-2 shadow-lg">
                <div className="w-full h-full rounded overflow-hidden bg-[#090a0f] relative">
                  <img
                    src="/assets/raiyan_avatar.jpg"
                    alt="Md Raiyan Iqbal - Profile Photograph"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Sub-label under photo */}
              <div className="mt-3 text-center">
                <span className="text-xs font-body text-[#94a3b8]">
                  Md Raiyan Iqbal • Software Developer
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
