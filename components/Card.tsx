
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Task } from '../types';
import { PRIORITY_COLORS, TAG_COLORS } from '../constants';

interface CardProps {
  task: Task;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDelete: (taskId: string) => void;
  onDuplicate: (taskId: string) => void;
  onEdit: (task: Task) => void;
  isMedieval?: boolean;
}

const Card: React.FC<CardProps> = ({ task, onDragStart, onDelete, onDuplicate, onEdit, isMedieval = false }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Random rotation for the "pinned paper" effect
  const rotation = useMemo(() => {
    return isMedieval ? (Math.random() * 3 - 1.5).toFixed(1) : 0;
  }, [isMedieval]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const medievalPriorityColors = {
    low: 'bg-emerald-800 text-emerald-100 border-[#064e3b]',
    medium: 'bg-amber-800 text-amber-100 border-[#78350f]',
    high: 'bg-rose-900 text-rose-100 border-[#4c0519]',
  };

  return (
    <div 
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`card-drag group p-4 transition-all relative medieval-transition ${
        isMedieval 
          ? 'parchment-texture border-none m-2' 
          : 'bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 active:scale-[0.98]'
      }`}
    >
      {/* Pin/Tack for Medieval Mode */}
      {isMedieval && (
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 rounded-full shadow-lg z-10 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full opacity-50"></div>
        </div>
      )}

      <div className="flex justify-between items-start mb-2">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border transition-colors duration-500 ${
          isMedieval 
            ? medievalPriorityColors[task.priority] + ' shadow-inner font-dragon' 
            : PRIORITY_COLORS[task.priority] + ' border-transparent'
        }`}>
          {task.priority}
        </span>
        
        <div className="relative" ref={menuRef}>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className={`transition-colors p-1 ${isMedieval ? 'text-[#8b4513] hover:text-[#5d2e0c]' : 'text-slate-400 hover:text-indigo-600'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
          </button>

          {showMenu && (
            <div className={`absolute right-0 mt-1 w-32 rounded-lg shadow-xl border py-1 z-40 animate-in fade-in slide-in-from-top-1 duration-100 ${isMedieval ? 'bg-[#fdf5e6] border-[#b08968]' : 'bg-white border-slate-100'}`}>
              <button 
                onClick={() => { onEdit(task); setShowMenu(false); }}
                className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors ${isMedieval ? 'text-[#5d2e0c] hover:bg-[#e6ccb2]' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                Edit
              </button>
              <button 
                onClick={() => { onDuplicate(task.id); setShowMenu(false); }}
                className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors ${isMedieval ? 'text-[#5d2e0c] hover:bg-[#e6ccb2]' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                Duplicate
              </button>
              <div className={`h-px my-1 ${isMedieval ? 'bg-[#b08968]' : 'bg-slate-100'}`}></div>
              <button 
                onClick={() => { onDelete(task.id); setShowMenu(false); }}
                className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors ${isMedieval ? 'text-rose-800 hover:bg-rose-100' : 'text-rose-600 hover:bg-rose-50'}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                Exile
              </button>
            </div>
          )}
        </div>
      </div>
      
      <h3 className={`text-sm font-semibold mb-1 leading-tight transition-colors duration-500 ${isMedieval ? 'text-[#2a1e16] font-dragon' : 'text-slate-800'}`}>{task.title}</h3>
      <p className={`text-xs line-clamp-2 mb-3 leading-relaxed transition-colors duration-500 ${isMedieval ? 'text-[#5d2e0c] italic' : 'text-slate-500'}`}>{task.description}</p>
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        {task.tags.map(tag => (
          <span 
            key={tag} 
            className={`text-[10px] font-medium px-2 py-0.5 rounded border transition-colors duration-500 ${
              isMedieval 
                ? 'bg-transparent text-[#8b4513] border-[#b08968] font-dragon' 
                : TAG_COLORS[tag] || 'bg-slate-50 text-slate-600 border-slate-100'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className={`flex items-center justify-between pt-3 border-t transition-colors duration-500 ${isMedieval ? 'border-[#b08968]/30' : 'border-slate-100'}`}>
        <div className="flex -space-x-1.5">
          {task.assignee ? (
            <img 
              src={task.assignee.avatar} 
              alt={task.assignee.name}
              className={`w-6 h-6 rounded-full border-2 transition-colors duration-500 ${isMedieval ? 'border-[#8b4513]' : 'border-white'}`}
            />
          ) : (
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] transition-colors duration-500 ${isMedieval ? 'bg-[#e6ccb2] border-[#8b4513] text-[#8b4513]' : 'bg-slate-100 border-white text-slate-400'}`}>
              ⚔️
            </div>
          )}
        </div>
        <div className={`flex items-center text-[10px] font-medium transition-colors duration-500 ${isMedieval ? 'text-[#8b4513]' : 'text-slate-400'}`}>
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {isMedieval ? 'AD 1424' : 'Oct 24'}
        </div>
      </div>
    </div>
  );
};

export default Card;
