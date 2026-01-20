
import React from 'react';
import { AISuggestion } from '../types';
import { PRIORITY_COLORS, TAG_COLORS } from '../constants';

interface AISuggestionsDrawerProps {
  suggestions: AISuggestion[];
  onAdd: (suggestion: AISuggestion) => void;
  onClose: () => void;
  isOpen: boolean;
}

const AISuggestionsDrawer: React.FC<AISuggestionsDrawerProps> = ({ suggestions, onAdd, onClose, isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 flex items-center">
              <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              AI Smart Suggestions
            </h2>
            <p className="text-sm text-slate-500">Based on your project context</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 kanban-scrollbar">
          {suggestions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-indigo-300 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-slate-900 font-medium">Brewing ideas...</h3>
              <p className="text-slate-500 text-sm mt-1">Our AI is analyzing your current tasks to find what's next.</p>
            </div>
          ) : (
            suggestions.map((suggestion, idx) => (
              <div key={idx} className="group p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-200 hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-2">
                   <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${PRIORITY_COLORS[suggestion.priority]}`}>
                    {suggestion.priority}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800 mb-1">{suggestion.title}</h4>
                <p className="text-xs text-slate-500 mb-3 leading-relaxed">{suggestion.description}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {suggestion.tags.map(tag => (
                    <span 
                      key={tag} 
                      className={`text-[10px] font-medium px-2 py-0.5 rounded border ${TAG_COLORS[tag] || 'bg-slate-50 text-slate-600 border-slate-100'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button 
                  onClick={() => onAdd(suggestion)}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
                >
                  Add to Backlog
                </button>
              </div>
            ))
          )}
        </div>
        
        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 text-center">
            Suggestions are generated using Gemini Flash. 
            Review before adding to your board.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AISuggestionsDrawer;
