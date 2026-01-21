
import React from 'react';
import { Column as ColumnType, Task } from '../types';
import Card from './Card';

interface ColumnProps {
  column: ColumnType;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onAddTask: (columnId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDuplicateTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
  isMedieval?: boolean;
}

const Column: React.FC<ColumnProps> = ({ 
  column, 
  onDragStart, 
  onDrop, 
  onAddTask,
  onDeleteTask,
  onDuplicateTask,
  onEditTask,
  isMedieval = false
}) => {
  const [isOver, setIsOver] = React.useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDropLocal = (e: React.DragEvent) => {
    setIsOver(false);
    onDrop(e, column.id);
  };

  // Only show tasks that are not marked as invisible
  const visibleTasks = column.tasks.filter(t => t.isVisible !== false);

  return (
    <div 
      className={`flex flex-col w-80 min-w-[320px] p-3 h-full transition-all duration-500 medieval-transition ${
        isMedieval 
          ? `bg-black/10 rounded-3xl border border-white/5 mx-1 ${isOver ? 'bg-black/20 scale-[1.01]' : ''}` 
          : `rounded-2xl bg-slate-50/50 ${isOver ? 'bg-indigo-50/50' : ''}`
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDropLocal}
    >
      <div className="flex items-center justify-between px-2 mb-4">
        <div className="flex items-center gap-2">
          <h2 className={`text-xs font-bold uppercase tracking-widest transition-colors duration-500 ${isMedieval ? 'text-[#ffb347] font-dragon' : 'text-slate-700'}`}>{column.title}</h2>
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md transition-all duration-500 ${isMedieval ? 'bg-[#5d2e0c] text-[#ffb347] border border-[#3d2b1f]' : 'bg-slate-200 text-slate-600'}`}>
            {visibleTasks.length}
          </span>
          <button 
            title="Rename Column"
            className={`transition-colors p-1 ${isMedieval ? 'text-[#8b4513] hover:text-[#ffb347]' : 'text-slate-300 hover:text-slate-600'}`}
            onClick={(e) => { e.stopPropagation(); /* Renaming logic */ }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        </div>
        <button 
          onClick={() => onAddTask(column.id)}
          className={`transition-colors p-1 ${isMedieval ? 'text-[#8b4513] hover:text-[#ffb347]' : 'text-slate-300 hover:text-slate-600'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto kanban-scrollbar pr-1 pb-2">
        {visibleTasks.map(task => (
          <Card 
            key={task.id} 
            task={task} 
            onDragStart={onDragStart}
            onDelete={onDeleteTask}
            onDuplicate={onDuplicateTask}
            onEdit={onEditTask}
            isMedieval={isMedieval}
          />
        ))}
        
        {visibleTasks.length === 0 && (
          <div className={`flex flex-col items-center justify-center h-24 border-2 border-dashed rounded-xl transition-all duration-500 ${
            isMedieval 
              ? 'border-[#8b4513]/30 bg-black/5 opacity-50' 
              : 'border-slate-200 opacity-50 bg-white/30'
          }`}>
            <p className={`text-[10px] italic ${isMedieval ? 'text-[#8b4513] font-dragon' : 'text-slate-400'}`}>
              {isMedieval ? 'The message board is bare' : 'Drop quests here'}
            </p>
          </div>
        )}

        <button 
          onClick={() => onAddTask(column.id)}
          className={`w-full mt-2 py-3 border-2 border-dashed rounded-xl text-xs font-semibold flex items-center justify-center gap-2 group transition-all duration-500 ${
            isMedieval 
              ? 'border-[#8b4513]/30 text-[#8b4513] hover:border-[#ffb347] hover:text-[#ffb347] hover:bg-black/10 font-dragon' 
              : 'border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-300 hover:bg-white/80'
          }`}
        >
          <div className={`p-0.5 rounded-full border transition-colors ${isMedieval ? 'border-[#8b4513] group-hover:border-[#ffb347]' : 'border-slate-300 group-hover:border-indigo-400'}`}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          {isMedieval ? 'Post New Scroll' : 'Add Task'}
        </button>
      </div>
    </div>
  );
};

export default Column;
