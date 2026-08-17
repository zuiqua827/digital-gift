import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { giftData } from '../data/giftData';
import { useState } from 'react';

interface OpeningSceneProps {
  onOpenGift: () => void;
}

export function OpeningScene({ onOpenGift }: OpeningSceneProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    setTimeout(() => {
      onOpenGift();
    }, 1500); // Wait for open animation before moving to next
  };

  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center relative px-6 py-12 safe-area-pb">
      {/* Background removed to show global video */}
      
      <div className="z-10 flex flex-col items-center text-center max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#EFA7C1] tracking-[0.3em] text-xs font-semibold mb-6 uppercase flex items-center gap-2"
        >
          <span>✦</span> {giftData.openingTitle} <span>✦</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#FFD9E4] font-bold mb-4 leading-tight tracking-wide text-shadow max-w-[90vw] break-words mx-auto"
        >
          {giftData.openingHeading.split(' ').map((word, i) => (
            <span key={i} className="block">{word}</span>
          ))}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-accent text-3xl md:text-4xl text-white italic mb-8"
        >
          {giftData.receiverName}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
          className="flex flex-col items-center gap-1 mb-12"
        >
          <span className="text-[#CFC1D0] text-sm font-light">From</span>
          <span className="text-[#EFA7C1] font-medium tracking-wider">{giftData.senderName}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 1 }}
          className="text-[#CFC1D0] text-xs tracking-widest uppercase mb-12 border-b border-[#CFA8FF]/30 pb-2"
        >
          {giftData.date}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 1.2 }}
          className="text-[#CFC1D0] text-sm md:text-base font-light italic leading-relaxed max-w-[280px] md:max-w-xs mb-16"
        >
          "{giftData.openingQuote}"
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isOpened ? 0 : 1, y: isOpened ? -20 : 0 }}
          transition={{ delay: 3.0, duration: 1 }}
          onClick={handleOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative flex items-center gap-3 bg-gradient-to-r from-[#EFA7C1] to-[#CFA8FF] text-[#120A18] px-8 py-4 rounded-full font-medium tracking-wide shadow-[0_0_30px_rgba(239,167,193,0.3)] overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(239,167,193,0.5)]"
        >
          <motion.div
            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"
          />
          <Heart className="w-5 h-5 fill-current" />
          <span>Open Your Gift</span>
        </motion.button>
      </div>

      {/* Floating particles effect after opening */}
      {isOpened && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0, 
                y: "100%", 
                x: `${Math.random() * 100}%`,
                scale: 0 
              }}
              animate={{ 
                opacity: [0, 1, 0],
                y: "-20%",
                scale: [0, Math.random() + 0.5, 0],
                rotate: Math.random() * 360
              }}
              transition={{ 
                duration: 2 + Math.random() * 2,
                ease: "easeOut",
              }}
              className="absolute bottom-0 text-[#EFA7C1] text-xs"
            >
              {i % 2 === 0 ? '✦' : '♡'}
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
