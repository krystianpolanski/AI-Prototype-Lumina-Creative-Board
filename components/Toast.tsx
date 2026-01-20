
import React from 'react';

interface ToastProps {
  isVisible: boolean;
  onUndo: () => void;
  onClose: () => void;
  duration?: number; // Added duration prop to synchronize progress bar
}

const Toast: React.FC<ToastProps> = ({ isVisible, onUndo, onClose, duration = 10000 }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-[100px] left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-10 fade-in duration-500 ease-out">
      <style>{`
        @keyframes toast-progress {
          from { width: 100%; }
          to { width: 0%; }
        }
        .animate-toast-progress {
          animation: toast-progress ${duration}ms linear forwards;
        }
      `}</style>
      
      <div className="relative bg-slate-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-6 border border-slate-800 min-w-[320px] justify-between overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
          <span className="text-sm font-medium text-slate-200">Undo the last operation</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="h-6 w-px bg-slate-700"></div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onUndo();
            }}
            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors text-sm font-bold active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l5 5m-5-5l5-5" />
            </svg>
            Undo
          </button>
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-indigo-500/40 animate-toast-progress" />
      </div>
    </div>
  );
};

export default Toast;
