import { useState, useEffect, useRef } from 'react';

export function useSound(url: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const audio = new Audio(url);
    audio.loop = true;
    audioRef.current = audio;

    const handleSeeked = () => {
      if (videoRef.current && audioRef.current) {
        videoRef.current.currentTime = audioRef.current.currentTime;
      }
    };
    
    audio.addEventListener('seeked', handleSeeked);

    return () => {
      audio.removeEventListener('seeked', handleSeeked);
      audio.pause();
      audioRef.current = null;
    };
  }, [url]);

  const play = async () => {
    if (audioRef.current) {
      try {
        if (videoRef.current) {
          videoRef.current.currentTime = audioRef.current.currentTime;
          videoRef.current.play().catch(() => {});
        }
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Audio playback failed:", err);
      }
    }
  };

  const pause = () => {
    if (audioRef.current) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const restart = async () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
      await play();
    }
  };

  return { isPlaying, play, pause, toggle, restart, audioRef, videoRef };
}
