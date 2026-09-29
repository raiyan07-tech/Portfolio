import DynamicBackground from './components/DynamicBackground';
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
  return (
    <div className="relative min-h-screen bg-[#090a0f] text-[#f1f5f9] font-body selection:bg-[#2563eb] selection:text-[#ffffff]">
      {/* Restrained Dynamic Constellation Background (NO gradients, solid black & blue) */}
      <DynamicBackground />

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
