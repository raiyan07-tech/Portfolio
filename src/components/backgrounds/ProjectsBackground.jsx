import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ProjectsBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const circuitOffset = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Dynamic technical circuit grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Subtle circuit-inspired vectors & technical nodes */}
      <motion.div style={{ y: circuitOffset }} className="absolute inset-0">
        {/* Subtle horizontal circuit connector */}
        <div className="absolute top-1/4 right-0 w-64 h-[1px] bg-[#1e2433] opacity-60">
          <div className="absolute right-12 -top-1 w-2 h-2 rounded-full bg-[#3b82f6] opacity-30" />
        </div>
        <div className="absolute bottom-1/3 left-0 w-80 h-[1px] bg-[#1e2433] opacity-60">
          <div className="absolute left-20 -top-1 w-2 h-2 rounded-full bg-[#2563eb] opacity-35" />
        </div>
        <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-[#60a5fa] opacity-20" />
      </motion.div>
    </div>
  );
}
