import { motion } from 'motion/react';

export default function FooterBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Minimalist animated accent line on top border */}
      <motion.div
        className="absolute top-0 h-[1.5px] bg-[#3b82f6] opacity-60 w-32"
        initial={{ left: '-10%' }}
        animate={{ left: ['0%', '80%', '0%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-[#1e2433]" />

      {/* Small subtle moving element / micro nodes */}
      <motion.div
        className="absolute bottom-4 left-1/4 w-1.5 h-1.5 rounded-full bg-[#3b82f6] opacity-30"
        animate={{ y: [-3, 3, -3], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-6 right-1/4 w-1 h-1 rounded-full bg-[#60a5fa] opacity-25"
        animate={{ y: [3, -3, 3], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </div>
  );
}
