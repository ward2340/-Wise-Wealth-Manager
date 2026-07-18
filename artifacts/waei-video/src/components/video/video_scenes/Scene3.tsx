import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 3000),
      setTimeout(() => setPhase(4), 5000),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="relative w-full h-full bg-[#05091F] overflow-hidden flex items-center justify-center p-12" 
      dir="rtl"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: '-100vh' }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      
      {/* Background */}
      <motion.div 
        className="aurora-orb bg-[#8B5CF6] w-[50vw] h-[50vw] top-0 left-0 -translate-x-1/4 -translate-y-1/4"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 dot-grid opacity-20" />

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
              <span>🧠</span>
            </div>
            الميزة الأولى
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h2
              className="text-5xl lg:text-6xl font-black text-white leading-tight"
              initial={{ y: '100%' }}
              animate={{ y: phase >= 2 ? '0%' : '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              ذكاء اصطناعي مُتخصص
            </motion.h2>
          </div>
          
          <div className="overflow-hidden">
            <motion.p
              className="text-2xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              مساعدك المالي الشخصي يحلل عاداتك ويقدم توصيات ذكية مصممة لك خصيصاً.
            </motion.p>
          </div>
        </div>

        {/* Left side - UI Mockup (AI Chat) */}
        <div className="relative">
          <motion.div
            className="relative w-full aspect-[9/16] max-h-[70vh] bg-[#0A0F2C] rounded-[3rem] border-8 border-white/10 shadow-2xl overflow-hidden ml-auto flex flex-col"
            initial={{ opacity: 0, y: 100, rotateY: 20 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 100, rotateY: phase >= 1 ? 0 : 20 }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.2 }}
            style={{ perspective: 1000 }}
          >
            {/* Phone Header */}
            <div className="h-16 border-b border-white/10 flex items-center px-6 gap-4 bg-white/5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#10B981] flex items-center justify-center">
                <span className="text-white text-sm font-bold">و</span>
              </div>
              <div>
                <div className="font-bold text-sm">وعي الذكي</div>
                <div className="text-xs text-[#10B981]">متصل الآن</div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-6 flex flex-col justify-end gap-4 bg-gradient-to-b from-transparent to-[#8B5CF6]/10">
              
              {/* User Message */}
              <motion.div
                className="self-end bg-white/10 rounded-2xl rounded-tl-sm p-4 max-w-[85%]"
                initial={{ opacity: 0, scale: 0.8, originX: 1, originY: 1 }}
                animate={{ opacity: phase >= 2 ? 1 : 0, scale: phase >= 2 ? 1 : 0.8 }}
                transition={{ duration: 0.4, type: "spring" }}
              >
                <p className="text-sm">كيف يمكنني تقليل مصاريفي هذا الشهر؟</p>
              </motion.div>

              {/* Typing indicator */}
              <motion.div
                className="self-start bg-[#8B5CF6]/20 rounded-2xl rounded-tr-sm p-4 w-16 flex gap-1 items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase >= 2 && phase < 4 ? 1 : 0, display: phase >= 4 ? 'none' : 'flex' }}
              >
                <motion.div className="w-2 h-2 rounded-full bg-[#8B5CF6]" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                <motion.div className="w-2 h-2 rounded-full bg-[#8B5CF6]" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                <motion.div className="w-2 h-2 rounded-full bg-[#8B5CF6]" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
              </motion.div>

              {/* AI Response */}
              <motion.div
                className="self-start bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] rounded-2xl rounded-tr-sm p-4 max-w-[90%] shadow-lg relative overflow-hidden"
                initial={{ opacity: 0, scale: 0.8, originX: 0, originY: 1 }}
                animate={{ opacity: phase >= 4 ? 1 : 0, scale: phase >= 4 ? 1 : 0.8 }}
                transition={{ duration: 0.5, type: "spring" }}
              >
                <motion.div 
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  animate={{ x: phase >= 4 ? '100%' : '-100%' }}
                  transition={{ duration: 1, delay: 5.5 }}
                />
                <p className="text-sm leading-relaxed relative z-10">
                  لاحظت أنك أنفقت 1,200 ريال على المطاعم هذا الأسبوع. أقترح تخفيضها إلى 500 ريال لتوفير 700 ريال بنهاية الشهر. هل أضيف هذا كهدف؟
                </p>
                <div className="mt-3 flex gap-2 relative z-10">
                  <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold cursor-pointer">نعم، أضف الهدف</div>
                  <div className="px-3 py-1 bg-black/20 rounded-full text-xs cursor-pointer">لاحقاً</div>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}