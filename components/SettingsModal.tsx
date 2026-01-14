import React from 'react';
import { X, Volume2, VolumeX, Sparkles, Moon, Sun } from 'lucide-react';
import { Settings, ThemeKey, PatternKey, CelebrationKey, AlarmSoundKey } from '../types';
import { THEMES, PATTERNS, CELEBRATIONS, ALARM_SOUNDS } from '../constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (newSettings: Settings) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  const handleTimeChange = (key: keyof Settings, value: string) => {
    const num = parseInt(value);
    if (!isNaN(num) && num > 0) {
      onUpdateSettings({ ...settings, [key]: num });
    }
  };

  const toggleBool = (key: keyof Settings) => {
    onUpdateSettings({ ...settings, [key]: !settings[key] });
  };

  // Define pairs: [Strong, Pastel]
  const THEME_PAIRS: [ThemeKey, ThemeKey][] = [
    ['tomaat', 'roze'],
    ['oceaan', 'hemel'],
    ['bos', 'munt'],
    ['nacht', 'grijs'],
    ['bes', 'lavendel'],
    ['oranje', 'perzik'],
    ['goud', 'geel'],
  ];

  const renderThemeSelector = (settingKey: 'theme' | 'breakTheme') => (
      <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
        {THEME_PAIRS.map(([strong, pastel]) => (
            <div key={strong} className="flex flex-col gap-2">
                {/* Strong Color */}
                <button
                    onClick={() => onUpdateSettings({ ...settings, [settingKey]: strong })}
                    className={`w-10 h-10 rounded-lg transition-transform hover:scale-105 shadow-sm ${THEMES[strong].bg} ${settings[settingKey] === strong ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                    title={THEMES[strong].label}
                />
                {/* Pastel Color */}
                 <button
                    onClick={() => onUpdateSettings({ ...settings, [settingKey]: pastel })}
                    className={`w-10 h-10 rounded-lg transition-transform hover:scale-105 shadow-sm ${THEMES[pastel].bg} ${settings[settingKey] === pastel ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                    title={THEMES[pastel].label}
                />
            </div>
        ))}
      </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl relative z-10 overflow-hidden text-gray-700 animate-scale-in">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-500 uppercase tracking-widest">Instellingen</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* Auto Dark Mode */}
          <section className="space-y-3">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-700 font-bold uppercase tracking-wider text-xs">
                    <Moon size={14} /> Auto Dark Mode
                </div>
                <button 
                    onClick={() => toggleBool('autoDarkMode')}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.autoDarkMode ? 'bg-gray-800' : 'bg-gray-300'}`}
                >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.autoDarkMode ? 'translate-x-6' : ''}`}></div>
                </button>
             </div>
             
             {settings.autoDarkMode && (
                 <div className="bg-gray-100 p-4 rounded-lg">
                    <label className="flex justify-between text-sm font-semibold text-gray-600 mb-2">
                        <span>Dimmen na (inactiviteit)</span>
                        <span>{settings.autoDarkModeDelay} sec</span>
                    </label>
                    <input 
                        type="range" min="3" max="60" step="1"
                        value={settings.autoDarkModeDelay} 
                        onChange={(e) => onUpdateSettings({...settings, autoDarkModeDelay: parseInt(e.target.value)})}
                        className="w-full accent-gray-800 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                        Het scherm wordt donkerder tijdens het werken als je de muis niet beweegt.
                    </p>
                 </div>
             )}
          </section>

          <hr className="border-gray-100" />

          {/* Timer Section */}
          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Timer (minuten)</h3>
            <div className="flex gap-4">
              <div className="w-1/3">
                <label className="block text-sm font-semibold text-gray-600 mb-1">Focus</label>
                <input
                  type="number"
                  value={settings.focusTime}
                  onChange={(e) => handleTimeChange('focusTime', e.target.value)}
                  className="w-full bg-gray-100 rounded-lg p-3 text-gray-700 font-bold outline-none focus:ring-2 focus:ring-gray-300"
                />
              </div>
              <div className="w-1/3">
                <label className="block text-sm font-semibold text-gray-600 mb-1">Korte Pauze</label>
                <input
                  type="number"
                  value={settings.shortBreakTime}
                  onChange={(e) => handleTimeChange('shortBreakTime', e.target.value)}
                  className="w-full bg-gray-100 rounded-lg p-3 text-gray-700 font-bold outline-none focus:ring-2 focus:ring-gray-300"
                />
              </div>
              <div className="w-1/3">
                <label className="block text-sm font-semibold text-gray-600 mb-1">Lange Pauze</label>
                <input
                  type="number"
                  value={settings.longBreakTime}
                  onChange={(e) => handleTimeChange('longBreakTime', e.target.value)}
                  className="w-full bg-gray-100 rounded-lg p-3 text-gray-700 font-bold outline-none focus:ring-2 focus:ring-gray-300"
                />
              </div>
            </div>
          </section>

          {/* Sound Section */}
          <section className="space-y-4">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Geluid</h3>
             
             {/* General Toggle */}
             <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700">Geluid Aan/Uit</span>
               <button 
                onClick={() => toggleBool('soundEnabled')}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.soundEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.soundEnabled ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>

            {settings.soundEnabled && (
                <>
                {/* Alarm Type */}
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Alarm Geluid</label>
                    <div className="flex gap-2">
                        {(Object.keys(ALARM_SOUNDS) as AlarmSoundKey[]).map(key => (
                             <button
                                key={key}
                                onClick={() => onUpdateSettings({...settings, alarmSound: key})}
                                className={`px-3 py-1 rounded text-sm font-bold border ${settings.alarmSound === key ? 'bg-gray-100 border-gray-400' : 'border-gray-200'}`}
                             >
                                 {ALARM_SOUNDS[key].label}
                             </button>
                        ))}
                    </div>
                </div>

                {/* Alarm Volume */}
                <div>
                     <label className="flex justify-between text-sm font-semibold text-gray-600 mb-1">
                        <span>Alarm Volume</span>
                        <span>{settings.alarmVolume}%</span>
                     </label>
                     <input 
                        type="range" min="0" max="100" 
                        value={settings.alarmVolume} 
                        onChange={(e) => onUpdateSettings({...settings, alarmVolume: parseInt(e.target.value)})}
                        className="w-full accent-gray-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                     />
                </div>

                {/* Ticking */}
                <div className="flex items-center justify-between mt-4">
                  <span className="font-semibold text-gray-700">Tikken (laatste 10s)</span>
                  <button 
                    onClick={() => toggleBool('tickingEnabled')}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.tickingEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.tickingEnabled ? 'translate-x-6' : ''}`}></div>
                  </button>
                </div>
                
                {settings.tickingEnabled && (
                    <div>
                        <label className="flex justify-between text-sm font-semibold text-gray-600 mb-1">
                            <span>Tik Volume</span>
                            <span>{settings.tickingVolume}%</span>
                        </label>
                        <input 
                            type="range" min="0" max="100" 
                            value={settings.tickingVolume} 
                            onChange={(e) => onUpdateSettings({...settings, tickingVolume: parseInt(e.target.value)})}
                            className="w-full accent-gray-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>
                )}
                </>
            )}
          </section>

          {/* Theme Section */}
          <section>
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Thema's</h3>
             
             <div className="mb-4">
               <label className="block text-sm font-semibold text-gray-600 mb-2">Focus Kleur</label>
               {renderThemeSelector('theme')}
             </div>

             <div>
               <label className="block text-sm font-semibold text-gray-600 mb-2">Pauze Kleur</label>
               {renderThemeSelector('breakTheme')}
             </div>
          </section>

          {/* Pattern Section */}
          <section>
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Design Patroon</h3>
             <div className="grid grid-cols-5 gap-2">
               {(Object.keys(PATTERNS) as PatternKey[]).map((pKey) => (
                 <button
                  key={pKey}
                  onClick={() => onUpdateSettings({...settings, pattern: pKey})}
                  className={`h-10 rounded-lg overflow-hidden border border-gray-600 relative transition-transform hover:scale-105 bg-slate-700 ${settings.pattern === pKey ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                  title={PATTERNS[pKey].label}
                 >
                   <div className="absolute inset-0" style={PATTERNS[pKey].style as React.CSSProperties}></div>
                 </button>
               ))}
             </div>
          </section>

          {/* Celebration Section */}
          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
               Viering <Sparkles size={12} />
            </h3>
            <div className="flex gap-2">
               {(Object.keys(CELEBRATIONS) as CelebrationKey[]).map((cKey) => (
                 <button
                  key={cKey}
                  onClick={() => onUpdateSettings({...settings, celebration: cKey})}
                  className={`px-3 py-2 rounded-lg text-sm font-bold border transition-colors ${settings.celebration === cKey ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
                 >
                   {CELEBRATIONS[cKey].label}
                 </button>
               ))}
            </div>
          </section>
          
           {/* Toggles */}
          <section className="space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Automatisering</h3>
            
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700">Auto-start Pauzes</span>
              <button 
                onClick={() => toggleBool('autoStartBreaks')}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.autoStartBreaks ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.autoStartBreaks ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700">Auto-start Pomodoro's</span>
               <button 
                onClick={() => toggleBool('autoStartPomodoros')}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.autoStartPomodoros ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.autoStartPomodoros ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>
          </section>

        </div>
        
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
            <button 
              onClick={onClose}
              className="px-6 py-2 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-700 transition-colors"
            >
              Klaar
            </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;