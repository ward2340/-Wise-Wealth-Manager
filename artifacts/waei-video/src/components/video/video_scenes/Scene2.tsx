import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 3000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center" 
      dir="rtl"
      initial={{ x: '100vw' }}
      animate={{ x: 0 }}
      exit={{ scale: 2, opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      {/* Background - Purple Aurora sweeps in to clear the red */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/20 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: phase >= 1 ? '0%' : '-100%' }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      <motion.div 
        className="aurora-orb bg-[#8B5CF6] w-[80vw] h-[80vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: phase >= 1 ? 0.5 : 0, scale: phase >= 1 ? 1 : 0.5 }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
      
      <div className="absolute inset-0 dot-grid opacity-30" />

      {/* Foreground Solution Intro */}
      <div className="z-10 flex flex-col items-center">
        
        {/* Logo Mark morphs into text */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ y: 50 }}
          animate={{ y: phase >= 2 ? -20 : 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="w-24 h-24 mb-6 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#10B981] flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.6)]"
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: phase >= 1 ? 1 : 0, rotate: phase >= 1 ? 0 : 90 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
             <span className="text-4xl font-black text-white">و</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              className="text-6xl md:text-8xl font-black text-white tracking-tight"
              initial={{ y: '100%' }}
              animate={{ y: phase >= 2 ? '0%' : '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              وعي
            </motion.h2>
          </div>
        </motion.div>

        {/* Tagline */}
        <div className="overflow-hidden mt-4">
          <motion.p
            className="text-2xl md:text-4xl text-[#8B5CF6] font-bold"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: phase >= 3 ? '0%' : '100%', opacity: phase >= 3 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            ذكاء مالي في خدمتك
          </motion.p>
        </div>

      </div>

    </motion.div>
  );
}