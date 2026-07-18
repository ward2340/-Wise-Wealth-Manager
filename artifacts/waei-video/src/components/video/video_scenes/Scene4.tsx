import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene4() {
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

  // Gauge calculation
  const targetScore = 78;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (targetScore / 100) * circumference;

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center p-12" 
      dir="rtl"
      initial={{ opacity: 0, y: '100vh' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      <div className="absolute inset-0 dot-grid opacity-20" />
      
      {/* Background radial gradient that pulses green */}
      <motion.div 
        className="absolute top-1/2 left-1/4 w-[60vw] h-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#10B981]/10 blur-[100px]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: phase >= 2 ? 1 : 0, opacity: phase >= 2 ? 1 : 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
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
              <span>⚡</span>
            </div>
            الميزة الثانية
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-5xl lg:text-6xl font-black text-white leading-tight"
              initial={{ y: '100%' }}
              animate={{ y: phase >= 2 ? '0%' : '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              قيّم صحتك المالية
            </motion.h2>
          </div>
          
          <div className="overflow-hidden">
            <motion.p
              className="text-2xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              مؤشر دقيق لحالتك المالية في الوقت الفعلي مع إنذار مبكر قبل الأزمات.
            </motion.p>
          </div>
        </div>

        {/* Left side - Gauge UI */}
        <div className="relative order-1 lg:order-2 flex justify-center">
          <motion.div
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: phase >= 2 ? 1 : 0.8, opacity: phase >= 2 ? 1 : 0 }}
            transition={{ duration: 1, type: "spring" }}
          >
            {/* The SVG Gauge */}
            <svg width="300" height="300" viewBox="0 0 300 300" className="-rotate-90">
              {/* Background Circle */}
              <circle
                cx="150" cy="150" r="120"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="20"
              />
              {/* Foreground Circle */}
              <motion.circle
                cx="150" cy="150" r="120"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: phase >= 4 ? strokeDashoffset : circumference }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Score in center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
              <span className="text-xl text-white/60 font-bold mb-1">النتيجة</span>
              <motion.div 
                className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70 tracking-tighter"
                style={{ fontFamily: 'var(--font-data)' }}
              >
                {/* Simple counter approach for the score */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase >= 4 ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    initial={{ textContent: "0" }}
                    animate={phase >= 4 ? { textContent: targetScore.toString() } : { textContent: "0" }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    onUpdate={(latest) => {
                      // This is a bit hacky but works for framer-motion text counters
                      const node = document.getElementById("score-number");
                      if (node) node.innerText = Math.round(Number(latest)).toString();
                    }}
                  >
                    <span id="score-number">0</span>
                  </motion.span>
                </motion.span>
              </motion.div>
              <motion.span 
                className="text-lg text-[#10B981] font-bold mt-2 bg-[#10B981]/20 px-3 py-1 rounded-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: phase >= 4 ? 1 : 0, y: phase >= 4 ? 0 : 10 }}
                transition={{ duration: 0.5, delay: 1.5 }}
              >
                صحة جيدة جداً
              </motion.span>
            </div>
            
            {/* Floating indicator dots */}
            <motion.div 
              className="absolute top-0 right-0 w-4 h-4 bg-[#EF4444] rounded-full shadow-[0_0_15px_#EF4444]"
              initial={{ scale: 0 }}
              animate={{ scale: phase >= 3 ? 1 : 0 }}
              transition={{ type: "spring", delay: 0.2 }}
            />
            <motion.div 
              className="absolute bottom-10 left-4 w-6 h-6 bg-[#10B981] rounded-full shadow-[0_0_20px_#10B981]"
              initial={{ scale: 0 }}
              animate={{ scale: phase >= 3 ? 1 : 0 }}
              transition={{ type: "spring", delay: 0.5 }}
            />

          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}