import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function CertificationsBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const floatY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Subtle background badge shapes & geometric rings */}
      <motion.div style={{ y: floatY }} className="absolute inset-0">
        {/* Subtle geometric polygon / hex seal outlines */}
        <div className="absolute top-10 left-12 w-16 h-16 border border-[#3b82f6] opacity-10 rounded-lg rotate-12" />
        <div className="absolute bottom-16 right-16 w-20 h-20 border border-[#2563eb] opacity-10 rounded-lg -rotate-6" />
        <div className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-[#3b82f6] opacity-25" />
        <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-[#60a5fa] opacity-25" />
      </motion.div>
    </div>
  );
}
