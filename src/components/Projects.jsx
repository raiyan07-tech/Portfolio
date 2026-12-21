import { motion } from 'motion/react';
import { ExternalLink, FolderGit2, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import ProjectsBackground from './backgrounds/ProjectsBackground';

export default function Projects() {
  const projects = [
    {
      title: 'F1 Telemetry Dashboard',
      subtitle: 'Formula 1 Data Visualisation & Telemetry Website',
      timeline: 'Personal Project (Early College)',
      role: 'Back-End Developer & Data Pipeline Engineer',
      liveUrl: 'https://tabrezleo77.github.io/f1--website',
      githubUrl: 'https://github.com/raiyan07-tech',
      featured: true,
      description:
        'Interactive Formula 1 data-visualization dashboard covering driver profiles, circuit telemetry maps, lap-time analysis, pit stops, and comparative performance analytics.',
      highlights: [
        'Built the server data layer utilizing Python, FastAPI, and the FastF1 library to fetch and process authentic Formula 1 session telemetry.',
        'Structured REST endpoints serving high-frequency sensor readings, telemetry metrics, and sector timings to the front-end.',
        'Engineered an interactive front-end visualizer leveraging JavaScript and Chart.js for real-time comparative lap graphs.',
        'Deployed with decoupled production infrastructure via GitHub Pages (front-end) and Render (backend service).'
      ],
      techStack: ['Python', 'FastAPI', 'FastF1', 'JavaScript', 'Node.js', 'Chart.js', 'HTML5', 'CSS3', 'Render', 'GitHub Pages'],
    },
    {
      title: 'Algorithmic Search & Data Structures Suite',
      subtitle: 'Core Computational Logic & Performance Benchmarking',
      timeline: 'Academic Engineering Assignment',
      role: 'Systems Developer',
      liveUrl: null,
      githubUrl: 'https://github.com/raiyan07-tech',
      featured: false,
      description:
        'Comprehensive multi-language algorithmic repository benchmarking searching and sorting algorithms with interactive computational visualizers.',
      highlights: [
        'Implemented iterative and recursive Binary Search, Linear Search, MergeSort, QuickSort, and HeapSort.',
        'Implemented in Java, Python, C++, and C with comparative runtime complexity analysis.',
        'Constructed interactive browser-based algorithmic visualizers utilizing vanilla JavaScript and semantic HTML5.'
      ],
      techStack: ['Java', 'C++', 'Python', 'C', 'Algorithms', 'Data Structures', 'Big-O Analysis', 'HTML5'],
    },
    {
      title: 'Relational Database Schema & Query Engine',
      subtitle: 'Structured Academic & College Management Database',
      timeline: 'Database Systems Coursework',
      role: 'Database Engineer',
      liveUrl: null,
      githubUrl: 'https://github.com/raiyan07-tech',
      featured: false,
      description:
        'Normalized relational database management schema engineered for college administration, course scheduling, and student tracking.',
      highlights: [
        'Designed normalized relational entity schemas conforming to 3rd Normal Form (3NF) to eliminate data redundancy.',
        'Authored optimized SQL queries featuring multi-table INNER/LEFT JOINs, subqueries, and aggregate grouping.',
        'Enforced referential integrity, primary/foreign key constraints, and performance indexes in SQL and Oracle DB.'
      ],
      techStack: ['SQL', 'Oracle DB', 'Database Design', 'Schema Normalization', 'Relational Integrity'],
    },
    {
      title: 'CollabDocs',
      subtitle: 'Real-Time Collaborative Document Editor',
      timeline: 'Personal Project',
      role: 'Full-Stack Developer',
      liveUrl: 'https://client-omega-woad-15.vercel.app',
      githubUrl: 'https://github.com/raiyan07-tech/CollabDocs',
      featured: false,
      description:
        'Production-grade collaborative document editor with real-time multi-user editing, live remote cursors, role-based sharing, version history, and autosave persistence.',
      highlights: [
        'Built real-time collaboration using Yjs CRDTs over WebSockets (y-websocket) with live remote cursors, presence tracking, and a Tiptap/ProseMirror rich-text editor.',
        'Implemented JWT authentication with refresh-token rotation, role-based access control (Owner, Editor, Viewer), named version snapshots, and one-click rollback.',
        'Persisted CRDT state and plain-text snapshots to PostgreSQL (Supabase) through Prisma with debounced autosave, and secured the Express API with Zod validation, bcrypt, Helmet, and rate limiting.',
        'Documented REST and WebSocket services with OpenAPI/Swagger, and deployed the React client on Vercel with the Express/WebSocket server on Render.'
      ],
      techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Tiptap', 'Yjs', 'Express', 'WebSocket', 'PostgreSQL', 'Prisma', 'Supabase', 'Vercel', 'Render'],
    },
    {
      title: 'Women Safety SOS',
      subtitle: 'Nari-Suraksha — Offline-First BLE Mesh Distress App for Android & Web',
      timeline: 'Hackinverse 1.0 | Team Broken Coders',
      role: 'Android & Web Developer',
      liveUrl: 'https://hackinverse-women-safety-sos-fronte.vercel.app/',
      githubUrl: 'https://github.com/raiyan07-tech/hackinverse-women-safety-sos',
      featured: false,
      description:
        'Offline-first safety app and web portal that sends SOS distress alerts through a multi-hop Bluetooth Low Energy mesh and Wi-Fi fallback, with no cellular data or internet required.',
      highlights: [
        'Built a Kotlin and Jetpack Compose Android app with a multi-hop BLE mesh relay (TTL-bounded hops, deduplication, battery-safe rate limits) and a Wi-Fi UDP fallback for internet-free SOS broadcasting.',
        'Implemented multi-trigger SOS with a 3-second cancel window, shake detection, a decoy calculator with a secret PIN, two-way responder acknowledgements, and live GPS location sharing via SMS.',
        'Added Room and DataStore persistence, an always-on background guardian service, local audio evidence capture, pre-cached safe zones, and a BLE diagnostics screen.',
        'Created a responsive React and Tailwind CSS web portal with an interactive multi-phone mesh simulator, and added unit tests for the mesh, packet codec, and shake-detection engines.'
      ],
      techStack: ['Kotlin', 'Jetpack Compose', 'Android BLE', 'Wi-Fi UDP Mesh', 'Room', 'DataStore', 'Coroutines', 'Material 3', 'React', 'Tailwind CSS', 'Vite'],
    },
  ];

  return (
    <motion.section
      id="projects"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Projects Circuit-Inspired Background */}
      <ProjectsBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
            <FolderGit2 className="w-4 h-4" />
            <span>Technical Portfolio</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            FEATURED PROJECTS
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.article
              key={idx}
              className={`p-6 sm:p-8 rounded-lg bg-[#121520] border transition-colors ${
                project.featured ? 'border-[#2563eb]' : 'border-[#1e2433] hover:border-[#3b82f6]'
              }`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                
                {/* Left: Project Details */}
                <div className="space-y-4 max-w-4xl">
                  
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider bg-[#2563eb] text-white font-body">
                        Featured Deployment
                      </span>
                    )}
                    <span className="text-xs font-medium text-[#3b82f6] font-body">
                      {project.role}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-xs text-[#94a3b8] font-body">
                      {project.timeline}
                    </span>
                  </div>

                  {/* Title in Lovelo */}
                  <div>
                    <h3 className="font-lovelo text-2xl sm:text-3xl font-bold text-white tracking-wide">
                      {project.title}
                    </h3>
                    <div className="font-body text-sm sm:text-base text-[#cbd5e1] font-medium mt-1">
                      {project.subtitle}
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="font-body text-sm sm:text-base text-[#f1f5f9] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Implementation Bullet Points */}
                  <div className="space-y-2 pt-2">
                    {project.highlights.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm font-body text-[#cbd5e1]">
                        <CheckCircle2 className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-[#090a0f] border border-[#1e2433] text-xs font-body text-[#cbd5e1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Right: Actions */}
                <div className="flex lg:flex-col items-center gap-3 shrink-0 pt-4 lg:pt-0">
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors shadow-sm w-full sm:w-auto"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Site</span>
                    </motion.a>
                  )}

                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#090a0f] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors w-full sm:w-auto"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source Code</span>
                  </motion.a>
                </div>

              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
