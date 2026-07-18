import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

export default function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 4000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  // Floating numbers generator
  const floatingNumbers = Array.from({ length: 15 }).map((_, i) => {
    const isNegative = i % 2 === 0;
    const value = Math.floor(Math.random() * 5000);
    return {
      id: i,
      value: isNegative ? `-${value}` : `+${value}`,
      color: isNegative ? 'text-[#EF4444]' : 'text-[#10B981]',
      x: `${Math.random() * 80 + 10}vw`,
      y: `${Math.random() * 80 + 10}vh`,
      delay: Math.random() * 2,
    };
  });

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center" 
      dir="rtl"
      exit={{ opacity: 0, x: '-100vw' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      {/* Background Chaos */}
      <div className="absolute inset-0 opacity-40">
        {floatingNumbers.map((num) => (
          <motion.div
            key={num.id}
            className={`absolute text-2xl font-bold ${num.color}`}
            style={{ left: num.x, top: num.y, fontFamily: 'var(--font-data)' }}
            initial={{ opacity: 0, scale: 0, filter: 'blur(10px)' }}
            animate={{ 
              opacity: phase > 0 ? [0, 0.8, 0] : 0,
              scale: phase > 0 ? [0, 1.5, 0.5] : 0,
              filter: phase > 0 ? ['blur(10px)', 'blur(0px)', 'blur(5px)'] : 'blur(10px)',
              y: phase > 0 ? [0, -100] : 0
            }}
            transition={{ 
              duration: 3, 
              delay: num.delay,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {num.value}
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="aurora-orb bg-[#EF4444] w-[70vw] h-[70vw] top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase > 0 ? 0.3 : 0 }}
        transition={{ duration: 2 }}
      />

      {/* Foreground Problem Statement */}
      <div className="z-10 text-center flex flex-col items-center">
        
        <motion.div
          className="relative w-48 h-48 mb-8 border-4 border-[#EF4444]/30 rounded-full flex items-center justify-center backdrop-blur-md bg-black/40"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: phase >= 1 ? 1 : 0, opacity: phase >= 1 ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <motion.div 
            className="text-5xl font-bold text-[#EF4444]"
            style={{ fontFamily: 'var(--font-data)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            - SAR 12,450
          </motion.div>
          <div className="absolute -bottom-4 bg-[#EF4444] text-white px-4 py-1 rounded-full text-sm font-bold shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            ديون متراكمة
          </div>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-white leading-tight"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: phase >= 1 ? 0 : 50, opacity: phase >= 1 ? 1 : 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            معظمنا لا يعرف أين تذهب أمواله
          </motion.h2>
        </div>
        
        <div className="overflow-hidden mt-4">
           <motion.p
             className="text-xl md:text-2xl text-white/60 max-w-2xl text-center"
             initial={{ y: 30, opacity: 0 }}
             animate={{ y: phase >= 2 ? 0 : 30, opacity: phase >= 2 ? 1 : 0 }}
             transition={{ duration: 1, ease: "easeOut" }}
           >
             تتسرب الأموال في مصاريف خفية واشتراكات منسية...
           </motion.p>
        </div>

      </div>

    </motion.div>
  );
}
