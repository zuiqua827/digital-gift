import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { giftData } from '../data/giftData';

export function MemoryGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % giftData.memories.length);
    }, 4000); // 4 seconds per photo

    return () => clearInterval(interval);
  }, [isPaused]);

  const currentMemory = giftData.memories[currentIndex];

  const handleTap = () => {
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000); // Resume after 5 seconds
  };

  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center py-20 px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 z-10"
      >
        <h2 className="font-heading text-3xl md:text-4xl text-[#FFD9E4] mb-2 tracking-wide">
          Our Little Memories
        </h2>
        <div className="flex items-center justify-center gap-2 mt-6">
          <span className="text-[#EFA7C1] font-mono text-sm">
            {String(currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-[#CFC1D0]/50 text-xs">/</span>
          <span className="text-[#CFC1D0] font-mono text-sm">
            {String(giftData.memories.length).padStart(2, '0')}
          </span>
        </div>
        
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-4">
          {giftData.memories.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'w-6 bg-[#EFA7C1]' 
                  : 'w-2 bg-[#CFC1D0]/30'
              }`}
            />
          ))}
        </div>
      </motion.div>

      <div 
        className="relative w-full max-w-sm md:max-w-md aspect-[3/4] cursor-pointer perspective-1000 z-10"
        onClick={handleTap}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95, rotate: -2, filter: "blur(5px)" }}
            animate={{ opacity: 1, scale: 1, rotate: isPaused ? 0 : 2, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-white p-4 pb-20 shadow-2xl rounded-sm transform-gpu"
            style={{ 
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 20px rgba(239, 167, 193, 0.2)" 
            }}
          >
            <div className="w-full h-full relative overflow-hidden rounded-sm bg-gray-100">
              {/* Fallback gradient if image fails or doesn't exist */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f8cde0] to-[#d6bcfa]" />
              <img 
                src={currentMemory.image} 
                alt={currentMemory.title}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  // Fallback handling
                  (e.target as HTMLImageElement).style.opacity = '0';
                }}
              />
              <motion.div 
                animate={{ scale: [1, 1.05] }}
                transition={{ duration: 4, ease: "linear" }}
                className="absolute inset-0 pointer-events-none border border-black/5"
              />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-20 flex flex-col justify-center items-center px-4 text-center">
              <h3 className="font-heading text-gray-800 text-lg font-bold">{currentMemory.title}</h3>
              {currentMemory.date && (
                <p className="text-gray-500 text-xs font-mono mt-1">{currentMemory.date}</p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* Heart pop up on tap */}
        <AnimatePresence>
          {isPaused && (
             <motion.div
               initial={{ opacity: 0, scale: 0, y: 0 }}
               animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 1], y: -50 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 1.5 }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl z-50 pointer-events-none drop-shadow-lg"
             >
               ❤️
             </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="h-24 mt-6 md:mt-8 w-full max-w-sm text-center relative z-10 px-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8 }}
            className="text-[#FFD9E4] font-light text-lg italic leading-relaxed"
          >
            "{currentMemory.caption}"
          </motion.p>
        </AnimatePresence>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-30">
        <div className="w-[120%] h-[50vh] bg-gradient-to-b from-transparent via-[#EFA7C1]/5 to-transparent skew-y-6" />
      </div>
    </section>
  );
}
