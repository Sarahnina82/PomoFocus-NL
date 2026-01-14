import React, { useState } from 'react';
import { CheckCircle2, Circle, MoreVertical, Plus, Trash2, GripVertical, Coffee, Armchair, Briefcase } from 'lucide-react';
import { Task, TaskType, ThemeKey } from '../types';
import { THEMES } from '../constants';

interface TaskListProps {
  tasks: Task[];
  activeTaskId: string | null;
  theme: ThemeKey;
  onAddTask: (title: string, est: number, type: TaskType) => void;
  onDeleteTask: (id: string) => void;
  onToggleTask: (id: string) => void;
  onSelectTask: (id: string, type: TaskType) => void;
  onReorderTasks: (tasks: Task[]) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  activeTaskId,
  theme,
  onAddTask,
  onDeleteTask,
  onToggleTask,
  onSelectTask,
  onReorderTasks
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskEst, setNewTaskEst] = useState(1);
  const [newTaskType, setNewTaskType] = useState<TaskType>('work');
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  
  const currentTheme = THEMES[theme];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle, newTaskEst, newTaskType);
      setNewTaskTitle('');
      setNewTaskEst(1);
      setNewTaskType('work');
      setIsAdding(false);
    }
  };

  const onDragStart = (e: React.DragEvent, id: string) => {
    setDraggedTaskId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id); // Required for Firefox
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedTaskId || draggedTaskId === targetId) return;

    const sourceIndex = tasks.findIndex(t => t.id === draggedTaskId);
    const targetIndex = tasks.findIndex(t => t.id === targetId);

    if (sourceIndex > -1 && targetIndex > -1) {
      const updatedTasks = [...tasks];
      const [movedTask] = updatedTasks.splice(sourceIndex, 1);
      updatedTasks.splice(targetIndex, 0, movedTask);
      onReorderTasks(updatedTasks);
    }
    setDraggedTaskId(null);
  };

  const renderTaskIcon = (type: TaskType, completed: boolean) => {
     // Unified checkmark for completed tasks regardless of type
     if (completed) {
         return <CheckCircle2 size={24} className={currentTheme.button} />;
     }

     if (type === 'shortBreak') return <Coffee size={24} className={currentTheme.button} />;
     if (type === 'longBreak') return <Armchair size={24} className={currentTheme.button} />;
     
     // Work (uncompleted)
     return <Circle size={24} className={currentTheme.button} />;
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4 text-white">
        <h2 className="text-2xl font-bold opacity-90">Taken & Pauzes</h2>
        <div className="bg-white bg-opacity-20 p-2 rounded-lg">
          <MoreVertical size={20} />
        </div>
      </div>

      {/* Active Task Highlight */}
      {activeTaskId && tasks.find(t => t.id === activeTaskId) && (
        <div className="mb-6 text-center text-white">
          <span className="opacity-70 uppercase tracking-widest text-sm font-bold">
            {tasks.find(t => t.id === activeTaskId)?.type === 'work' ? 'Huidige Taak' : 'Geplande Pauze'}
          </span>
          <p className="text-lg font-semibold mt-1">{tasks.find(t => t.id === activeTaskId)?.title}</p>
        </div>
      )}

      {/* List */}
      <div className="space-y-3 mb-6">
        {tasks.map(task => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => onDragStart(e, task.id)}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, task.id)}
            onClick={() => onSelectTask(task.id, task.type)}
            className={`relative group bg-white p-4 rounded-xl shadow-sm cursor-pointer border-l-4 transition-all hover:-translate-y-0.5 ${
               task.completed ? 'opacity-50' : 'opacity-100'
            } ${draggedTaskId === task.id ? 'opacity-40' : ''}`}
            style={{ 
                borderColor: activeTaskId === task.id ? THEMES[theme].progress : 'transparent',
                backgroundColor: task.type !== 'work' ? '#f9fafb' : 'white'
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Grip Handle */}
                <div className="text-gray-300 cursor-grab hover:text-gray-400 active:cursor-grabbing">
                    <GripVertical size={20} />
                </div>

                <button
                  onClick={(e) => { e.stopPropagation(); onToggleTask(task.id); }}
                  className="transition-transform active:scale-95"
                  title="Markeer als voltooid"
                >
                  {renderTaskIcon(task.type, task.completed)}
                </button>
                <span className={`font-semibold text-gray-700 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                  {task.title}
                </span>
              </div>
              <div className="flex items-center gap-4">
                {task.type === 'work' && (
                    <span className="text-gray-400 font-bold text-sm">
                    {task.actPomodoros}/{task.estPomodoros}
                    </span>
                )}
                 <button
                  onClick={(e) => { e.stopPropagation(); onDeleteTask(task.id); }}
                  className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Button / Form */}
      {!isAdding ? (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full py-4 rounded-xl border-2 border-dashed border-white border-opacity-40 bg-black bg-opacity-10 text-white font-bold flex items-center justify-center gap-2 hover:bg-opacity-20 transition-all"
        >
          <Plus size={24} /> Voeg taak of pauze toe
        </button>
      ) : (
        <div className="bg-white rounded-xl p-4 shadow-xl animate-fade-in-up">
          <form onSubmit={handleAdd}>
            
            {/* Type Selectors */}
            <div className="flex gap-2 mb-3">
                <button
                    type="button"
                    onClick={() => setNewTaskType('work')}
                    className={`flex-1 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors ${newTaskType === 'work' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                   <Briefcase size={16} /> Werk
                </button>
                <button
                    type="button"
                    onClick={() => setNewTaskType('shortBreak')}
                    className={`flex-1 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors ${newTaskType === 'shortBreak' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                   <Coffee size={16} /> Kort
                </button>
                <button
                    type="button"
                    onClick={() => setNewTaskType('longBreak')}
                    className={`flex-1 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors ${newTaskType === 'longBreak' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                   <Armchair size={16} /> Lang
                </button>
            </div>

            <input
              autoFocus
              type="text"
              placeholder={newTaskType === 'work' ? "Waar ga je aan werken?" : "Titel van de pauze..."}
              className="w-full text-xl font-semibold text-gray-700 placeholder-gray-400 mb-4 outline-none"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
            
            {newTaskType === 'work' && (
                <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-gray-600 font-bold text-sm">Geschatte Pomodoro's</span>
                    <input
                    type="number"
                    min="1"
                    max="10"
                    value={newTaskEst}
                    onChange={(e) => setNewTaskEst(parseInt(e.target.value))}
                    className="w-16 bg-gray-100 rounded-lg p-2 font-bold text-gray-700 text-center outline-none focus:ring-2 focus:ring-gray-200"
                    />
                </div>
                </div>
            )}
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-6 py-2 text-gray-500 font-bold hover:bg-gray-100 rounded-lg transition-colors"
              >
                Annuleren
              </button>
              <button
                type="submit"
                disabled={!newTaskTitle.trim()}
                className={`px-8 py-2 rounded-lg text-white font-bold shadow-md transition-transform active:scale-95 disabled:opacity-50 ${currentTheme.bg}`}
              >
                Opslaan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TaskList;