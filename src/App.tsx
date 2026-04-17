import { useState, useEffect } from "react";
import SnakeGame from "./components/SnakeGame";
import MusicPlayer from "./components/MusicPlayer";
import { motion } from "motion/react";

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick(t => t + 1), 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen w-full bg-bg-black text-neon-cyan flex flex-col selection:bg-neon-magenta selection:text-black">
      <div className="scanlines" />
      
      {/* TOP DECORATIVE BAR */}
      <div className="h-1 w-full flex">
        <div className="h-full w-1/3 bg-neon-cyan" />
        <div className="h-full w-1/3 bg-neon-magenta" />
        <div className="h-full w-1/3 bg-neon-cyan shadow-neon-cyan" />
      </div>

      {/* HEADER SECTION */}
      <header className="px-8 py-4 border-b-2 border-neon-cyan/20 flex flex-col md:flex-row justify-between items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-px h-full bg-neon-magenta/20" />
        
        <div className="flex flex-col">
          <h1 className="text-[32px] font-pixel font-bold tracking-tighter uppercase glitch-text" data-text="CYBER.GLITCH.PULSE">
            CYBER.GLITCH.PULSE
          </h1>
          <div className="font-mono text-[9px] text-muted-gray tracking-[0.8em] mt-1">
            TERM_ID: 0x{tick.toString(16).toUpperCase()} // SECURITY: NULL //
          </div>
        </div>

        <div className="flex gap-12 font-mono text-[11px] uppercase items-center">
            <div className="flex flex-col items-end">
              <span className="text-muted-gray">LINK_STRENGTH</span>
              <span className="text-neon-magenta">99.9%_STABLE</span>
            </div>
            <div className="h-8 w-[2px] bg-neon-cyan/40" />
            <div className="flex flex-col items-end">
              <span className="text-muted-gray">CORE_TEMP</span>
              <span className="text-neon-cyan">OPT_READY</span>
            </div>
        </div>
      </header>

      {/* CORE INTERFACE GRID */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] divide-x-2 divide-neon-cyan/10 overflow-hidden">
        
        {/* L-WING: DATA STREAMS */}
        <aside className="p-8 hidden md:flex flex-col gap-8 bg-black/20">
           <div className="border-b-2 border-neon-cyan p-2 mb-4">
              <span className="font-pixel text-[10px] tracking-[0.3em] uppercase">AUDIO_BUFFER</span>
           </div>
           <MusicPlayer 
            variant="list"
            currentTrackIndex={currentTrackIndex}
            setCurrentTrackIndex={setCurrentTrackIndex}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        </aside>

        {/* CENTER: PRIMARY INTERFACE */}
        <main className="flex flex-col items-center justify-center p-8 relative">
           {/* Glitch Decorative Blocks */}
           <div className="absolute top-10 left-10 w-4 h-4 border-l-2 border-t-2 border-neon-magenta" />
           <div className="absolute bottom-10 right-10 w-4 h-4 border-r-2 border-b-2 border-neon-magenta" />
           
           <SnakeGame 
             score={score}
             setScore={setScore}
             highScore={highScore}
             setHighScore={setHighScore}
           />
           
           <div className="mt-12 group cursor-pointer">
              <div className="text-[10px] font-mono text-neon-cyan/40 uppercase tracking-[0.7em] hover:text-neon-magenta transition-colors">
                {`>> USER_CMD_WAITING...`}
              </div>
           </div>
        </main>

        {/* R-WING: ANALYTICS */}
        <aside className="p-8 flex flex-col gap-12 hidden lg:flex">
          <div className="flex flex-col border-r-4 border-neon-magenta pr-4 items-end">
            <span className="text-[10px] font-pixel uppercase tracking-widest text-muted-gray mb-2">SCORE_DECODED</span>
            <div className="text-6xl font-bold text-neon-cyan glitch-text" data-text={score}>
              {score}
            </div>
          </div>

          <div className="flex flex-col items-end opacity-50">
            <span className="text-[10px] font-pixel uppercase tracking-widest text-muted-gray mb-2">PEAK_THRESHOLD</span>
            <div className="text-4xl font-bold text-neon-magenta">
              {highScore}
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-2">
             <div className="h-1 w-full bg-muted-gray overflow-hidden">
                <motion.div 
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="h-full w-1/3 bg-neon-cyan shadow-neon-cyan"
                />
             </div>
             <div className="text-[9px] font-mono text-muted-gray uppercase flex justify-between">
                <span>BUFFER_LOAD</span>
                <span className="text-neon-cyan">{Math.floor(Math.random() * 100)}%</span>
             </div>
          </div>
        </aside>
      </div>

      {/* FOOTER: SYSTEM CONTROLS */}
      <footer className="border-t-2 border-neon-magenta/20 bg-black/90">
         <MusicPlayer 
            variant="controls"
            currentTrackIndex={currentTrackIndex}
            setCurrentTrackIndex={setCurrentTrackIndex}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
      </footer>
    </div>
  );
}
