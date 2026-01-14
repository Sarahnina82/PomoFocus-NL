import React, { useMemo } from 'react';
import { Task, Settings } from '../types';

interface SummaryBarProps {
  tasks: Task[];
  settings: Settings;
  timeLeft: number;
}

const SummaryBar: React.FC<SummaryBarProps> = ({ tasks, settings, timeLeft }) => {
  
  const stats = useMemo(() => {
    // Filter uncompleted tasks
    const activeTasks = tasks.filter(t => !t.completed);
    
    // Stats for Work Tasks only (for the count display)
    const workTasks = tasks.filter(t => t.type === 'work');
    const totalEstAll = workTasks.reduce((acc, t) => acc + t.estPomodoros, 0);
    const totalActAll = workTasks.reduce((acc, t) => acc + t.actPomodoros, 0);
    
    // Logic for "Time Remaining"
    
    // 1. Work Minutes: (Est - Act) * FocusTime
    const remainingWorkPomos = activeTasks
        .filter(t => t.type === 'work')
        .reduce((acc, t) => acc + Math.max(0, t.estPomodoros - t.actPomodoros), 0);
    
    const workMinutes = remainingWorkPomos * settings.focusTime;

    // 2. Explicit Breaks: If user added "Short Break" or "Long Break" tasks that aren't done.
    const explicitBreakMinutes = activeTasks.reduce((acc, t) => {
        if (t.type === 'shortBreak') return acc + settings.shortBreakTime;
        if (t.type === 'longBreak') return acc + settings.longBreakTime;
        return acc;
    }, 0);

    // 3. Implicit Breaks: Standard estimate (between work blocks)
    // We assume 1 short break between work blocks if not explicitly scheduled.
    // However, since the user can now schedule breaks, we should be careful not to double count too much.
    // Simplification: We add implicit breaks only relative to the remaining work blocks, 
    // assuming they are roughly continuous.
    const implicitBreaks = Math.max(0, remainingWorkPomos - 1);
    const implicitBreakMinutes = implicitBreaks * settings.shortBreakTime;

    // 4. Current running timer
    // Note: timeLeft is already in seconds, convert to minutes for adding
    const currentTimerMinutes = Math.floor(timeLeft / 60);
    
    // Total
    const remainingMinutes = currentTimerMinutes + workMinutes + explicitBreakMinutes + implicitBreakMinutes;
    
    const finishDate = new Date(Date.now() + remainingMinutes * 60 * 1000);
    const finishTimeStr = finishDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const hoursRemaining = (remainingMinutes / 60).toFixed(1);

    return { totalEst: totalEstAll, totalAct: totalActAll, finishTimeStr, hoursRemaining };
  }, [tasks, settings, timeLeft]);

  return (
    <div className="w-full bg-white bg-opacity-20 border-t border-white border-opacity-20 backdrop-blur-md p-4 flex items-center justify-center gap-8 text-white mt-8 rounded-xl shadow-lg animate-fade-in-up">
      <div className="text-center">
        <span className="block text-xs opacity-70 font-bold uppercase tracking-wider">Pomo's</span>
        <span className="text-xl font-bold">
          <span className={`${stats.totalAct >= stats.totalEst ? 'text-yellow-300' : 'text-white'}`}>{stats.totalAct}</span> 
          <span className="opacity-60 mx-1">/</span> 
          {stats.totalEst}
        </span>
      </div>
      
      <div className="text-center">
        <span className="block text-xs opacity-70 font-bold uppercase tracking-wider">Klaar om</span>
        <span className="text-xl font-bold text-white">
          {stats.finishTimeStr} 
          <span className="text-sm opacity-60 ml-1 font-normal">({stats.hoursRemaining}u)</span>
        </span>
      </div>
    </div>
  );
};

export default SummaryBar;