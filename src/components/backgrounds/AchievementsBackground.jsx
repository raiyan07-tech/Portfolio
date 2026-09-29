import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function AchievementsBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const driftY = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Subtle orbiting node rings (solid blue, low alpha, NO gradients) */}
      <motion.div style={{ y: driftY }} className="absolute inset-0">
        <div className="absolute top-1/2 left-8 -translate-y-1/2 w-40 h-40 rounded-full border border-dashed border-[#1e2433] opacity-40">
          <motion.div
            style={{ rotate }}
            className="w-full h-full relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#3b82f6] opacity-35" />
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-12 w-32 h-32 rounded-full border border-[#1e2433] opacity-30">
          <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-[#2563eb] opacity-40" />
        </div>

        <div className="absolute top-1/4 right-1/4 w-1.5 h-1.5 rounded-full bg-[#60a5fa] opacity-20" />
      </motion.div>
    </div>
  );
}
