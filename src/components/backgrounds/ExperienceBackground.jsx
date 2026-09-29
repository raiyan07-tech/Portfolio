import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ExperienceBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const timelineHeight = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%']);
  const particleY = useTransform(scrollYProgress, [0, 1], [-20, 40]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Background vertical connecting guide line (subtle solid blue) */}
      <div className="hidden sm:block absolute left-8 lg:left-12 top-0 bottom-0 w-[1px] bg-[#1e2433] opacity-60">
        <motion.div
          style={{ height: timelineHeight }}
          className="w-full bg-[#2563eb] opacity-80"
        />
      </div>

      {/* Subtle floating accent dots */}
      <motion.div style={{ y: particleY }} className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 rounded-full bg-[#3b82f6] opacity-25" />
        <div className="absolute top-1/2 right-1/4 w-2 h-2 rounded-full bg-[#2563eb] opacity-20" />
        <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 rounded-full bg-[#60a5fa] opacity-25" />
      </motion.div>
    </div>
  );
}
