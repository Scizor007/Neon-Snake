import { useSnake } from '../hooks/useSnake';
import { Skull, RotateCcw } from 'lucide-react';

export function SnakeGame() {
  const { snake, food, gameOver, score, isPaused, resetGame, GRID_SIZE } = useSnake();

  return (
    <div className="flex flex-col items-center relative">
      <div className="flex items-center justify-between w-full max-w-[400px] mb-4 bg-black p-2 border-[2px] border-[#00ffff] shadow-[4px_4px_0_#ff00ff]">
        <div className="flex items-center gap-3">
          <Skull className="w-6 h-6 text-[#ff00ff]" />
          <span className="text-2xl font-pixel text-[#00ffff] tracking-widest mt-1">
            DATA
          </span>
        </div>
        <span className="text-3xl font-pixel text-[#ff00ff] mt-1">
          {score.toString().padStart(5, '0')}
        </span>
      </div>

      <div className="relative group">
        <div 
          className="w-[400px] h-[400px] bg-[#0a0a0a] border-[4px] border-[#ff00ff] shadow-[-6px_-6px_0_rgba(0,255,255,0.4)] overflow-hidden relative"
          style={{ width: `${GRID_SIZE * 20}px`, height: `${GRID_SIZE * 20}px` }}
        >
          <div className="absolute inset-0 game-grid" />

          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute transition-none snake-segment ${
                  isHead ? 'head z-10' : ''
                }`}
                style={{
                  left: `${segment.x * 20}px`,
                  top: `${segment.y * 20}px`,
                  width: '20px',
                  height: '20px',
                }}
              />
            );
          })}

          <div
            className="absolute apple-item"
            style={{
              left: `${food.x * 20}px`,
              top: `${food.y * 20}px`,
              width: '20px',
              height: '20px',
            }}
          />

          {gameOver && (
            <div className="absolute inset-0 bg-[#ff00ff]/90 mix-blend-difference flex flex-col items-center justify-center gap-6 z-20 glitch-tear">
              <h2 className="text-3xl md:text-4xl font-pixel text-[#00ffff] bg-black px-4 py-2 mt-4 text-center leading-tight glitch-text" data-text="FATAL_ERR">
                FATAL_ERR
              </h2>
              <p className="text-2xl text-black font-pixel bg-[#00ffff] px-3 py-1">LOSS: {score}</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-3 border-[4px] border-black bg-[#ff00ff] text-black hover:bg-[#00ffff] hover:text-[#ff00ff] hover:border-[#ff00ff] px-6 py-3 font-pixel tracking-wider transition-none"
              >
                <RotateCcw className="w-6 h-6 stroke-[3]" />
                REBOOT
              </button>
            </div>
          )}

          {isPaused && !gameOver && (
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 glitch-tear">
              <h2 className="text-4xl font-pixel text-[#ff00ff] bg-[#00ffff] px-4 py-2 text-black mb-4">
                HALTED
              </h2>
              <p className="text-[#00ffff] text-xl font-pixel bg-black border-[2px] border-[#00ffff] px-4 py-2">
                AWAITING_INPUT
              </p>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between gap-4 text-xl font-vt text-[#ff00ff] w-full max-w-[400px] bg-black border-[2px] border-[#00ffff] p-2 px-4 shadow-[2px_2px_0_#ff00ff]">
         <div>[W,A,S,D] // MVMT</div>
         <div>[SPACE] // BRK</div>
      </div>
    </div>
  );
}
