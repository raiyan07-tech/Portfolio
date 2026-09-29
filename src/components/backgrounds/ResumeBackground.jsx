import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ResumeBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const subtleY = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Minimal technical grid lines */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Floating subtle dust nodes */}
      <motion.div style={{ y: subtleY }} className="absolute inset-0">
        <div className="absolute top-1/4 right-20 w-1.5 h-1.5 rounded-full bg-[#3b82f6] opacity-30" />
        <div className="absolute bottom-1/3 left-16 w-2 h-2 rounded-full bg-[#2563eb] opacity-25" />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 rounded-full bg-[#60a5fa] opacity-35" />
      </motion.div>
    </div>
  );
}
