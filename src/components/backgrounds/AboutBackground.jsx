import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function AboutBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const gridOffset = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Slow moving geometric grid lines */}
      <motion.div
        style={{ y: gridOffset }}
        className="absolute -inset-10 opacity-[0.035]"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </motion.div>

      {/* Floating subtle geometric squares & dots */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-2 h-2 rounded-sm bg-[#3b82f6] opacity-20 animate-pulse" />
        <div className="absolute top-2/3 left-1/3 w-1.5 h-1.5 rounded-full bg-[#2563eb] opacity-30" />
        <div className="absolute top-1/3 right-16 w-3 h-3 border border-[#3b82f6] opacity-15 rotate-45" />
        <div className="absolute bottom-1/4 right-1/4 w-2 h-2 rounded-sm bg-[#3b82f6] opacity-20" />
        <div className="absolute top-3/4 left-20 w-1.5 h-1.5 rounded-full bg-[#60a5fa] opacity-25" />
      </div>
    </div>
  );
}
