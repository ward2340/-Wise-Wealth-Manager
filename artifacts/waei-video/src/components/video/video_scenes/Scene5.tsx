import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene5() {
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

  // Simplified chart path
  const chartPath = "M 0,200 C 50,180 100,220 150,150 C 200,80 250,120 300,50 C 350,-20 400,80 500,0";
  const areaPath = `${chartPath} L 500,250 L 0,250 Z`;

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center p-12" 
      dir="rtl"
      initial={{ opacity: 0, scale: 1.5, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, x: '100vw' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      {/* Background */}
      <div className="absolute inset-0 dot-grid opacity-20" />
      <motion.div 
        className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#8B5CF6]/10 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 2 ? 1 : 0 }}
        transition={{ duration: 2 }}
      />

      <div className="w-full max-w-6xl grid grid-cols-2 gap-12 items-center z-10 relative">
        
        {/* Right side - Typography */}
        <div className="flex flex-col gap-6">
          <motion.div
            className="flex items-center gap-3 text-[#8B5CF6] font-bold text-xl"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, x: phase >= 1 ? 0 : 50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-8 h-8 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center">
              <span>📈</span>
            </div>
            الميزة الثالثة
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-5xl lg:text-6xl font-black text-white leading-tight"
              initial={{ y: '100%' }}
              animate={{ y: phase >= 2 ? '0%' : '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              راقب ثروتك تنمو
            </motion.h2>
          </div>
          
          <div className="overflow-hidden">
            <motion.p
              className="text-2xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              محاكي قرارات متطور يوضح تأثير قراراتك الحالية على مستقبلك المالي.
            </motion.p>
          </div>
        </div>

        {/* Left side - Chart UI */}
        <div className="relative">
          <motion.div
            className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, scale: phase >= 1 ? 1 : 0.9, y: phase >= 1 ? 0 : 50 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <div className="text-white/60 text-sm mb-1">صافي الثروة المتوقع</div>
                <div className="text-3xl font-bold font-data text-white" style={{ fontFamily: 'var(--font-data)' }}>
                  SAR 842,500
                </div>
              </div>
              <div className="bg-[#10B981]/20 text-[#10B981] px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <span className="text-xs">▲</span> 24%
              </div>
            </div>

            {/* Chart Area */}
            <div className="relative h-48 w-full border-b border-white/10 border-l" dir="ltr">
              <svg viewBox="0 0 500 250" className="w-full h-full overflow-visible preserve-3d">
                {/* Grid lines */}
                <line x1="0" y1="62.5" x2="500" y2="62.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <line x1="0" y1="125" x2="500" y2="125" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <line x1="0" y1="187.5" x2="500" y2="187.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                
                {/* Gradient Area */}
                <motion.path
                  d={areaPath}
                  fill="url(#chart-gradient)"
                  initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ opacity: 1, clipPath: phase >= 3 ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                
                {/* Line */}
                <motion.path
                  d={chartPath}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: phase >= 3 ? 1 : 0 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  style={{ filter: 'drop-shadow(0px 10px 10px rgba(139,92,246,0.5))' }}
                />

                <defs>
                  <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(139,92,246,0.4)" />
                    <stop offset="100%" stopColor="rgba(139,92,246,0)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Data point tooltip */}
              <motion.div
                className="absolute bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-lg"
                style={{ right: '0%', top: '-20px', fontFamily: 'var(--font-data)' }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: phase >= 4 ? 1 : 0, scale: phase >= 4 ? 1 : 0 }}
                transition={{ duration: 0.5, type: "spring" }}
              >
                2030
              </motion.div>
            </div>
            
            {/* X Axis Labels */}
            <div className="flex justify-between mt-4 text-xs text-white/40 font-data" dir="ltr" style={{ fontFamily: 'var(--font-data)' }}>
              <span>2024</span>
              <span>2026</span>
              <span>2028</span>
              <span>2030</span>
            </div>

          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}