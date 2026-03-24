import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Cpu } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (score: number) => {
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      <div className="crt-overlay" />
      <div className="scanline" />

      <header className="relative z-10 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <h1 
            className="text-4xl md:text-6xl font-pixel text-glitch-magenta glitch-text uppercase tracking-widest"
            data-text="SYS_SNAKE_V1.0"
          >
            SYS_SNAKE_V1.0
          </h1>
          <div className="flex items-center gap-4 text-glitch-cyan font-terminal text-xl">
            <Activity size={16} className="animate-pulse" />
            <span className="tracking-[0.5em]">NEURAL_LINK_ESTABLISHED</span>
            <Activity size={16} className="animate-pulse" />
          </div>
        </motion.div>
      </header>

      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Panel: System Logs */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:col-span-3 space-y-4"
        >
          <div className="bg-black/80 p-4 pixel-border">
            <div className="flex items-center gap-2 mb-4 text-glitch-magenta border-b border-glitch-magenta/30 pb-2">
              <Terminal size={14} />
              <h2 className="font-pixel text-[8px] uppercase">LOG_BUFFER</h2>
            </div>
            <div className="space-y-2 font-terminal text-sm">
              <p className="text-glitch-cyan/60 leading-tight">
                <span className="text-glitch-magenta">[0.000]</span> BOOT_SEQUENCE_INIT
              </p>
              <p className="text-glitch-cyan/60 leading-tight">
                <span className="text-glitch-magenta">[0.042]</span> KERNEL_LOAD_SUCCESS
              </p>
              <p className="text-glitch-cyan/60 leading-tight">
                <span className="text-glitch-magenta">[0.156]</span> AUDIO_DRIVER_SYNC
              </p>
              <div className="pt-4 mt-4 border-t border-glitch-cyan/20">
                <p className="text-[10px] font-pixel text-glitch-yellow mb-2">MAX_RECORDS</p>
                <p className="text-3xl font-terminal text-white">{highScore.toString().padStart(6, '0')}</p>
              </div>
            </div>
          </div>

          <div className="bg-black/80 p-4 pixel-border border-glitch-magenta">
             <div className="flex items-center gap-2 mb-4 text-glitch-magenta">
              <Cpu size={14} />
              <h2 className="font-pixel text-[8px] uppercase">PROC_INFO</h2>
            </div>
            <p className="text-xs text-glitch-cyan/80 leading-relaxed font-terminal uppercase">
              Executing recursive grid navigation protocol. Consume data packets to expand memory allocation. Avoid self-collision to prevent system crash.
            </p>
          </div>
        </motion.div>

        {/* Center Panel: Snake Game */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <SnakeGame onScoreChange={handleScoreChange} />
        </motion.div>

        {/* Right Panel: Music Player */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:col-span-3 flex justify-center"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      <footer className="relative z-10 mt-16 text-glitch-magenta/40 font-terminal text-xs uppercase tracking-[0.5em] animate-pulse">
        TERMINAL_ID: {Math.random().toString(16).slice(2, 10).toUpperCase()} // CONNECTION_STABLE
      </footer>
    </div>
  );
}
