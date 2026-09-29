import { FileText, Mail, MapPin, Briefcase, GraduationCap, ArrowRight, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[#1e2433]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Professional Intro */}
          <div className="lg:col-span-8 flex flex-col items-start text-left space-y-6">
            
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
                Full-Stack &amp; Back-End Software Developer
              </p>
            </div>

            {/* Professional Summary Statement */}
            <p className="font-body text-[#cbd5e1] text-base sm:text-lg leading-relaxed max-w-2xl">
              Third-year B.Tech Computer Science &amp; Engineering student at <strong className="text-white font-medium">Aliah University, Kolkata</strong> (2024–2028).
              Focused on constructing robust backend services with <strong className="text-white font-medium">Java &amp; Spring Boot</strong>,
              interactive web applications with <strong className="text-white font-medium">React.js &amp; JavaScript</strong>,
              and structured data layers with <strong className="text-white font-medium">SQL &amp; Oracle DB</strong>.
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
                  <div className="text-xs sm:text-sm font-medium text-white font-body">Java, Spring Boot, React</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded text-sm font-semibold uppercase tracking-wider bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium text-white bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-[#3b82f6]" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium text-[#cbd5e1] hover:text-white bg-[#090a0f] border border-[#1e2433] hover:border-[#3b82f6] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#3b82f6]" />
                <span>Contact Recruiter Line</span>
              </a>
            </div>

          </div>

          {/* Right Column: Profile Photo in Perfect 1:1 Square Frame */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 aspect-square">
              
              {/* Perfect 1:1 Square Frame with clean solid blue border */}
              <div className="w-full h-full rounded-lg bg-[#121520] border-2 border-[#2563eb] p-2 shadow-lg">
                <div className="w-full h-full rounded overflow-hidden bg-[#090a0f] relative">
                  <img
                    src="/assets/raiyan_avatar.jpg"
                    alt="Md Raiyan Iqbal - Profile Photograph"
                    className="w-full h-full object-cover object-top"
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
          </div>

        </div>

      </div>
    </section>
  );
}
