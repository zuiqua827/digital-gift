import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { OpeningScene } from './components/OpeningScene';
import { MusicPlayer } from './components/MusicPlayer';
import { MessageScene } from './components/MessageScene';
import { FlowerInteraction } from './components/FlowerInteraction';
import { MemoryGallery } from './components/MemoryGallery';
import { HeartInteraction } from './components/HeartInteraction';
import { FinalSurprise } from './components/FinalSurprise';
import { ProgressIndicator } from './components/ProgressIndicator';
import { useSound } from './hooks/useSound';
import { giftData } from './data/giftData';
import { BackgroundVideo } from './components/BackgroundVideo';
import { LyricOverlay } from './components/LyricOverlay';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeScene, setActiveScene] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const { isPlaying, toggle, restart, audioRef, videoRef } = useSound(giftData.musicUrl);
  
  // Refs for scroll spy
  const sceneRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleOpenGift = async () => {
    await restart();
    if (sceneRefs[1].current) {
      sceneRefs[1].current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplay = async () => {
    await restart();
    setResetKey(prev => prev + 1);
    setActiveScene(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Scroll spy to update active scene indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (let i = sceneRefs.length - 1; i >= 0; i--) {
        const ref = sceneRefs[i];
        if (ref.current && ref.current.offsetTop <= scrollPosition) {
          setActiveScene(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Tap Effect
  useEffect(() => {
    const handleGlobalTap = (e: MouseEvent | TouchEvent) => {
      // Don't add particle if clicking on interactive elements
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.closest('button')) return;

      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const particle = document.createElement('div');
      const icons = ['♡', '✦', '✧'];
      particle.innerText = icons[Math.floor(Math.random() * icons.length)];
      particle.style.position = 'fixed';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.color = '#EFA7C1';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '9999';
      particle.style.fontSize = '14px';
      particle.style.transform = 'translate(-50%, -50%)';
      particle.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
      particle.style.opacity = '1';
      
      document.body.appendChild(particle);

      requestAnimationFrame(() => {
        particle.style.transform = 'translate(-50%, -150%) scale(1.5)';
        particle.style.opacity = '0';
      });

      setTimeout(() => {
        document.body.removeChild(particle);
      }, 800);
    };

    window.addEventListener('click', handleGlobalTap);
    window.addEventListener('touchstart', handleGlobalTap, { passive: true });
    
    return () => {
      window.removeEventListener('click', handleGlobalTap);
      window.removeEventListener('touchstart', handleGlobalTap);
    };
  }, []);

  return (
    <div className="text-white min-h-[100svh] font-body overflow-x-hidden selection:bg-[#EFA7C1]/30 bg-transparent relative">
      <BackgroundVideo videoRef={videoRef} />
      
      {!isLoading && <LyricOverlay audioRef={audioRef} lyrics={giftData.lyrics} />}

      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen 
            key="loading" 
            onComplete={handleLoadingComplete} 
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div 
        key={resetKey}
        className={isLoading ? 'h-screen overflow-hidden' : ''}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1 }}
      >
        <MusicPlayer isPlaying={isPlaying} onToggle={toggle} />
        
        {!isLoading && <ProgressIndicator total={6} current={activeScene} />}

        <div ref={sceneRefs[0]}>
          <OpeningScene onOpenGift={handleOpenGift} />
        </div>
        
        <div ref={sceneRefs[1]}>
          <MessageScene />
        </div>
        
        <div ref={sceneRefs[2]}>
          <FlowerInteraction />
        </div>
        
        <div ref={sceneRefs[3]}>
          <MemoryGallery />
        </div>
        
        <div ref={sceneRefs[4]}>
          <HeartInteraction />
        </div>
        
        <div ref={sceneRefs[5]}>
          <FinalSurprise onReplay={handleReplay} />
        </div>
      </motion.div>
    </div>
  );
}

export default App;
