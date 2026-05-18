import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'ERR_01: NOISE',
    artist: 'UNKNOWN_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'SYS.CORRUPT',
    artist: 'VOID_PROC',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: 3,
    title: 'KERNEL_PANIC',
    artist: 'GHOST.SH',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  },
];

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => {
        console.error('Audio play failed', e);
        setIsPlaying(false);
      });
    }
  }, [currentTrack]);
  
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error(e));
      setIsPlaying(true);
    }
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const track = TRACKS[currentTrack];

  return (
    <div className="bg-black p-3 flex flex-col sm:flex-row items-center gap-4 w-full z-10 font-vt text-[#00ffff] glitch-tear mx-auto max-w-6xl">
      <audio
        ref={audioRef}
        src={track.url}
        onEnded={nextTrack}
        autoPlay={isPlaying}
      />
      
      <div className="flex items-center gap-4 flex-shrink-0 w-full sm:w-auto border-r-[2px] border-[#ff00ff] pr-6">
        <div className={`w-12 h-12 bg-black border-[2px] border-[#00ffff] flex items-center justify-center ${isPlaying ? 'bg-[#ff00ff] text-black border-black shadow-[4px_4px_0_#00ffff]' : 'text-[#00ffff] shadow-[4px_4px_0_#ff00ff]'}`}>
           <Terminal className="w-6 h-6 stroke-[2]" />
        </div>
        <div className="flex flex-col min-w-[140px] max-w-[200px]">
          <p className="text-[12px] text-[#ff00ff] font-pixel mb-1 opacity-80">EXEC_AUDIO.sh</p>
          <span className={`text-[#00ffff] font-pixel text-[10px] truncate mb-1 bg-black px-1 border border-[#00ffff]/30 ${isPlaying ? 'glitch-tear' : ''}`}>{track.title}</span>
          <span className="text-black text-[12px] uppercase bg-[#ff00ff] px-2 inline-block w-fit font-bold">BY {track.artist}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-1 justify-center sm:justify-start pl-2">
        <button onClick={prevTrack} className="w-10 h-10 border-[2px] border-[#00ffff] hover:bg-[#00ffff] hover:text-black flex items-center justify-center transition-none bg-black text-[#00ffff]">
          <SkipBack className="w-5 h-5" fill="currentColor" />
        </button>
        <button 
          onClick={togglePlay}
          className="w-12 h-12 border-[2px] border-[#ff00ff] text-[#ff00ff] bg-black hover:bg-[#ff00ff] hover:text-black flex items-center justify-center transition-none shadow-[2px_2px_0_#00ffff] hover:shadow-none"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current translate-x-0.5" />}
        </button>
        <button onClick={nextTrack} className="w-10 h-10 border-[2px] border-[#00ffff] hover:bg-[#00ffff] hover:text-black flex items-center justify-center transition-none bg-black text-[#00ffff]">
          <SkipForward className="w-5 h-5" fill="currentColor" />
        </button>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0 justify-between flex-shrink-0 sm:justify-end border-l-[2px] border-[#ff00ff] pl-6 h-full py-2">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[#00ffff] hover:text-[#ff00ff] transition-none hidden sm:block">
           {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
        <div className="relative w-full sm:w-32 h-4 border-[2px] border-[#00ffff] bg-black">
          <div className="absolute top-0 left-0 h-full bg-[#ff00ff]" style={{width: `${(isMuted ? 0 : volume) * 100}%`}}></div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
