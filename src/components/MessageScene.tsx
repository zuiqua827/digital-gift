import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { giftData } from '../data/giftData';

export function MessageScene() {
  const [isReading, setIsReading] = useState(false);
  const [messageIndex, setMessageIndex] = useState(-1);

  const startReading = () => {
    setIsReading(true);
    setMessageIndex(0);
    
    // Auto advance messages
    let currentIdx = 0;
    const interval = setInterval(() => {
      currentIdx++;
      if (currentIdx < giftData.messages.length) {
        setMessageIndex(currentIdx);
      } else {
        clearInterval(interval);
      }
    }, 4000); // 4 seconds per message
  };

  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center px-6 relative">
      <AnimatePresence mode="wait">
        {!isReading ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-[#CFA8FF] text-sm tracking-widest uppercase mb-6 border-b border-[#CFA8FF]/30 pb-2">
              For You
            </span>
            <h2 className="font-heading text-2xl md:text-3xl text-white mb-10 leading-relaxed">
              Ada sesuatu <br />yang ingin aku sampaikan...
            </h2>
            <button
              onClick={startReading}
              className="px-6 py-3 rounded-full border border-[#EFA7C1]/50 text-[#EFA7C1] hover:bg-[#EFA7C1]/10 transition-colors tracking-wide text-sm"
            >
              Read My Message
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="messages"
            className="w-full max-w-md flex flex-col items-center text-center space-y-10 md:space-y-16 px-4"
          >
            {giftData.messages.map((msg, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
                animate={
                  messageIndex >= idx 
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 20, filter: "blur(5px)" }
                }
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-xl md:text-2xl font-body font-light text-[#FFD9E4] leading-relaxed"
              >
                {msg}
              </motion.p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
