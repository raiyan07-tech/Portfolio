import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import ResumeSummary from './components/ResumeSummary';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#090a0f] text-[#f1f5f9] font-body selection:bg-[#2563eb] selection:text-[#ffffff]">
      {/* Intro animation shown first on load/refresh */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-[100]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Intro />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Content Sections in Exact Required Structure */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero / Professional Introduction */}
        <Hero />

        {/* 2. About Me */}
        <About />

        {/* 3. Technical Skills (Scrollable Flash-Card Interaction) */}
        <Skills />

        {/* 4. Work Experience */}
        <Experience />

        {/* 5. Education */}
        <Education />

        {/* 6. Projects */}
        <Projects />

        {/* 7. Certifications & Credentials (Scrollable Flash-Card Interaction) */}
        <Certifications />

        {/* 8. Achievements / Additional Credentials */}
        <Achievements />

        {/* 9. Resume / Professional Summary */}
        <ResumeSummary />

        {/* 10. Contact */}
        <Contact />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
