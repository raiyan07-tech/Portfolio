import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function SkillsBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Animated Technical Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Floating technical nodes & coordinate crosses with subtle parallax */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        {/* Subtle coordinate ticks (solid blue, low opacity) */}
        <span className="absolute top-12 left-16 font-mono text-[9px] text-[#3b82f6] opacity-20 select-none">
          + [NODE.01]
        </span>
        <span className="absolute bottom-20 left-24 font-mono text-[9px] text-[#3b82f6] opacity-15 select-none">
          SYS.RUN // 0x4B
        </span>
        <span className="absolute top-28 right-20 font-mono text-[9px] text-[#3b82f6] opacity-20 select-none">
          + [API.IO]
        </span>
        <span className="absolute bottom-32 right-32 font-mono text-[9px] text-[#3b82f6] opacity-15 select-none">
          DATA.SET // SQL
        </span>

        {/* Small geometric technical diamonds */}
        <div className="absolute top-1/4 right-1/4 w-2 h-2 border border-[#3b82f6] opacity-25 rotate-45" />
        <div className="absolute bottom-1/3 left-1/5 w-1.5 h-1.5 bg-[#2563eb] opacity-30 rounded-full" />
        <div className="absolute top-1/2 right-12 w-2 h-2 border border-[#3b82f6] opacity-20" />
      </motion.div>
    </div>
  );
}
