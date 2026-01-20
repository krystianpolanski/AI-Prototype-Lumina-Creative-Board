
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
}

const Column: React.FC<ColumnProps> = ({ 
  column, 
  onDragStart, 
  onDrop, 
  onAddTask,
  onDeleteTask,
  onDuplicateTask,
  onEditTask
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
      className={`flex flex-col w-80 min-w-[320px] rounded-2xl bg-slate-50/50 p-3 h-full transition-colors ${isOver ? 'bg-indigo-50/50' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDropLocal}
    >
      <div className="flex items-center justify-between px-2 mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-widest">{column.title}</h2>
          <span className="text-xs font-semibold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
            {visibleTasks.length}
          </span>
        </div>
        <button 
          onClick={() => onAddTask(column.id)}
          className="text-slate-400 hover:text-slate-600 transition-colors p-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto kanban-scrollbar pr-1">
        {visibleTasks.map(task => (
          <Card 
            key={task.id} 
            task={task} 
            onDragStart={onDragStart}
            onDelete={onDeleteTask}
            onDuplicate={onDuplicateTask}
            onEdit={onEditTask}
          />
        ))}
        {visibleTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-slate-200 rounded-xl opacity-50">
            <p className="text-xs text-slate-400 italic">No tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
