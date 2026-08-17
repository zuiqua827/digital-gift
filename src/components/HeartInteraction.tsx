import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { giftData } from '../data/giftData';

export function HeartInteraction() {
  const [stage, setStage] = useState(0);

  const handleHeartTap = () => {
    if (stage === 1) {
      setStage(2);
    }
  };

  return (
    <section className="min-h-[100dvh] flex flex-col items-center justify-center relative px-6 py-20 text-center">
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5 }}
            className="flex flex-col items-center"
          >
            <p className="text-[#CFC1D0] font-light text-xl mb-6">
              And you know what?
            </p>
            <p className="text-[#FFD9E4] text-2xl leading-relaxed font-heading mb-16">
              Among all the moments,<br />
              there's one thing<br />
              I hope never changes...
            </p>
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2, duration: 1.5 }}
              onAnimationComplete={() => setTimeout(() => setStage(1), 3000)}
              className="text-[#EFA7C1] text-4xl font-bold tracking-widest uppercase mb-12"
            >
              Your smile.
            </motion.p>
          </motion.div>
        )}

        {stage >= 1 && (
          <motion.div
            key="heart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center z-10"
          >
            <motion.div
              onClick={handleHeartTap}
              className="cursor-pointer relative flex flex-col items-center"
              animate={stage === 1 ? { scale: [1, 1.1, 1] } : { scale: [1, 1.5, 0], opacity: [1, 1, 0] }}
              transition={
                stage === 1 
                  ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
                  : { duration: 1, ease: "easeIn" }
              }
            >
              <span className="text-8xl md:text-9xl filter drop-shadow-[0_0_30px_rgba(239,167,193,0.6)]">
                ❤️
              </span>
              
              {stage === 1 && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -bottom-8 text-[#CFC1D0] tracking-widest text-sm font-light animate-pulse whitespace-nowrap"
                >
                  Tap me
                </motion.span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {stage === 2 && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0">
          {[...Array(30)].map((_, i) => {
            const angle = (i / 30) * Math.PI * 2;
            const distance = 100 + Math.random() * 200;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            return (
              <motion.div
                key={`heart-particle-${i}`}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ 
                  x, 
                  y, 
                  scale: [0, Math.random() + 0.5, 0], 
                  opacity: [1, 1, 0]
                }}
                transition={{ duration: 1.5 + Math.random(), ease: "easeOut" }}
                className="absolute text-xl md:text-2xl text-[#EFA7C1]"
              >
                {Math.random() > 0.5 ? '❤️' : '♡'}
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute text-center px-6 max-w-md z-20"
          >
            <p className="font-heading text-2xl md:text-3xl text-[#FFD9E4] leading-relaxed text-shadow">
              {giftData.heartMessage}
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 0.6 }}
             transition={{ delay: 0.5, duration: 2 }}
             className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff3366]/10 to-transparent pointer-events-none z-0"
          />
        </div>
      )}
    </section>
  );
}
