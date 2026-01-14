import { Settings, ThemeKey, TimerMode, PatternKey, CelebrationKey, AlarmSoundKey } from './types';

export const DEFAULT_SETTINGS: Settings = {
  focusTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  theme: 'tomaat',
  breakTheme: 'bos', // Default distinctive color for breaks
  pattern: 'geen',
  celebration: 'confetti',
  soundEnabled: true,
  alarmSound: 'digital',
  alarmVolume: 50,
  tickingEnabled: true,
  tickingVolume: 50,
  autoDarkMode: false,
  autoDarkModeDelay: 10,
};

export const THEMES: Record<ThemeKey, { label: string; bg: string; button: string; progress: string }> = {
  tomaat: { 
    label: 'Tomaat', 
    bg: 'bg-[#d95550]', 
    button: 'text-[#d95550]',
    progress: '#d95550'
  },
  oceaan: { 
    label: 'Oceaan', 
    bg: 'bg-[#4b91f1]', 
    button: 'text-[#4b91f1]',
    progress: '#4b91f1'
  },
  bos: { 
    label: 'Bos', 
    bg: 'bg-[#4caf50]', 
    button: 'text-[#4caf50]',
    progress: '#4caf50'
  },
  nacht: { 
    label: 'Nacht', 
    bg: 'bg-[#3f3f5f]', 
    button: 'text-[#3f3f5f]',
    progress: '#3f3f5f'
  },
  bes: { 
    label: 'Bes', 
    bg: 'bg-[#9c27b0]', 
    button: 'text-[#9c27b0]',
    progress: '#9c27b0'
  },
  oranje: {
    label: 'Oranje',
    bg: 'bg-[#fb8c00]',
    button: 'text-[#fb8c00]',
    progress: '#fb8c00'
  },
  goud: {
    label: 'Goud',
    bg: 'bg-[#fbc02d]',
    button: 'text-[#fbc02d]',
    progress: '#fbc02d'
  },
  // Pastels
  roze: {
    label: 'Roze',
    bg: 'bg-[#ff9aa2]', // Pastel pink
    button: 'text-[#ff9aa2]',
    progress: '#ff9aa2'
  },
  hemel: {
    label: 'Hemel',
    bg: 'bg-[#90caf9]', // Pastel blue
    button: 'text-[#90caf9]',
    progress: '#90caf9'
  },
  munt: {
    label: 'Munt',
    bg: 'bg-[#77dd77]', // Pastel mint green
    button: 'text-[#77dd77]',
    progress: '#77dd77'
  },
  grijs: {
    label: 'Grijs',
    bg: 'bg-[#90a4ae]', // Pastel blue-gray
    button: 'text-[#90a4ae]',
    progress: '#90a4ae'
  },
  lavendel: {
    label: 'Lavendel',
    bg: 'bg-[#b39eb5]', // Pastel lavender
    button: 'text-[#b39eb5]',
    progress: '#b39eb5'
  },
  perzik: {
    label: 'Perzik',
    bg: 'bg-[#ffb7b2]', // Pastel peach
    button: 'text-[#ffb7b2]',
    progress: '#ffb7b2'
  },
  geel: {
    label: 'Geel',
    bg: 'bg-[#ffd54f]', // Pastel yellow (Amber 300)
    button: 'text-[#ffd54f]',
    progress: '#ffd54f'
  },
};

export const PATTERNS: Record<PatternKey, { label: string; style: Record<string, string | number> }> = {
  geen: { 
    label: 'Geen', 
    style: {} 
  },
  kerst: { 
    label: 'Kerst', 
    style: {
      backgroundImage: 'radial-gradient(circle at 50% 50%, #ffcdd2 10%, transparent 11%), radial-gradient(circle at 50% 50%, #c8e6c9 10%, transparent 11%)',
      backgroundPosition: '0 0, 30px 30px',
      backgroundSize: '60px 60px',
      opacity: 0.2
    }
  },
  sneeuw: {
    label: 'Sneeuw',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 2v20M2 12h20M4.9 4.9l14.2 14.2M4.9 19.1L19.1 4.9' stroke='white' stroke-width='2' opacity='0.5'/%3E%3C/svg%3E")`,
      backgroundSize: '50px 50px',
      opacity: 0.15
    }
  },
  lente: {
    label: 'Lente',
    style: {
      backgroundImage: 'radial-gradient(circle, #fff9c4 20%, transparent 21%), radial-gradient(circle, #f8bbd0 20%, transparent 21%)',
      backgroundPosition: '0 0, 40px 40px',
      backgroundSize: '80px 80px',
      opacity: 0.2
    } 
  },
  zomer: {
    label: 'Zomer',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='12' r='5' fill='white' opacity='0.4'/%3E%3Cpath d='M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7 7M17 17L19.1 19.1M4.9 19.1L7 17M17 7L19.1 4.9' stroke='white' stroke-width='2' opacity='0.4'/%3E%3C/svg%3E")`,
      backgroundSize: '60px 60px',
      opacity: 0.2
    }
  },
  herfst: {
    label: 'Herfst',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 21C12 21 17 17 17 10C17 6 14 3 12 3C10 3 7 6 7 10C7 17 12 21 12 21Z' fill='white' opacity='0.3'/%3E%3Cpath d='M12 5V18' stroke='white' stroke-width='1' opacity='0.3'/%3E%3C/svg%3E")`,
      backgroundSize: '50px 50px',
      opacity: 0.2
    }
  },
  halloween: {
    label: 'Halloween',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='13' r='9' fill='white' opacity='0.3'/%3E%3Cpath d='M12 2V6' stroke='white' stroke-width='3' opacity='0.3'/%3E%3Cpath d='M8 11L9 13L10 11M14 11L15 13L16 11' stroke='white' stroke-width='1.5' opacity='0.3'/%3E%3Cpath d='M8 17Q12 20 16 17' stroke='white' stroke-width='1.5' fill='none' opacity='0.3'/%3E%3C/svg%3E")`,
      backgroundSize: '60px 60px',
      opacity: 0.15
    }
  },
  pasen: {
    label: 'Pasen',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 2C7 2 4 6 4 12C4 18 7 22 12 22C17 22 20 18 20 12C20 6 17 2 12 2Z' fill='none' stroke='white' stroke-width='2' opacity='0.3'/%3E%3Cpath d='M4 12H20' stroke='white' stroke-width='1' stroke-dasharray='2,2' opacity='0.3'/%3E%3C/svg%3E")`,
      backgroundSize: '50px 50px',
      opacity: 0.2
    }
  },
  konijnen: {
    label: 'Konijnen',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='15' r='6' fill='white' opacity='0.3'/%3E%3Cpath d='M8 15L7 5L11 9' fill='white' opacity='0.3'/%3E%3Cpath d='M16 15L17 5L13 9' fill='white' opacity='0.3'/%3E%3C/svg%3E")`,
      backgroundSize: '60px 60px',
      opacity: 0.2
    }
  },
  beren: {
    label: 'Beren',
    style: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='14' r='8' fill='white' opacity='0.3'/%3E%3Ccircle cx='5' cy='6' r='3' fill='white' opacity='0.3'/%3E%3Ccircle cx='19' cy='6' r='3' fill='white' opacity='0.3'/%3E%3C/svg%3E")`,
      backgroundSize: '50px 50px',
      opacity: 0.2
    }
  },
  lego: {
    label: 'Lego',
    style: {
      backgroundImage: 'radial-gradient(rgba(0,0,0,0.2) 15%, transparent 16%)',
      backgroundSize: '40px 40px',
      opacity: 0.15
    } 
  }
};

export const CELEBRATIONS: Record<CelebrationKey, { label: string }> = {
  geen: { label: 'Geen' },
  confetti: { label: 'Confetti' },
  vuurwerk: { label: 'Vuurwerk' },
};

export const ALARM_SOUNDS: Record<AlarmSoundKey, { label: string }> = {
    digital: { label: 'Digitaal' },
    bell: { label: 'Bel' },
    wood: { label: 'Hout' },
};

export const MODE_LABELS: Record<TimerMode, string> = {
  focus: 'Focus',
  shortBreak: 'Korte Pauze',
  longBreak: 'Lange Pauze',
};