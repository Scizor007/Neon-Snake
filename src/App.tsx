import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center py-6 px-4 selection:bg-[#00ffff]/50 font-vt bg-[#050505]">
      <div className="static-noise"></div>
      
      <div className="fixed top-0 left-0 w-full h-full border-[8px] border-[#ff00ff] pointer-events-none z-40 opacity-80 mix-blend-screen" style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 10px, 10px 10px, 10px calc(100% - 10px), calc(100% - 10px) calc(100% - 10px), calc(100% - 10px) 10px, 0 10px)'}}></div>

      <header className="mb-4 text-center z-10 w-full max-w-4xl cursor-default flex flex-col items-center glitch-tear">
        <h1 className="text-3xl md:text-5xl font-pixel text-[#00ffff] mb-2 uppercase glitch-text tracking-tighter relative" data-text="SYS.SNAKE_ERR">
          SYS.SNAKE_ERR
        </h1>
        <p className="text-xl text-[#050505] bg-[#ff00ff] uppercase font-vt px-2 mt-2 font-bold inline-block">
          STATUS: COMPROMISED // MEM_FAULT: 0x00FF
        </p>
      </header>
      
      <main className="flex-1 w-full flex flex-col items-center justify-center z-10 pb-20 relative">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#ff00ff] opacity-40 pointer-events-none glitch-tear"></div>
        <div className="absolute top-1/3 left-0 w-full h-[2px] bg-[#00ffff] opacity-30 pointer-events-none glitch-tear" style={{animationDelay: '1s'}}></div>
        
        <div className="w-full flex justify-center glitch-tear">
          <SnakeGame />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full z-50 border-t-[4px] border-[#00ffff] bg-black">
        <MusicPlayer />
      </div>
    </div>
  );
}
