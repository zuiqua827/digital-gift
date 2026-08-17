import { useState } from 'react';
import type { RefObject } from 'react';
import { motion } from 'framer-motion';

interface BackgroundVideoProps {
  videoRef: RefObject<HTMLVideoElement | null>;
}

export function BackgroundVideo({ videoRef }: BackgroundVideoProps) {
  const [videoError, setVideoError] = useState(false);

  return (
    <>
      {/* Fallback Gradient if video fails */}
      {videoError && (
        <div className="fixed inset-0 z-[-3] w-full h-full min-h-[100svh] bg-gradient-to-br from-[#120A18] via-[#2a1635] to-[#120A18]" />
      )}

      {/* Main Video Background with subtle scale animation */}
      {!videoError && (
        <motion.div 
          className="fixed inset-0 z-[-3] w-full h-full min-h-[100svh] overflow-hidden bg-[#120A18]"
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 30, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/background.mp4" type="video/mp4" />
          </video>
        </motion.div>
      )}

      {/* Cinematic Dark Overlay & Vignette */}
      <div className="fixed inset-0 z-[-2] pointer-events-none bg-black/40" />
      <div className="fixed inset-0 z-[-2] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]" />

      {/* Snow Particles */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-5%`,
            }}
            animate={{
              y: ["0vh", "105vh"],
              x: [0, Math.random() * 60 - 30],
              opacity: [0, Math.random() * 0.5 + 0.3, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              delay: Math.random() * 15,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </>
  );
}
