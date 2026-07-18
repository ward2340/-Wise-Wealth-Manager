import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene8() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center" 
      dir="rtl"
      initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
    >
      
      {/* Background - Aurora Explosion */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center opacity-80 mix-blend-screen"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: phase >= 1 ? 2 : 0, opacity: phase >= 1 ? 0.6 : 0 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <div className="w-[80vw] h-[80vw] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.8)_0%,rgba(16,185,129,0.4)_50%,transparent_100%)] blur-[50px]" />
      </motion.div>
      
      <div className="absolute inset-0 dot-grid opacity-30" />

      {/* Foreground Final Lockup */}
      <div className="z-10 flex flex-col items-center">
        
        {/* Converging features (particles) */}
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const distance = 500;
          return (
            <motion.div
              key={i}
              className={`absolute w-3 h-3 rounded-full ${i % 2 === 0 ? 'bg-[#8B5CF6]' : 'bg-[#10B981]'}`}
              initial={{ 
                x: Math.cos(angle) * distance, 
                y: Math.sin(angle) * distance,
                opacity: 0,
                scale: 0
              }}
              animate={{ 
                x: phase >= 1 ? 0 : Math.cos(angle) * distance, 
                y: phase >= 1 ? 0 : Math.sin(angle) * distance,
                opacity: phase >= 1 && phase < 2 ? [0, 1, 0] : 0,
                scale: phase >= 1 && phase < 2 ? [0, 2, 0] : 0
              }}
              transition={{ duration: 1.5, delay: 0.2 + (i * 0.05), ease: "easeIn" }}
            />
          );
        })}

        {/* Logo Reveal */}
        <motion.div
          className="relative w-40 h-40 mb-8 flex items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-[#8B5CF6] to-[#10B981] shadow-[0_0_100px_rgba(139,92,246,0.8)]"
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: phase >= 2 ? 1 : 0, rotate: phase >= 2 ? 0 : 180 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 1 }}
        >
          <span className="text-8xl font-black text-white" style={{ fontFamily: 'var(--font-arabic)' }}>و</span>
        </motion.div>

        {/* Text Reveal */}
        <div className="overflow-hidden">
          <motion.h1 
            className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80 tracking-tight"
            initial={{ y: '100%' }}
            animate={{ y: phase >= 2 ? '0%' : '100%' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
            style={{ fontFamily: 'var(--font-arabic)' }}
          >
            وعي
          </motion.h1>
        </div>
        
        <div className="overflow-hidden mt-6">
           <motion.p
            className="text-3xl text-white/80 font-bold"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: phase >= 3 ? 0 : 50, opacity: phase >= 3 ? 1 : 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ fontFamily: 'var(--font-arabic)' }}
           >
            ابدأ رحلتك المالية اليوم
           </motion.p>
        </div>

      </div>

    </motion.div>
  );
}