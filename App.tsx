import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import TimerDisplay from './components/TimerDisplay';
import TaskList from './components/TaskList';
import SettingsModal from './components/SettingsModal';
import SummaryBar from './components/SummaryBar';
import { Settings, Task, TimerMode, TaskType } from './types';
import { DEFAULT_SETTINGS, THEMES, MODE_LABELS, PATTERNS } from './constants';
import { playAlarm, playTick } from './utils/sound';
import { triggerCelebration } from './utils/celebration';

const generateId = () => Math.random().toString(36).substr(2, 9);

function App() {
  // --- State ---
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('pomofocus-settings');
    if (saved) {
      // Migrate old settings
      const parsed = JSON.parse(saved);
      return { 
        ...DEFAULT_SETTINGS, 
        ...parsed, 
        autoDarkMode: parsed.darkMode || false,
        breakTheme: parsed.breakTheme || DEFAULT_SETTINGS.breakTheme 
      };
    }
    return DEFAULT_SETTINGS;
  });

  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(settings.focusTime * 60);
  const [isActive, setIsActive] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(() => {
     const saved = localStorage.getItem('pomofocus-tasks');
     if (saved) {
         // Migration for old tasks without type
         const parsedTasks = JSON.parse(saved);
         return parsedTasks.map((t: any) => ({ ...t, type: t.type || 'work' }));
     }
     return [];
  });
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Auto Dark Mode State
  const [isDimmed, setIsDimmed] = useState(false);
  const lastActivityRef = useRef<number>(Date.now());

  const timerRef = useRef<number | null>(null);
  const endTimeRef = useRef<number | null>(null);

  // --- Helpers ---
  const getDuration = useCallback((m: TimerMode) => {
    switch(m) {
      case 'focus': return settings.focusTime * 60;
      case 'shortBreak': return settings.shortBreakTime * 60;
      case 'longBreak': return settings.longBreakTime * 60;
    }
  }, [settings.focusTime, settings.shortBreakTime, settings.longBreakTime]);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    const newDuration = (newMode === 'focus' ? settings.focusTime : newMode === 'shortBreak' ? settings.shortBreakTime : settings.longBreakTime) * 60;
    setTimeLeft(newDuration);
    setIsActive(false);
    setProgress(0);
    setIsDimmed(false); // Undim on mode switch
  }, [settings.focusTime, settings.shortBreakTime, settings.longBreakTime]);

  // --- Effects ---

  // Save data
  useEffect(() => {
    localStorage.setItem('pomofocus-settings', JSON.stringify(settings));
    localStorage.setItem('pomofocus-tasks', JSON.stringify(tasks));
  }, [settings, tasks]);

  // Mode Reset
  useEffect(() => {
    setTimeLeft(getDuration(mode));
    setIsActive(false);
    setProgress(0);
    setIsDimmed(false);
  }, [mode]); 

  // IDLE DETECTION FOR DARK MODE
  useEffect(() => {
    const handleActivity = () => {
      lastActivityRef.current = Date.now();
      setIsDimmed(false);
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('click', handleActivity);

    const idleInterval = setInterval(() => {
      if (isActive && settings.autoDarkMode && !isSettingsOpen) {
        const inactiveTime = (Date.now() - lastActivityRef.current) / 1000;
        if (inactiveTime > settings.autoDarkModeDelay) {
          setIsDimmed(true);
        }
      } else {
        setIsDimmed(false);
      }
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
      clearInterval(idleInterval);
    };
  }, [isActive, settings.autoDarkMode, settings.autoDarkModeDelay, isSettingsOpen]);


  // Timer Tick
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      if (!endTimeRef.current) {
        endTimeRef.current = Date.now() + timeLeft * 1000;
      }

      timerRef.current = window.setInterval(() => {
        const now = Date.now();
        const diff = Math.ceil((endTimeRef.current! - now) / 1000);
        
        if (diff <= 0) {
          handleTimerComplete();
        } else {
          setTimeLeft(diff);
          const totalDuration = getDuration(mode);
          setProgress(1 - (diff / totalDuration));
        }
      }, 100); 
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      endTimeRef.current = null;
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, timeLeft, mode, getDuration]);

  // Separate effect for Ticking sound per second
  useEffect(() => {
      if (isActive && timeLeft <= 10 && timeLeft > 0 && settings.soundEnabled && settings.tickingEnabled) {
          playTick(settings.tickingVolume);
      }
  }, [timeLeft, isActive, settings.soundEnabled, settings.tickingEnabled, settings.tickingVolume]);


  // Document Title
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.title = `${minutes}:${seconds.toString().padStart(2, '0')} - ${MODE_LABELS[mode]}`;
  }, [timeLeft, mode]);

  // --- Handlers ---

  const handleTimerComplete = () => {
    setIsActive(false);
    setIsDimmed(false);
    if (timerRef.current) clearInterval(timerRef.current);
    endTimeRef.current = null;
    setTimeLeft(0);
    setProgress(1);

    if (settings.soundEnabled) {
      playAlarm(settings.alarmSound, settings.alarmVolume);
    }

    if (settings.celebration && settings.celebration !== 'geen') {
        triggerCelebration(settings.celebration);
    }

    if (activeTaskId) {
      setTasks(prev => prev.map(t => {
        if (t.id === activeTaskId) {
           if (t.type === 'work') {
               return { ...t, actPomodoros: t.actPomodoros + 1 };
           } else {
               // Mark break task as completed when timer finishes
               return { ...t, completed: true };
           }
        }
        return t;
      }));
    }

    // Switch Mode Logic
    if (mode === 'focus') {
      const nextMode = 'shortBreak';
      if (settings.autoStartBreaks) {
        switchMode(nextMode);
        setIsActive(true);
      } else {
        switchMode(nextMode);
      }
    } else {
      if (settings.autoStartPomodoros) {
        switchMode('focus');
        setIsActive(true);
      } else {
        switchMode('focus');
      }
    }
  };

  const toggleTimer = () => {
    if (!isActive) {
        endTimeRef.current = Date.now() + timeLeft * 1000;
        lastActivityRef.current = Date.now();
    }
    setIsActive(!isActive);
    setIsDimmed(false);
  };

  const resetTimer = () => {
      setIsActive(false);
      setTimeLeft(getDuration(mode));
      setProgress(0);
      endTimeRef.current = null;
      setIsDimmed(false);
  };

  const skipTimer = () => {
    setIsActive(false);
    setProgress(0);
    endTimeRef.current = null;
    setIsDimmed(false);
    const nextMode = mode === 'focus' ? 'shortBreak' : 'focus';
    switchMode(nextMode);
  };

  const addTask = (title: string, est: number, type: TaskType) => {
    const newTask: Task = { 
        id: generateId(), 
        title, 
        completed: false, 
        estPomodoros: est, 
        actPomodoros: 0,
        type: type 
    };
    setTasks([...tasks, newTask]);
    if (!activeTaskId) setActiveTaskId(newTask.id);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const selectTask = (id: string, type: TaskType) => {
    setActiveTaskId(id);
    // Switch mode based on task type
    if (type === 'work') {
        if (mode !== 'focus') switchMode('focus');
    } else if (type === 'shortBreak') {
        switchMode('shortBreak');
    } else if (type === 'longBreak') {
        switchMode('longBreak');
    }
  };

  const reorderTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
  };
  
  // Determine which theme to use: Standard theme for Focus, Break theme for Breaks
  const activeThemeKey = mode === 'focus' ? settings.theme : settings.breakTheme;
  const currentThemeData = THEMES[activeThemeKey];
  const currentPattern = PATTERNS[settings.pattern || 'geen'];

  return (
    <div className={`min-h-screen transition-colors duration-500 ease-in-out ${currentThemeData.bg} font-sans relative`}>
      
      {/* Auto Dark Mode Overlay */}
      <div className={`absolute inset-0 pointer-events-none transition-all duration-1000 z-0 ${isDimmed ? 'bg-black bg-opacity-80 backdrop-blur-sm' : 'bg-transparent bg-opacity-0 backdrop-blur-none'}`}></div>

      {/* Pattern Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0" 
        style={currentPattern.style as React.CSSProperties}
      />

      <div className="max-w-2xl mx-auto px-4 py-8 relative z-10 flex flex-col min-h-screen">
        
        {/* Header */}
        <header className={`flex justify-between items-center mb-12 transition-opacity duration-1000 ${isDimmed ? 'opacity-20' : 'opacity-100'}`}>
          <div className="flex items-center gap-2">
            <div className="text-white text-3xl">🍅</div>
            <h1 className="text-white text-xl font-bold tracking-tight">PomoFocus NL</h1>
          </div>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-opacity-30 transition-all"
          >
            <SettingsIcon size={16} /> Instellingen
          </button>
        </header>

        {/* Timer */}
        <TimerDisplay
          minutes={Math.floor(timeLeft / 60)}
          seconds={timeLeft % 60}
          isActive={isActive}
          mode={mode}
          theme={activeThemeKey}
          onToggle={toggleTimer}
          onReset={resetTimer}
          onSkip={skipTimer}
          onSetMode={switchMode}
          progress={progress}
        />

        {/* Tasks */}
        <div className={`flex-grow transition-opacity duration-1000 ${isDimmed ? 'opacity-10' : 'opacity-100'}`}>
            <TaskList
            tasks={tasks}
            activeTaskId={activeTaskId}
            theme={activeThemeKey}
            onAddTask={addTask}
            onDeleteTask={deleteTask}
            onToggleTask={toggleTask}
            onSelectTask={selectTask}
            onReorderTasks={reorderTasks}
            />
        </div>

        {/* Summary Bar */}
        <div className={`transition-opacity duration-1000 ${isDimmed ? 'opacity-20' : 'opacity-100'}`}>
             <SummaryBar tasks={tasks} settings={settings} timeLeft={timeLeft} />
        </div>

        {/* Footer info */}
        <div className={`mt-8 text-center text-white text-opacity-60 text-sm pb-4 transition-opacity duration-1000 ${isDimmed ? 'opacity-0' : 'opacity-100'}`}>
          <p>Privacyvriendelijk: Geen account nodig. Alles wordt lokaal opgeslagen.</p>
        </div>

        {/* Settings Modal */}
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          settings={settings}
          onUpdateSettings={setSettings}
        />
        
      </div>
    </div>
  );
}

export default App;