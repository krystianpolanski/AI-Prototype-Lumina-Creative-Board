
import React, { useState, useCallback, useRef } from 'react';
import { Column as ColumnType, Task, AISuggestion, ProjectContext } from './types';
import { INITIAL_DATA } from './constants';
import { getTaskSuggestions } from './services/gemini';
import BoardHeader from './components/BoardHeader';
import Column from './components/Column';
import AISuggestionsDrawer from './components/AISuggestionsDrawer';
import CreateTaskModal from './components/CreateTaskModal';
import ConfirmationModal from './components/ConfirmationModal';
import Toast from './components/Toast';

const UNDO_DURATION = 10000;

const App: React.FC = () => {
  const [columns, setColumns] = useState<ColumnType[]>(INITIAL_DATA);
  const [projectContext] = useState<ProjectContext>({
    name: "Krystian Polanski Quest Board",
    description: "Organize and track your creative quests with AI-powered assistance."
  });
  
  // Theme state
  const [isMedievalMode, setIsMedievalMode] = useState(false);
  
  // Modal states
  const [isAISuggesting, setIsAISuggesting] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [preselectedColumnId, setPreselectedColumnId] = useState<string>('backlog');
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  
  // Confirmation Modal state
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; taskId: string; taskName: string }>({
    isOpen: false,
    taskId: '',
    taskName: ''
  });

  // Undo / Toast state
  const [toastVisible, setToastVisible] = useState(false);
  const [lastInvisibleTaskId, setLastInvisibleTaskId] = useState<string | null>(null);
  const toastTimeoutRef = useRef<any>(null);
  
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>([]);

  const toggleMedievalMode = () => setIsMedievalMode(!isMedievalMode);

  // Drag and Drop Logic
  const onDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const onDrop = (e: React.DragEvent, targetColumnId: string) => {
    const taskId = e.dataTransfer.getData('taskId');
    
    // Find task and its source column
    let sourceColumn: ColumnType | undefined;
    let targetColumn: ColumnType | undefined;
    let taskToMove: Task | undefined;

    const newColumns = columns.map(col => {
      if (col.tasks.find(t => t.id === taskId)) {
        sourceColumn = col;
      }
      if (col.id === targetColumnId) {
        targetColumn = col;
      }
      return { ...col, tasks: [...col.tasks] };
    });

    if (sourceColumn && targetColumn && sourceColumn.id !== targetColumn.id) {
      taskToMove = sourceColumn.tasks.find(t => t.id === taskId);
      if (taskToMove) {
        // Remove from source
        const sourceIdx = newColumns.findIndex(c => c.id === sourceColumn!.id);
        newColumns[sourceIdx].tasks = newColumns[sourceIdx].tasks.filter(t => t.id !== taskId);
        
        // Add to target
        const targetIdx = newColumns.findIndex(c => c.id === targetColumn!.id);
        newColumns[targetIdx].tasks.push(taskToMove);
        
        setColumns(newColumns);
      }
    }
  };

  const handleAISuggest = async () => {
    setIsAISuggesting(true);
    setIsDrawerOpen(true);
    
    // Get current tasks flattened for AI context
    const allCurrentTasks = columns.flatMap(c => c.tasks);
    const suggestions = await getTaskSuggestions(projectContext, allCurrentTasks);
    
    setAiSuggestions(suggestions);
    setIsAISuggesting(false);
  };

  const handleAddSuggestion = (suggestion: AISuggestion) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      ...suggestion
    };

    setColumns(prev => prev.map(col => {
      if (col.id === 'backlog') {
        return { ...col, tasks: [newTask, ...col.tasks] };
      }
      return col;
    }));

    // Remove from suggestions list
    setAiSuggestions(prev => prev.filter(s => s.title !== suggestion.title));
  };

  const handleOpenCreateModal = (columnId: string = 'backlog') => {
    setTaskToEdit(null);
    setPreselectedColumnId(columnId);
    setIsCreateModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    // Find which column this task belongs to
    const column = columns.find(c => c.tasks.some(t => t.id === task.id));
    setTaskToEdit(task);
    setPreselectedColumnId(column?.id || 'backlog');
    setIsCreateModalOpen(true);
  };

  const handleCreateTask = (taskData: Omit<Task, 'id'>, columnId: string, editingId?: string) => {
    if (editingId) {
      // Logic for editing existing task
      setColumns(prev => prev.map(col => {
        // First remove the task from whatever column it's in
        const filteredTasks = col.tasks.filter(t => t.id !== editingId);
        
        // If this is the target column, add the updated task
        if (col.id === columnId) {
          const updatedTask = { id: editingId, ...taskData };
          return { ...col, tasks: [...filteredTasks, updatedTask] };
        }
        
        return { ...col, tasks: filteredTasks };
      }));
    } else {
      // Logic for creating new task
      const newTask: Task = {
        id: Math.random().toString(36).substr(2, 9),
        ...taskData
      };

      setColumns(prev => prev.map(col => {
        if (col.id === columnId) {
          return { ...col, tasks: [...col.tasks, newTask] };
        }
        return col;
      }));
    }
  };

  const handleDuplicateTask = (taskId: string) => {
    const column = columns.find(c => c.tasks.some(t => t.id === taskId));
    const task = column?.tasks.find(t => t.id === taskId);
    
    if (column && task) {
      const duplicatedTask: Task = {
        ...task,
        id: Math.random().toString(36).substr(2, 9),
        title: `${task.title} (Copy)`
      };
      
      setColumns(prev => prev.map(col => {
        if (col.id === column.id) {
          return { ...col, tasks: [...col.tasks, duplicatedTask] };
        }
        return col;
      }));
    }
  };

  const initiateDelete = (taskId: string) => {
    const column = columns.find(c => c.tasks.some(t => t.id === taskId));
    const task = column?.tasks.find(t => t.id === taskId);
    if (task) {
      setDeleteConfirm({
        isOpen: true,
        taskId,
        taskName: task.title
      });
    }
  };

  const finalizeDelete = (taskId: string) => {
    setColumns(prev => prev.map(col => ({
      ...col,
      tasks: col.tasks.filter(t => t.id !== taskId)
    })));
    setToastVisible(false);
    setLastInvisibleTaskId(null);
  };

  const handleDeleteTask = () => {
    const { taskId } = deleteConfirm;
    
    // First, make the task invisible
    setColumns(prev => prev.map(col => ({
      ...col,
      tasks: col.tasks.map(t => t.id === taskId ? { ...t, isVisible: false } : t)
    })));

    setLastInvisibleTaskId(taskId);
    setToastVisible(true);
    
    // Clear any existing timer
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    
    // Set timer to finalize deletion
    toastTimeoutRef.current = setTimeout(() => {
      finalizeDelete(taskId);
    }, UNDO_DURATION);
  };

  const handleUndo = () => {
    if (!lastInvisibleTaskId) return;
    
    const taskId = lastInvisibleTaskId;

    // Make the task visible again
    setColumns(prev => prev.map(col => ({
      ...col,
      tasks: col.tasks.map(t => t.id === taskId ? { ...t, isVisible: true } : t)
    })));

    setToastVisible(false);
    setLastInvisibleTaskId(null);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
  };

  return (
    <div className={`flex flex-col h-screen select-none transition-all duration-500 ${isMedievalMode ? 'wood-board' : 'bg-white'}`}>
      <BoardHeader 
        projectName={projectContext.name} 
        onSuggest={handleAISuggest} 
        isSuggesting={isAISuggesting} 
        onAddTask={() => handleOpenCreateModal()}
        isMedieval={isMedievalMode}
        onToggleMedieval={toggleMedievalMode}
      />
      
      <main className="flex-1 overflow-x-auto overflow-y-hidden kanban-scrollbar flex p-6 gap-6 items-start">
        {columns.map(column => (
          <Column 
            key={column.id} 
            column={column} 
            onDragStart={onDragStart} 
            onDrop={onDrop}
            onAddTask={handleOpenCreateModal}
            onDeleteTask={initiateDelete}
            onDuplicateTask={handleDuplicateTask}
            onEditTask={handleOpenEditModal}
            isMedieval={isMedievalMode}
          />
        ))}
        
        {/* Add Column Placeholder */}
        <button className={`flex items-center justify-center w-80 min-w-[320px] h-12 rounded-xl border-2 border-dashed transition-all text-sm font-medium ${
          isMedievalMode 
            ? 'border-[#8b4513]/30 text-[#8b4513] hover:text-[#ffb347] hover:border-[#ffb347] font-dragon bg-black/5' 
            : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:border-slate-300'
        }`}>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          {isMedievalMode ? 'Erect New Posting' : 'Add Column'}
        </button>
      </main>

      {/* AI Drawer */}
      <AISuggestionsDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)}
        suggestions={aiSuggestions}
        onAdd={handleAddSuggestion}
      />

      {/* Create/Edit Task Modal */}
      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateTask}
        columns={columns.map(c => ({ id: c.id, title: c.title }))}
        initialColumnId={preselectedColumnId}
        taskToEdit={taskToEdit}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ ...deleteConfirm, isOpen: false })}
        onConfirm={handleDeleteTask}
        title={isMedievalMode ? 'Banish Quest' : 'Delete Task'}
        message={isMedievalMode ? `Exile this scroll? It shall be lost to the ages.` : `Delete task ${deleteConfirm.taskName}? This action cannot be undone.`}
        confirmLabel={isMedievalMode ? 'Banish' : 'Delete Task'}
      />

      {/* Toast Undo Notification */}
      <Toast 
        isVisible={toastVisible}
        onUndo={handleUndo}
        onClose={() => {
          if (lastInvisibleTaskId) finalizeDelete(lastInvisibleTaskId);
          setToastVisible(false);
        }}
        duration={UNDO_DURATION}
      />

      {/* Footer / Status Bar */}
      <footer className={`h-8 border-t px-6 flex items-center justify-between shrink-0 transition-colors duration-500 ${isMedievalMode ? 'bg-[#2a1e16] border-[#3d2b1f]' : 'bg-slate-50 border-slate-200'}`}>
        <div className="flex items-center gap-4">
          <span className={`flex items-center text-[10px] transition-colors duration-500 ${isMedievalMode ? 'text-[#ffb347]' : 'text-slate-400'}`}>
            <span className={`w-2 h-2 rounded-full mr-1.5 animate-pulse transition-colors duration-500 ${isMedievalMode ? 'bg-[#ffb347]' : 'bg-green-500'}`}></span>
            {isMedievalMode ? 'Arcane Link Stabilized' : 'AI Assistant Connected'}
          </span>
          <span className={`text-[10px] transition-colors duration-500 ${isMedievalMode ? 'text-[#3d2b1f]' : 'text-slate-300'}`}>|</span>
          <span className={`text-[10px] uppercase tracking-widest font-semibold transition-colors duration-500 ${isMedievalMode ? 'text-[#8b4513]' : 'text-slate-400'}`}>
            {isMedievalMode ? 'YEAR OF OUR LORD 1424' : 'v1.0.4 PROTOTYPE'}
          </span>
        </div>
        <div className={`text-[10px] flex items-center gap-2 transition-colors duration-500 ${isMedievalMode ? 'text-[#8b4513]' : 'text-slate-400'}`}>
           {isMedievalMode ? 'Forged for Creative Guilds' : 'Built for Creative Teams'}
        </div>
      </footer>
    </div>
  );
};

export default App;
