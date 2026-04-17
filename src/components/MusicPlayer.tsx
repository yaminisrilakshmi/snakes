import { ChangeEvent, useState, useRef, useEffect } from "react";
import { Play, Pause, SkipForward, SkipBack, Music2, Disc } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

export const TRACKS: Track[] = [
  {
    id: 1,
    title: "AI Synthwave Vision",
    artist: "Neural Network X",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00f3ff",
  },
  {
    id: 2,
    title: "Quantum Drift",
    artist: "Llama Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff",
  },
  {
    id: 3,
    title: "Bionic Rhythm",
    artist: "Gemini Flow",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00ff66",
  },
];

interface MusicPlayerProps {
  currentTrackIndex: number;
  setCurrentTrackIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  variant?: "list" | "controls";
}

export default function MusicPlayer({ 
  currentTrackIndex, 
  setCurrentTrackIndex, 
  isPlaying, 
  setIsPlaying,
  variant = "controls"
}: MusicPlayerProps) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Play failed", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((currentTrackIndex + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrevious = () => {
    setCurrentTrackIndex((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current && !isNaN(newProgress)) {
      const newTime = (newProgress / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(newProgress);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  if (variant === "list") {
    return (
      <div className="flex flex-col gap-12 text-neon-cyan">
        <div className="flex flex-col gap-8">
          <div className="text-[14px] uppercase tracking-[0.4em] font-pixel mb-4 glitch-text" data-text="FILE_DB">FILE_DB</div>
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`group flex items-baseline gap-6 cursor-pointer border-l-2 transition-all p-2 ${currentTrackIndex === idx ? 'border-neon-magenta bg-neon-magenta/10 text-neon-magenta' : 'border-muted-gray hover:border-neon-cyan hover:bg-neon-cyan/5 text-neon-cyan/60'}`}
            >
              <span className="font-mono text-xs">0x{track.id.toString(16).toUpperCase()}</span>
              <div className="flex flex-col">
                <span className="font-pixel text-xs tracking-widest">{track.title}</span>
                <span className="font-mono text-[10px] uppercase opacity-40">{track.artist}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto border-2 border-neon-cyan/20 p-6 bg-black/40 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-magenta opacity-50" />
           <div className="text-[10px] uppercase tracking-[0.5em] text-neon-cyan mb-4 font-pixel">SYS_LINK_STATS</div>
           <div className="font-mono text-[12px] space-y-2 opacity-80">
             <div className={isPlaying ? 'text-neon-cyan' : 'text-muted-gray'}>
               {isPlaying ? '> STREAM_ACTIVE' : '> STANDBY_MODE'}
             </div>
             <div className="text-muted-gray leading-relaxed flex flex-col gap-1">
               <span>{`> LATENCY: ${Math.random().toFixed(2)}ms`}</span>
               <span>{`> PKT_LOSS: 0.0001%`}</span>
               <span className="text-neon-magenta">{isPlaying ? `> FREQ: 128kbps_LOFI` : '> OFFLINE'}</span>
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-between bg-black/80 p-4 border-t-2 border-neon-cyan relative">
      <div className="absolute top-[-2px] left-0 w-24 h-[2px] bg-neon-magenta" />
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={handleNext}
      />

      <div className="flex items-center gap-8 min-w-0 flex-1">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.3em] text-neon-cyan/40 font-pixel mb-1 glitch-text" data-text="STREAMING">STREAMING</span>
          <div className="flex items-baseline gap-3 overflow-hidden">
             <span className="font-pixel text-xs truncate text-neon-magenta">{currentTrack.title}</span>
             <span className="font-mono text-[10px] text-neon-cyan/40 truncate italic">{currentTrack.artist}</span>
          </div>
        </div>

        <div className="flex flex-col flex-1 max-w-[250px] mt-1 gap-2">
           <div className="h-4 w-full bg-muted-gray relative overflow-hidden border border-neon-cyan/20">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-neon-cyan"
                style={{ width: `${progress}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-black mix-blend-difference">
                {progress.toFixed(0)}%_DECODED
              </div>
           </div>
           <div className="flex justify-between font-mono text-[10px] text-neon-cyan/30">
              <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
              <span>{formatTime(duration)}</span>
           </div>
        </div>
      </div>

      <div className="flex items-center gap-6 ml-12">
        <button onClick={handlePrevious} className="text-neon-cyan/60 hover:text-neon-cyan transition-all hover:scale-110">
          <SkipBack size={20} />
        </button>
        <button 
          onClick={togglePlay}
          className={`h-12 w-12 flex items-center justify-center border-2 transition-all hover:skew-x-[-12deg] ${isPlaying ? 'bg-neon-magenta border-neon-magenta text-black shadow-neon-magenta' : 'bg-transparent border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black'}`}
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={handleNext} className="text-neon-cyan/60 hover:text-neon-cyan transition-all hover:scale-110">
          <SkipForward size={20} />
        </button>
      </div>

      <div className="hidden xl:flex flex-col items-end ml-16 gap-1 opacity-40 font-mono text-[9px]">
         <span className="glitch-text" data-text="TX_READY">TX_READY</span>
         <span className="text-neon-magenta">ID_0x7F</span>
      </div>
    </div>
  );
}
