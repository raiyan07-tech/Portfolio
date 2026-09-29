import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialLinks from './components/SocialLinks';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050508] text-slate-100 bg-dragon-scales selection:bg-[#d4af37]/30 selection:text-[#ffd700]">
      {/* Draconic Cursor Glowing Orb (Desktop only) */}
      <div
        className="fixed w-80 h-80 rounded-full pointer-events-none z-30 transition-transform duration-75 ease-out opacity-25 blur-3xl hidden md:block"
        style={{
          left: `${cursorPos.x - 160}px`,
          top: `${cursorPos.y - 160}px`,
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.4) 0%, rgba(212, 175, 55, 0.3) 50%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Rising Golden Embers & Azure Dragon Flame Particles */}
      <ParticleBackground />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <SocialLinks />
        <About />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
