export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export type ThemeKey = 'tomaat' | 'oceaan' | 'bos' | 'nacht' | 'bes' | 'oranje' | 'goud' | 'roze' | 'hemel' | 'munt' | 'grijs' | 'lavendel' | 'perzik' | 'geel';

export type PatternKey = 'geen' | 'kerst' | 'sneeuw' | 'lente' | 'zomer' | 'herfst' | 'halloween' | 'pasen' | 'konijnen' | 'beren' | 'lego';

export type CelebrationKey = 'geen' | 'confetti' | 'vuurwerk';

export type AlarmSoundKey = 'digital' | 'bell' | 'wood';

export type TaskType = 'work' | 'shortBreak' | 'longBreak';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  estPomodoros: number;
  actPomodoros: number;
  type: TaskType;
}

export interface Settings {
  focusTime: number;
  shortBreakTime: number;
  longBreakTime: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  theme: ThemeKey; // Used for Focus mode
  breakTheme: ThemeKey; // Used for Break modes
  pattern: PatternKey;
  celebration: CelebrationKey;
  soundEnabled: boolean; // General toggle
  alarmSound: AlarmSoundKey;
  alarmVolume: number; // 0 to 100
  tickingEnabled: boolean;
  tickingVolume: number; // 0 to 100
  autoDarkMode: boolean; 
  autoDarkModeDelay: number; 
}