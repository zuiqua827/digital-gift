import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lyric } from '../data/giftData';

interface LyricOverlayProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  lyrics: Lyric[];
}

export function LyricOverlay({ audioRef, lyrics }: LyricOverlayProps) {
  const [activeLyric, setActiveLyric] = useState<Lyric | null>(null);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      const time = audio.currentTime;
      const current = lyrics.find((lyric) => time >= lyric.start && time < lyric.end);
      
      setActiveLyric((prev) => {
        // Only update state if the lyric changed to avoid unnecessary re-renders
        if (prev?.text !== current?.text) {
          return current || null;
        }
        return prev;
      });
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('seeked', handleTimeUpdate);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('seeked', handleTimeUpdate);
    };
  }, [audioRef, lyrics]);

  return (
    <div className="fixed left-0 right-0 top-[65%] -translate-y-1/2 pointer-events-none z-[45] flex flex-col items-center justify-center px-6">
      <AnimatePresence mode="wait">
        {activeLyric && (
          <motion.div
            key={activeLyric.text}
            initial={{ opacity: 0, filter: 'blur(8px)', scale: 0.95 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            exit={{ opacity: 0, filter: 'blur(8px)', scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center w-full max-w-[90vw] md:max-w-lg mx-auto text-shadow"
          >
            <span className="text-[#EFA7C1] text-xs mb-3">✦</span>
            <div className="font-heading text-2xl md:text-3xl text-[#FFD9E4] leading-relaxed tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              {activeLyric.text.split(' ').map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: i * 0.1, 
                    ease: "easeOut" 
                  }}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
