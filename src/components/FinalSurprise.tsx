import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { giftData } from '../data/giftData';

interface FinalSurpriseProps {
  onReplay: () => void;
}

export function FinalSurprise({ onReplay }: FinalSurpriseProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
  };

  const handleReplay = () => {
    onReplay();
  };

  return (
    <section className="min-h-[100dvh] flex flex-col items-center justify-center relative px-6 py-20 bg-transparent">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="pre-final"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="flex flex-col items-center text-center z-10"
          >
            <p className="text-[#CFC1D0] font-light text-xl mb-6">
              One last thing...
            </p>
            <h2 className="font-heading text-3xl text-white mb-12">
              There is<br />one more surprise.
            </h2>
            
            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-3 bg-white/5 border border-[#EFA7C1]/30 text-[#EFA7C1] px-8 py-4 rounded-full font-medium tracking-wide glass-panel transition-all hover:bg-white/10 hover:border-[#EFA7C1]"
            >
              <Sparkles className="w-5 h-5" />
              <span>Open The Final Surprise</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="flex flex-col items-center text-center z-10 w-full"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5, type: "spring" }}
              className="mb-8"
            >
              <h1 className="font-heading text-4xl md:text-6xl text-[#FFD9E4] font-bold tracking-wider mb-2 text-shadow">
                {giftData.finalHeading}
              </h1>
              <h2 className="font-accent text-3xl md:text-5xl text-white italic">
                {giftData.finalName} <span className="text-[#EFA7C1] not-italic">❤️</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.5 }}
              className="space-y-6 max-w-md mx-auto mb-16"
            >
              <p className="text-[#CFC1D0] font-light text-lg">
                Thank you for being<br />part of my story.
              </p>
              <p className="text-[#EFA7C1] font-light text-xl italic">
                "{giftData.finalMessage}"
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4, duration: 1 }}
              className="flex flex-col items-center gap-6 mt-10"
            >
              <p className="text-[#CFC1D0]/50 text-xs tracking-widest uppercase">
                Made with ❤️ for {giftData.receiverName.toUpperCase()}
              </p>
              
              <button
                onClick={handleReplay}
                className="flex items-center gap-2 text-[#CFC1D0] hover:text-white transition-colors text-sm px-4 py-2 border border-transparent hover:border-[#CFC1D0]/30 rounded-full"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay Our Story</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration Effects */}
      {isOpened && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Confetti/Sparkles */}
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={`confetti-${i}`}
              initial={{ 
                opacity: 0,
                y: -50,
                x: `${Math.random() * 100}vw`
              }}
              animate={{
                opacity: [0, 1, 0],
                y: '100vh',
                rotate: Math.random() * 360
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute top-0 text-xs"
              style={{
                color: ['#EFA7C1', '#CFA8FF', '#FFD9E4', '#FFFFFF'][Math.floor(Math.random() * 4)],
                scale: Math.random() * 1.5 + 0.5
              }}
            >
              {['✦', '✧', '♡', '🌸'][Math.floor(Math.random() * 4)]}
            </motion.div>
          ))}
          
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 0.3 }}
             transition={{ duration: 3 }}
             className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#CFA8FF]/20 to-transparent mix-blend-screen"
          />
        </div>
      )}
    </section>
  );
}
