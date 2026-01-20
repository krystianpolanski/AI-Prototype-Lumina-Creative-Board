
import React from 'react';

interface BoardHeaderProps {
  onSuggest: () => void;
  isSuggesting: boolean;
  projectName: string;
  onAddTask: () => void;
}

const BoardHeader: React.FC<BoardHeaderProps> = ({ onSuggest, isSuggesting, projectName, onAddTask }) => {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="flex items-center space-gap-4">
        <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-sm">
          L
        </div>
        <div className="ml-4">
          <h1 className="text-xl font-semibold text-slate-900 leading-tight">{projectName}</h1>
          <p className="text-sm text-slate-500">Design Team • 8 Members</p>
        </div>
      </div>

      <div className="flex items-center space-x-3 mt-4 sm:mt-0">
        <button 
          onClick={onSuggest}
          disabled={isSuggesting}
          className="flex items-center px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium transition-colors border border-indigo-100 shadow-sm disabled:opacity-50"
        >
          {isSuggesting ? (
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-indigo-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )}
          AI Suggestions
        </button>
        <button 
          onClick={onAddTask}
          className="flex items-center px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Task
        </button>
      </div>
    </header>
  );
};

export default BoardHeader;
