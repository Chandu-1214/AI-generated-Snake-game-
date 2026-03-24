import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { DUMMY_TRACKS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-black/80 p-6 pixel-border w-full max-w-md border-glitch-cyan">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex flex-col gap-4 mb-6">
        <div className="relative w-full aspect-square pixel-border border-glitch-magenta overflow-hidden group">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-glitch-magenta/10 mix-blend-overlay" />
          {isPlaying && (
            <div className="absolute top-2 right-2 flex gap-1">
              {[1, 2, 3, 4].map(i => (
                <motion.div
                  key={i}
                  animate={{ height: [4, 12, 4] }}
                  transition={{ repeat: Infinity, duration: 0.3, delay: i * 0.05 }}
                  className="w-1 bg-glitch-cyan"
                />
              ))}
            </div>
          )}
        </div>
        
        <div className="min-w-0">
          <h3 className="text-lg font-pixel text-glitch-cyan truncate uppercase leading-none mb-1">{currentTrack.title}</h3>
          <p className="text-glitch-magenta text-xs font-terminal uppercase tracking-widest">SOURCE: {currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative h-2 bg-gray-900 pixel-border border-glitch-cyan/30 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-glitch-magenta"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={handlePrev} className="p-2 text-glitch-cyan hover:text-glitch-magenta transition-colors">
              <SkipBack size={20} />
            </button>
            <button 
              onClick={togglePlay}
              className="pixel-button !p-2"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button onClick={handleNext} className="p-2 text-glitch-cyan hover:text-glitch-magenta transition-colors">
              <SkipForward size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-glitch-cyan/40 font-terminal text-[10px]">
            <Volume2 size={14} />
            <span>GAIN_STAGED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
