import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Database, 
  Cpu, 
  Layers, 
  Terminal, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  RotateCw, 
  Info 
} from 'lucide-react';
import SkillsBackground from './backgrounds/SkillsBackground';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [flippedCards, setFlippedCards] = useState({});
  const scrollContainerRef = useRef(null);

  const skillsData = [
    // Languages & Frameworks
    {
      id: 'java',
      name: 'Java',
      category: 'Languages & Frameworks',
      categoryKey: 'languages',
      summary: 'Core language for Object-Oriented programming, backend business logic, and multithreaded systems.',
      details: [
        'Object-Oriented Programming (OOP) paradigms and design patterns',
        'Collections Framework, Generics, and Streams API',
        'Multithreading, exception handling, and memory management',
        'Academic and competitive algorithmic problem solving'
      ],
      icon: <Terminal className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'springboot',
      name: 'Spring Boot',
      category: 'Languages & Frameworks',
      categoryKey: 'languages',
      summary: 'Enterprise Java framework for building production-ready RESTful web services and backend APIs.',
      details: [
        'REST Controller, Service, and Repository layered architecture',
        'Dependency Injection and Inversion of Control (IoC)',
        'Spring Data JPA and Hibernate for ORM persistence',
        'Application configuration and secure endpoint management'
      ],
      icon: <Layers className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'react',
      name: 'React.js',
      category: 'Languages & Frameworks',
      categoryKey: 'languages',
      summary: 'Modern component-driven library for building dynamic, responsive single-page user interfaces.',
      details: [
        'Functional components and React Hooks (useState, useEffect, useMemo)',
        'State management, component lifecycle, and props flow',
        'Client-side routing, modular UI architecture, and virtual DOM diffing',
        'Integration with REST APIs and third-party visualization libraries'
      ],
      icon: <Code className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'javascript',
      name: 'JavaScript (ES6+)',
      category: 'Languages & Frameworks',
      categoryKey: 'languages',
      summary: 'Standard scripting language for modern frontend behavior, DOM manipulation, and asynchronous workflows.',
      details: [
        'ES6+ syntax: Arrow functions, destructuring, modules, and template literals',
        'Asynchronous programming: Promises, async/await, and Fetch API',
        'Event-driven architecture and DOM event handling',
        'Data manipulation and JSON payload handling'
      ],
      icon: <Code className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Languages & Frameworks',
      categoryKey: 'languages',
      summary: 'High-level versatile language utilized for backend APIs, data pipelines, and algorithm implementations.',
      details: [
        'FastAPI framework for asynchronous web API development',
        'Data extraction and processing using the FastF1 library',
        'Algorithmic problem solving and data structure scripts',
        'Package and virtual environment management'
      ],
      icon: <Terminal className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'htmlcss',
      name: 'HTML5 & CSS3',
      category: 'Languages & Frameworks',
      categoryKey: 'languages',
      summary: 'Foundational web standards for semantic document structure and responsive, accessible styling.',
      details: [
        'Semantic HTML elements ensuring ATS and SEO accessibility',
        'Modern CSS layouts: Flexbox, CSS Grid, and media queries',
        'Tailwind CSS utility-first framework integration',
        'Cross-browser compatibility and responsive viewport adaptation'
      ],
      icon: <Layers className="w-5 h-5 text-[#3b82f6]" />,
    },

    // Databases
    {
      id: 'sql',
      name: 'SQL',
      category: 'Databases',
      categoryKey: 'databases',
      summary: 'Structured Query Language for relational database querying, schema definition, and manipulation.',
      details: [
        'Relational schema design, primary/foreign key constraints',
        'Complex JOIN queries (INNER, LEFT, RIGHT, FULL)',
        'Subqueries, aggregate functions (GROUP BY, HAVING), and views',
        'ACID transactions and relational data normalization (1NF to 3NF)'
      ],
      icon: <Database className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'oracledb',
      name: 'Oracle DB',
      category: 'Databases',
      categoryKey: 'databases',
      summary: 'Enterprise relational database management system for secure and high-capacity data storage.',
      details: [
        'Enterprise database architecture and relational table management',
        'Data integrity constraints and index creation',
        'SQL query optimization and transaction management',
        'Coursework-grounded academic database administration'
      ],
      icon: <Database className="w-5 h-5 text-[#3b82f6]" />,
    },

    // Concepts & Architecture
    {
      id: 'restapi',
      name: 'REST API Development',
      category: 'Concepts & Architecture',
      categoryKey: 'concepts',
      summary: 'Designing, documenting, and implementing stateless HTTP web services.',
      details: [
        'HTTP verbs (GET, POST, PUT, DELETE, PATCH) and idempotent routes',
        'HTTP status code handling (200, 201, 400, 404, 500)',
        'JSON request/response serialization and schema contracts',
        'Client-server decoupling and API testing using Postman'
      ],
      icon: <Cpu className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'backendarch',
      name: 'Back-End Architecture',
      category: 'Concepts & Architecture',
      categoryKey: 'concepts',
      summary: 'Structural design of server-side applications for reliability, scalability, and clean separation.',
      details: [
        'Model-View-Controller (MVC) and layered service architectures',
        'Separation of business logic from persistence and presentation layers',
        'Error handling middlewares and unified response handlers',
        'RESTful service orchestration and modular codebase design'
      ],
      icon: <Layers className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'blockchain',
      name: 'Blockchain Fundamentals',
      category: 'Concepts & Architecture',
      categoryKey: 'concepts',
      summary: 'Theoretical and practical fundamentals of distributed ledgers and cryptographic mechanisms.',
      details: [
        'Decentralized ledger architecture and peer-to-peer networking',
        'Cryptographic hashing (SHA-256) and public/private key cryptography',
        'Consensus mechanisms (Proof of Work, Proof of Stake)',
        'Smart contract principles and decentralized application basics'
      ],
      icon: <Cpu className="w-5 h-5 text-[#3b82f6]" />,
    },
    {
      id: 'dsa',
      name: 'Data Structures & Algorithms',
      category: 'Concepts & Architecture',
      categoryKey: 'concepts',
      summary: 'Core algorithmic problem solving, computational complexity analysis, and data organization.',
      details: [
        'Linear structures: Arrays, Linked Lists, Stacks, Queues',
        'Trees and Graphs traversal and search algorithms',
        'Sorting & Searching: Binary Search, MergeSort, QuickSort, HeapSort',
        'Time and space complexity evaluation using Asymptotic (Big-O) notation'
      ],
      icon: <Terminal className="w-5 h-5 text-[#3b82f6]" />,
    },
  ];

  const categories = [
    { key: 'all', label: 'All Technical Skills' },
    { key: 'languages', label: 'Languages & Frameworks' },
    { key: 'databases', label: 'Databases' },
    { key: 'concepts', label: 'Concepts & Architecture' },
  ];

  const filteredSkills = activeTab === 'all'
    ? skillsData
    : skillsData.filter((s) => s.categoryKey === activeTab);

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      id="skills"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Skills Animated Technical Background */}
      <SkillsBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
              <Cpu className="w-4 h-4" />
              <span>Competency Matrix</span>
            </div>
            <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
              TECHNICAL SKILLS
            </h2>
            <div className="w-12 h-1 bg-[#2563eb] mt-3" />
          </motion.div>

          {/* Scroll Controls (Desktop & Mobile) */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-xs text-[#94a3b8] font-body hidden sm:inline mr-2">
              Swipe or use arrows to scroll flash cards
            </span>
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded bg-[#121520] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded bg-[#121520] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8 font-body text-xs sm:text-sm">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`px-4 py-2 rounded transition-colors font-medium cursor-pointer ${
                activeTab === cat.key
                  ? 'bg-[#2563eb] text-white border border-[#2563eb]'
                  : 'bg-[#121520] text-[#cbd5e1] border border-[#1e2433] hover:text-white hover:border-[#3b82f6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Scrollable Flash-Card Container */}
        <div
          ref={scrollContainerRef}
          className="flashcard-scroll-container pb-4 focus:outline-none"
          tabIndex={0}
          role="region"
          aria-label="Scrollable technical skills cards"
        >
          {filteredSkills.map((skill, idx) => {
            const isFlipped = !!flippedCards[skill.id];

            return (
              <motion.div
                key={skill.id}
                className="flashcard-scroll-item min-h-[340px]"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className={`w-full h-full rounded-lg bg-[#121520] border border-[#1e2433] p-6 flex flex-col justify-between transition-colors hover:border-[#3b82f6] ${
                    isFlipped ? 'bg-[#161a26] border-[#3b82f6]' : ''
                  }`}
                >
                  {/* Card Front Content */}
                  {!isFlipped ? (
                    <div className="flex flex-col h-full justify-between space-y-4">
                      <div>
                        {/* Header: Icon & Category */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 rounded bg-[#090a0f] border border-[#1e2433] flex items-center justify-center">
                            {skill.icon}
                          </div>
                          <span className="text-[11px] font-body font-medium uppercase tracking-wider text-[#94a3b8] px-2 py-0.5 rounded bg-[#090a0f] border border-[#1e2433]">
                            {skill.category}
                          </span>
                        </div>

                        {/* Title in Lovelo */}
                        <h3 className="font-lovelo text-xl font-bold text-white tracking-wide mb-2">
                          {skill.name}
                        </h3>

                        {/* Summary in Google Sans */}
                        <p className="font-body text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                          {skill.summary}
                        </p>
                      </div>

                      {/* Interactive Flip Trigger */}
                      <div className="pt-4 border-t border-[#1e2433]">
                        <button
                          onClick={() => toggleFlip(skill.id)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-[#090a0f] border border-[#1e2433] hover:border-[#3b82f6] text-xs font-semibold text-[#3b82f6] hover:text-white transition-colors cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>View Technical Breakdown</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Card Back Content (Revealed on flip / interactive toggle) */
                    <div className="flex flex-col h-full justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wider font-body">
                            Key Competencies
                          </span>
                          <span className="text-[11px] font-body text-[#94a3b8]">
                            {skill.name}
                          </span>
                        </div>

                        <ul className="space-y-2 mt-3 font-body text-xs text-[#cbd5e1]">
                          {skill.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#3b82f6] shrink-0 mt-0.5" />
                              <span className="leading-snug">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Return Trigger */}
                      <div className="pt-4 border-t border-[#1e2433]">
                        <button
                          onClick={() => toggleFlip(skill.id)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-[#2563eb] text-white hover:bg-[#1d4ed8] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Return to Summary</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </motion.section>
  );
}
