import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene7() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 3500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center p-12" 
      dir="rtl"
      initial={{ opacity: 0, y: '-100vh', scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 2, filter: 'blur(20px)' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      <div className="absolute inset-0 dot-grid opacity-20" />
      
      {/* Background radial gradient that pulses amber */}
      <motion.div 
        className="absolute top-1/2 left-1/4 w-[60vw] h-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F59E0B]/10 blur-[100px]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: phase >= 1 ? 1 : 0, opacity: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 3, ease: "easeOut" }}
      />

      <div className="w-full max-w-6xl grid grid-cols-2 gap-12 items-center z-10 relative">
        
        {/* Right side - Typography */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          <motion.div
            className="flex items-center gap-3 text-[#F59E0B] font-bold text-xl"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, x: phase >= 1 ? 0 : 50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-8 h-8 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
              <span>🛡️</span>
            </div>
            الميزة الخامسة
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-5xl lg:text-6xl font-black text-white leading-tight"
              initial={{ y: '100%' }}
              animate={{ y: phase >= 2 ? '0%' : '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              خطط لأهدافك، احمِ مستقبلك
            </motion.h2>
          </div>
          
          <div className="overflow-hidden">
            <motion.p
              className="text-2xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              تتبع أهدافك المالية وبناء صندوق طوارئ لحماية عائلتك من أي مفاجآت.
            </motion.p>
          </div>
        </div>

        {/* Left side - Visual (Shield and Targets) */}
        <div className="relative h-[60vh] flex items-center justify-center order-1 lg:order-2">
          
          {/* Central Shield */}
          <motion.div
            className="relative z-10 w-56 h-56 flex items-center justify-center"
            initial={{ scale: 0, opacity: 0, rotate: -30 }}
            animate={{ scale: phase >= 2 ? 1 : 0, opacity: phase >= 2 ? 1 : 0, rotate: phase >= 2 ? 0 : -30 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
               <motion.path 
                 d="M50 5 L90 20 L90 50 C90 75 50 95 50 95 C50 95 10 75 10 50 L10 20 L50 5 Z" 
                 fill="none" 
                 stroke="url(#shield-gradient)" 
                 strokeWidth="4"
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: phase >= 3 ? 1 : 0 }}
                 transition={{ duration: 1.5, ease: "easeInOut" }}
               />
               <defs>
                 <linearGradient id="shield-gradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#F59E0B" />
                   <stop offset="100%" stopColor="#8B5CF6" />
                 </linearGradient>
               </defs>
            </svg>
            <motion.div 
               className="absolute text-5xl"
               initial={{ scale: 0 }}
               animate={{ scale: phase >= 4 ? 1 : 0 }}
               transition={{ type: "spring", delay: 0.5 }}
            >
              💰
            </motion.div>
          </motion.div>

          {/* Floating Targets */}
          {[...Array(3)].map((_, i) => {
            const positions = [
              { x: -120, y: -100, icon: "🎯", label: "سيارة" },
              { x: 120, y: -50, icon: "🏠", label: "منزل" },
              { x: -80, y: 120, icon: "🎓", label: "تعليم" }
            ];
            const pos = positions[i];
            return (
              <motion.div
                key={i}
                className="absolute flex flex-col items-center gap-2"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={phase >= 4 ? { x: pos.x, y: pos.y, opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: i * 0.2, type: "spring" }}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg">
                  {pos.icon}
                </div>
                <div className="bg-black/40 px-3 py-1 rounded-full text-xs font-bold text-white/80">
                  {pos.label}
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </motion.div>
  );
}