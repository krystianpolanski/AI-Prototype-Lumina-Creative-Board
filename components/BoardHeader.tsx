
import React from 'react';

interface BoardHeaderProps {
  onSuggest: () => void;
  isSuggesting: boolean;
  projectName: string;
  onAddTask: () => void;
  isMedieval: boolean;
  onToggleMedieval: () => void;
}

const BoardHeader: React.FC<BoardHeaderProps> = ({ 
  onSuggest, 
  isSuggesting, 
  projectName, 
  onAddTask,
  isMedieval,
  onToggleMedieval
}) => {
  return (
    <header className={`relative flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 sticky top-0 z-30 min-h-[80px] border-b transition-colors duration-500 ${isMedieval ? 'bg-[#2a1e16] border-[#3d2b1f]' : 'bg-white border-slate-200'}`}>
      <div className="flex items-center">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm transition-colors duration-500 ${isMedieval ? 'bg-[#8b4513] border-2 border-[#5d2e0c]' : 'bg-indigo-600'}`}>
          {isMedieval ? '⚔️' : 'K'}
        </div>
        <div className="ml-4">
          <h1 className={`text-xl font-bold leading-tight transition-colors duration-500 ${isMedieval ? 'text-[#e6ccb2] font-dragon' : 'text-slate-900'}`}>{projectName}</h1>
          <p className={`text-xs font-medium transition-colors duration-500 ${isMedieval ? 'text-[#b08968]' : 'text-slate-500'}`}>
            {isMedieval ? 'Platoon of 8 Heroes' : 'Design Team • 8 Members'}
          </p>
        </div>
      </div>

      {/* Middle Logotype Image */}
      <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center pointer-events-none select-none">
        <div className="flex flex-col items-center group">
          <div className="flex items-center gap-3 mb-[-6px]">
            <div className={`h-[1px] w-8 bg-gradient-to-r from-transparent to-transparent transition-colors duration-500 ${isMedieval ? 'via-[#b08968]' : 'via-slate-300'}`}></div>
            <span className={`font-dragon text-[10px] uppercase tracking-[0.4em] font-bold transition-colors duration-500 ${isMedieval ? 'text-[#e6ccb2]' : 'text-slate-400'}`}>Your Daily</span>
            <div className={`h-[1px] w-8 bg-gradient-to-r from-transparent to-transparent transition-colors duration-500 ${isMedieval ? 'via-[#b08968]' : 'via-slate-300'}`}></div>
          </div>
          
          <div className="relative">
            <div className={`font-dragon text-4xl tracking-[0.08em] drop-shadow-sm flex items-baseline transition-colors duration-500 ${isMedieval ? 'text-[#ffb347]' : 'text-slate-800'}`}>
              <span className="text-5xl -mr-1">Q</span>UESTS
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 mt-4 sm:mt-0">
        {/* Medieval Toggle */}
        <div className="flex items-center bg-slate-100 rounded-full p-1 mr-2 border border-slate-200 shadow-inner group transition-colors duration-500" style={{backgroundColor: isMedieval ? '#3d2b1f' : '#f1f5f9', borderColor: isMedieval ? '#5d2e0c' : '#e2e8f0'}}>
          <button 
            onClick={onToggleMedieval}
            className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${!isMedieval ? 'bg-white shadow-md text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-300'}`}
            title="Modern Mode"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>
          <button 
            onClick={onToggleMedieval}
            className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${isMedieval ? 'bg-[#8b4513] shadow-md text-[#ffb347] scale-110' : 'text-slate-400 hover:text-slate-500'}`}
            title="Medieval Mode"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 10V5h2v5h5v2h-5v5H9v-5H4v-2h5z" />
            </svg>
          </button>
        </div>

        <button 
          onClick={onSuggest}
          disabled={isSuggesting}
          className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm disabled:opacity-50 ${isMedieval ? 'bg-[#5d2e0c] hover:bg-[#8b4513] text-[#e6ccb2] border border-[#3d2b1f]' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-100'}`}
        >
          {isSuggesting ? (
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )}
          {isMedieval ? 'Arcane Insight' : 'AI Suggestions'}
        </button>
        <button 
          onClick={onAddTask}
          className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm ${isMedieval ? 'bg-[#ffb347] hover:bg-[#ffa020] text-[#2a1e16] border-b-4 border-[#8b4513]' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          {isMedieval ? 'Post Quest' : 'Add Task'}
        </button>
      </div>
    </header>
  );
};

export default BoardHeader;
