import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Scene0() {
  return (
    <motion.div 
      className="relative w-full h-full flex items-center justify-center bg-[#05091F] overflow-hidden" 
      dir="rtl"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
    >
      
      {/* Background Orbs */}
      <motion.div 
        className="aurora-orb bg-[#8B5CF6] w-[60vw] h-[60vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 3, ease: "easeOut" }}
      />

      <div className="absolute inset-0 dot-grid opacity-30" />

      {/* Foreground Content */}
      <div className="z-10 flex flex-col items-center">
        
        {/* Logo Reveal */}
        <motion.div
          className="relative w-32 h-32 mb-8 flex items-center justify-center rounded-3xl bg-gradient-to-br from-[#8B5CF6] to-[#10B981] shadow-[0_0_80px_rgba(139,92,246,0.5)]"
          initial={{ scale: 0, rotate: -90, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1.5, type: "spring", stiffness: 100, damping: 20 }}
        >
          <span className="text-6xl font-black text-white" style={{ fontFamily: 'var(--font-arabic)' }}>و</span>
        </motion.div>

        {/* Text Reveal */}
        <div className="overflow-hidden">
          <motion.h1 
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            style={{ fontFamily: 'var(--font-arabic)' }}
          >
            مستقبلك المالي يبدأ هنا
          </motion.h1>
        </div>
        
        <div className="overflow-hidden mt-6">
           <motion.p
            className="text-2xl text-[#8B5CF6] font-medium tracking-wide"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
            style={{ fontFamily: 'var(--font-arabic)' }}
           >
            وعي | منصة الذكاء المالي
           </motion.p>
        </div>

      </div>

    </motion.div>
  );
}
