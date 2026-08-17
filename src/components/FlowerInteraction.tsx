import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { giftData } from '../data/giftData';

export function FlowerInteraction() {
  const [isBlooming, setIsBlooming] = useState(false);

  const handleTap = () => {
    if (!isBlooming) {
      setIsBlooming(true);
    }
  };

  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center relative overflow-hidden">
      <div 
        className="cursor-pointer relative z-10 flex flex-col items-center justify-center"
        onClick={handleTap}
      >
        <motion.div
          animate={isBlooming ? { scale: [1, 1.5, 0], opacity: [1, 1, 0] } : { scale: [1, 1.05, 1] }}
          transition={
            isBlooming 
              ? { duration: 1, ease: "easeIn" } 
              : { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }
          className="text-8xl md:text-9xl filter drop-shadow-[0_0_20px_rgba(239,167,193,0.4)]"
        >
          🌸
        </motion.div>

        <AnimatePresence>
          {!isBlooming && (
            <motion.div
              exit={{ opacity: 0, y: 10 }}
              className="mt-8 text-[#CFC1D0] tracking-widest text-sm font-light animate-pulse"
            >
              Tap the flower
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isBlooming && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {/* Burst particles */}
          {[...Array(24)].map((_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const distance = 150 + Math.random() * 150;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            const icons = ['🌸', '✨', '♡', '✧'];
            const icon = icons[Math.floor(Math.random() * icons.length)];
            
            return (
              <motion.div
                key={`particle-${i}`}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ 
                  x, 
                  y, 
                  scale: [0, 1.5, 0], 
                  opacity: [1, 1, 0],
                  rotate: Math.random() * 360
                }}
                transition={{ duration: 1.5 + Math.random(), ease: "easeOut" }}
                className="absolute text-xl md:text-2xl"
              >
                {icon}
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: 1, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute text-center"
          >
            <p className="font-heading text-2xl md:text-3xl text-[#FFD9E4] mt-24 md:mt-32 text-shadow px-4">
              {giftData.flowerMessage}
            </p>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 0.5 }}
             transition={{ delay: 0.5, duration: 2 }}
             className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#EFA7C1]/20 to-transparent pointer-events-none"
          />
        </div>
      )}
    </section>
  );
}
