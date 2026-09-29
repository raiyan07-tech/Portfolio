import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function EducationBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Structured subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Floating geometric academy blocks with gentle parallax */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        <div className="absolute top-16 right-20 w-4 h-4 border border-[#3b82f6] opacity-15" />
        <div className="absolute bottom-24 left-16 w-3 h-3 border border-[#2563eb] opacity-20 rotate-12" />
        <div className="absolute top-1/2 left-10 w-1.5 h-1.5 rounded-full bg-[#3b82f6] opacity-30" />
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-sm bg-[#2563eb] opacity-20" />
      </motion.div>
    </div>
  );
}
