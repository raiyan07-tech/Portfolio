import { motion } from 'motion/react';
import { FileText, Download, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';
import ResumeBackground from './backgrounds/ResumeBackground';

export default function ResumeSummary() {
  return (
    <motion.section
      id="resume"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Resume Background */}
      <ResumeBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
              <FileText className="w-4 h-4" />
              <span>Curriculum Vitae</span>
            </div>
            <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
              RESUME &amp; SUMMARY
            </h2>
            <div className="w-12 h-1 bg-[#2563eb] mt-3" />
          </motion.div>

          {/* Action Buttons with Motion */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
              download="Md_Raiyan_Iqbal_Resume.pdf"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </motion.a>

            <motion.a
              href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#121520] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Fullscreen</span>
            </motion.a>
          </div>
        </div>

        {/* ATS-Structured Resume Card */}
        <motion.div
          className="max-w-4xl mx-auto p-6 sm:p-10 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors space-y-8 font-body"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          
          {/* Header Contact Block */}
          <div className="border-b border-[#1e2433] pb-6">
            <h3 className="font-lovelo text-3xl sm:text-4xl font-bold text-white tracking-wider mb-2">
              MD RAIYAN IQBAL
            </h3>
            <p className="text-sm font-medium text-[#3b82f6] mb-3">
              Computer Science &amp; Engineering Undergraduate • Full-Stack &amp; Backend Developer
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#cbd5e1]">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#3b82f6]" />
                Kolkata, West Bengal, India
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#3b82f6]" />
                +91 6291023900
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#3b82f6]" />
                mdraiyaniqbal097@gmail.com
              </span>
              <a
                href="https://linkedin.com/in/md-raiyan-iqbal-120546401"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#3b82f6] hover:underline"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                LinkedIn Profile
              </a>
              <a
                href="https://github.com/raiyan07-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#3b82f6] hover:underline"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Section: Profile Summary */}
          <div>
            <h4 className="font-lovelo text-base font-bold text-white tracking-wider uppercase mb-2 border-b border-[#1e2433] pb-1">
              Profile Summary
            </h4>
            <p className="text-sm text-[#cbd5e1] leading-relaxed">
              Third-year B.Tech Computer Science &amp; Engineering student and aspiring MERN Stack Developer
              with a foundation in web development using Java, JavaScript (ES6+), React.js, Express.js, HTML5,
              and CSS3. Familiar with REST API development, back-end architecture, and data structures &amp;
              algorithms, with projects spanning real-time collaborative editing, data visualization, and
              offline-first safety applications. Eager to apply and further develop practical software
              development skills through an internship or entry-level opportunity.
            </p>
          </div>

          {/* Section: Education */}
          <div>
            <h4 className="font-lovelo text-base font-bold text-white tracking-wider uppercase mb-3 border-b border-[#1e2433] pb-1">
              Education
            </h4>
            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <div className="flex justify-between font-semibold text-white">
                  <span>Aliah University, Kolkata</span>
                  <span className="text-[#94a3b8]">2024 – 2028 | Pursuing 3rd Year</span>
                </div>
                <div className="text-[#3b82f6] text-xs">
                  Bachelor of Technology (B.Tech) in Computer Science and Engineering
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-white">
                  <span>Albany Hall Public School, Kolkata</span>
                  <span className="text-[#94a3b8]">2023 – 2024</span>
                </div>
                <div className="text-[#cbd5e1] text-xs">
                  12th Standard, ISC (Science Stream)
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-white">
                  <span>Albany Hall Public School, Kolkata</span>
                  <span className="text-[#94a3b8]">2021 – 2022</span>
                </div>
                <div className="text-[#cbd5e1] text-xs">
                  10th Standard, ICSE (Science Stream)
                </div>
              </div>
            </div>
          </div>

          {/* Section: Technical Skills */}
          <div>
            <h4 className="font-lovelo text-base font-bold text-white tracking-wider uppercase mb-3 border-b border-[#1e2433] pb-1">
              Technical Skills
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-[#cbd5e1]">
              <div>
                <strong className="text-white">Languages &amp; Frameworks:</strong> JavaScript, React.js, Java, Spring Boot, Python, HTML5, CSS3.
              </div>
              <div>
                <strong className="text-white">Databases:</strong> SQL, Oracle DB.
              </div>
              <div>
                <strong className="text-white">Concepts:</strong> REST API Development, Back-End Architecture, Blockchain Fundamentals, Data Structures &amp; Algorithms, Object-Oriented Programming (OOP).
              </div>
            </div>
          </div>

          {/* Section: Projects */}
          <div>
            <h4 className="font-lovelo text-base font-bold text-white tracking-wider uppercase mb-3 border-b border-[#1e2433] pb-1">
              Projects
            </h4>
            <div>
              <div className="flex justify-between font-semibold text-white text-xs sm:text-sm">
                <span>F1 Telemetry Dashboard – Formula 1 Data Visualisation Website</span>
                <span className="text-[#94a3b8]">Personal Project (Early College)</span>
              </div>
              <ul className="list-disc list-inside mt-2 space-y-1 text-xs sm:text-sm text-[#cbd5e1]">
                <li>Handled back-end development for an interactive F1 data-visualisation dashboard covering driver profiles, circuit maps, lap-time analysis, telemetry, pit stops, and performance comparisons.</li>
                <li>Built the data layer using Python, FastAPI, and the FastF1 library to fetch and serve real Formula 1 session data to a JavaScript/Chart.js front end.</li>
                <li>Tech stack: HTML5, CSS3, JavaScript, Node.js, Chart.js (frontend); Python, FastAPI, FastF1 (backend); deployed via GitHub Pages and Render.</li>
              </ul>
              <div className="mt-2 text-xs">
                <span className="text-[#94a3b8]">Live Site: </span>
                <a
                  href="https://tabrezleo77.github.io/f1--website"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3b82f6] hover:underline"
                >
                  tabrezleo77.github.io/f1--website
                </a>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between font-semibold text-white text-xs sm:text-sm">
                <span>CollabDocs – Real-Time Collaborative Document Editor</span>
                <span className="text-[#94a3b8]">Personal Project</span>
              </div>
              <ul className="list-disc list-inside mt-2 space-y-1 text-xs sm:text-sm text-[#cbd5e1]">
                <li>Built a real-time collaborative document editor with React, TypeScript, Vite, Tailwind CSS, and a Tiptap/ProseMirror editor synced through Yjs CRDTs over WebSockets.</li>
                <li>Implemented JWT authentication with refresh-token rotation, role-based access control (Owner, Editor, Viewer), version-history snapshots with rollback, and autosave persistence via Express, Prisma, and PostgreSQL (Supabase).</li>
                <li>Secured the API with Zod validation, bcrypt, Helmet, rate limiting, and CORS allowlists; added unit tests and OpenAPI/Swagger docs, and deployed on Vercel and Render.</li>
              </ul>
              <div className="mt-2 text-xs flex flex-wrap gap-x-4 gap-y-1">
                <a
                  href="https://github.com/raiyan07-tech/CollabDocs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3b82f6] hover:underline"
                >
                  GitHub: github.com/raiyan07-tech/CollabDocs
                </a>
                <a
                  href="https://client-omega-woad-15.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3b82f6] hover:underline"
                >
                  Live: client-omega-woad-15.vercel.app
                </a>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between font-semibold text-white text-xs sm:text-sm">
                <span>Women Safety SOS (Nari-Suraksha) – Offline-First BLE Mesh Distress App</span>
                <span className="text-[#94a3b8]">Hackinverse 1.0 | Team Broken Coders</span>
              </div>
              <ul className="list-disc list-inside mt-2 space-y-1 text-xs sm:text-sm text-[#cbd5e1]">
                <li>Built an offline-first Android app in Kotlin and Jetpack Compose with a multi-hop Bluetooth Low Energy mesh, Wi-Fi UDP fallback, and no internet or cellular data required.</li>
                <li>Implemented multi-trigger SOS with a 3-second cancel window, shake detection, a decoy calculator with a secret PIN, two-way responder acknowledgements, and live GPS location sharing via SMS.</li>
                <li>Added Room and DataStore persistence, an always-on background service, local audio evidence capture, pre-cached safe zones, and a BLE diagnostics screen; built a React and Tailwind CSS web simulator with unit tests for the mesh and detection engines.</li>
              </ul>
              <div className="mt-2 text-xs flex flex-wrap gap-x-4 gap-y-1">
                <a
                  href="https://github.com/raiyan07-tech/hackinverse-women-safety-sos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3b82f6] hover:underline"
                >
                  GitHub: github.com/raiyan07-tech/hackinverse-women-safety-sos
                </a>
                <a
                  href="https://hackinverse-women-safety-sos-fronte.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3b82f6] hover:underline"
                >
                  Live: hackinverse-women-safety-sos-fronte.vercel.app
                </a>
              </div>
            </div>
          </div>

          {/* Section: Certifications */}
          <div>
            <h4 className="font-lovelo text-base font-bold text-white tracking-wider uppercase mb-3 border-b border-[#1e2433] pb-1">
              Certifications
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-[#cbd5e1]">
              <div className="flex justify-between">
                <span>• Introduction to Generative AI</span>
                <span className="text-[#94a3b8]">Issued: 4th Aug 2026 (Code: 10557708)</span>
              </div>
              <div className="flex justify-between">
                <span>• Introduction to Prompt Engineering with GitHub Copilot</span>
                <span className="text-[#94a3b8]">Issued: 11th Aug 2026 (Code: 10589109)</span>
              </div>
              <div className="flex justify-between">
                <span>• Fundamentals of DevOps on AWS</span>
                <span className="text-[#94a3b8]">Issued: 17th Aug 2026 (Code: 10612202)</span>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </motion.section>
  );
}
