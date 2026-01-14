import React from 'react';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';
import { ThemeKey, TimerMode } from '../types';
import { THEMES } from '../constants';

interface TimerDisplayProps {
  minutes: number;
  seconds: number;
  isActive: boolean;
  mode: TimerMode;
  theme: ThemeKey;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSetMode: (mode: TimerMode) => void;
  progress: number; // 0 to 1
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({
  minutes,
  seconds,
  isActive,
  mode,
  theme,
  onToggle,
  onReset,
  onSkip,
  onSetMode,
  progress,
}) => {
  const currentTheme = THEMES[theme];
  const fmt = (n: number) => n.toString().padStart(2, '0');

  const getButtonClass = (targetMode: TimerMode) => 
    `px-4 py-1 rounded-full text-sm font-bold transition-all z-20 ${
      mode === targetMode 
        ? 'bg-black bg-opacity-20 text-white shadow-inner' 
        : 'text-white text-opacity-70 hover:bg-black hover:bg-opacity-10 cursor-pointer'
    }`;

  return (
    <div className="bg-white bg-opacity-10 rounded-3xl p-8 md:p-12 text-center shadow-lg backdrop-blur-sm w-full max-w-lg mx-auto mb-8 relative overflow-hidden">
      
      {/* Mode Indicators */}
      <div className="flex justify-center gap-2 mb-8 relative z-10">
        <button 
          onClick={() => onSetMode('focus')}
          className={getButtonClass('focus')}
        >
          Focus
        </button>
        <button 
          onClick={() => onSetMode('shortBreak')}
          className={getButtonClass('shortBreak')}
        >
          Korte Pauze
        </button>
        <button 
          onClick={() => onSetMode('longBreak')}
          className={getButtonClass('longBreak')}
        >
          Lange Pauze
        </button>
      </div>

      {/* Timer Text */}
      <div className="text-[6rem] md:text-[8rem] font-bold text-white leading-none mb-8 tabular-nums tracking-tight drop-shadow-md">
        {fmt(minutes)}:{fmt(seconds)}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 relative z-10">
         <button
          onClick={onToggle}
          className={`h-20 px-8 rounded-2xl bg-white uppercase font-bold text-2xl tracking-widest shadow-xl transform transition-transform active:scale-95 flex items-center gap-2 ${currentTheme.button}`}
        >
          {isActive ? 'Pauze' : 'Start'}
        </button>

        {isActive && (
            <button
                onClick={onReset}
                title="Reset Timer"
                className="p-4 rounded-2xl bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition-all"
            >
                <RotateCcw size={32} />
            </button>
        )}
        
        <button
          onClick={onSkip}
          title="Overslaan"
          className="p-4 rounded-2xl bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition-all"
        >
          <SkipForward size={32} />
        </button>
      </div>
      
      {/* Progress Bar (Background) */}
      <div className="absolute bottom-0 left-0 h-2 bg-white opacity-30 transition-all duration-1000 ease-linear" style={{ width: `${progress * 100}%` }}></div>
    </div>
  );
};

export default TimerDisplay;