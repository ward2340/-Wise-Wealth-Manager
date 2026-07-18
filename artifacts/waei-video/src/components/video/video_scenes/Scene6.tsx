import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene6() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 4000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center p-12" 
      dir="rtl"
      initial={{ opacity: 0, x: '-100vw' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: '100vh' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      <div className="absolute inset-0 dot-grid opacity-20" />
      
      {/* Background radial gradient that pulses teal */}
      <motion.div 
        className="absolute top-1/2 right-1/4 w-[60vw] h-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#10B981]/10 blur-[100px]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: phase >= 1 ? 1 : 0, opacity: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 3, ease: "easeOut" }}
      />

      <div className="w-full max-w-6xl grid grid-cols-2 gap-12 items-center z-10 relative">
        
        {/* Right side - Typography */}
        <div className="flex flex-col gap-6">
          <motion.div
            className="flex items-center gap-3 text-[#10B981] font-bold text-xl"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, x: phase >= 1 ? 0 : 50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-8 h-8 rounded-full bg-[#10B981]/20 flex items-center justify-center">
              <span>👥</span>
            </div>
            الميزة الرابعة
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-5xl lg:text-6xl font-black text-white leading-tight"
              initial={{ y: '100%' }}
              animate={{ y: phase >= 2 ? '0%' : '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              توأمك المالي الرقمي
            </motion.h2>
          </div>
          
          <div className="overflow-hidden">
            <motion.p
              className="text-2xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              نسخة رقمية منك تتعلم من قراراتك المالية وتساعدك في التخطيط الاستراتيجي.
            </motion.p>
          </div>
        </div>

        {/* Left side - Visual (Digital Twin silhouette) */}
        <div className="relative h-[60vh] flex items-center justify-center">
          
          {/* Central avatar/silhouette placeholder */}
          <motion.div
            className="relative z-10 w-48 h-48 rounded-full border-2 border-white/20 bg-[#0A0F2C] flex items-center justify-center shadow-[0_0_80px_rgba(16,185,129,0.3)] backdrop-blur-sm overflow-hidden"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: phase >= 2 ? 1 : 0, opacity: phase >= 2 ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
          >
            {/* Inner glow */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-t from-[#10B981]/40 to-transparent"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-8xl">👤</span>
          </motion.div>

          {/* Orbiting data points */}
          {[...Array(6)].map((_, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const radius = 160; // radius of orbit
            
            return (
              <motion.div
                key={i}
                className="absolute w-12 h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-lg"
                initial={{ 
                  x: 0, 
                  y: 0, 
                  opacity: 0,
                  scale: 0
                }}
                animate={phase >= 3 ? { 
                  x: Math.cos(angle) * radius, 
                  y: Math.sin(angle) * radius,
                  opacity: 1,
                  scale: 1
                } : {}}
                transition={{ 
                  duration: 1, 
                  delay: i * 0.1,
                  type: "spring"
                }}
              >
                {/* Icons for different data types */}
                {i === 0 && <span>💳</span>}
                {i === 1 && <span>🏠</span>}
                {i === 2 && <span>🚗</span>}
                {i === 3 && <span>🛒</span>}
                {i === 4 && <span>✈️</span>}
                {i === 5 && <span>🏥</span>}
              </motion.div>
            );
          })}
          
          {/* Connecting lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <g style={{ transform: 'translate(50%, 50%)' }}>
              {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const radius = 160;
                return (
                  <motion.line
                    key={`line-${i}`}
                    x1="0" y1="0"
                    x2={Math.cos(angle) * radius}
                    y2={Math.sin(angle) * radius}
                    stroke="rgba(16,185,129,0.3)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ 
                      pathLength: phase >= 4 ? 1 : 0,
                      opacity: phase >= 4 ? 1 : 0 
                    }}
                    transition={{ duration: 1, delay: i * 0.1 + 0.5 }}
                  />
                );
              })}
            </g>
          </svg>

        </div>

      </div>
    </motion.div>
  );
}