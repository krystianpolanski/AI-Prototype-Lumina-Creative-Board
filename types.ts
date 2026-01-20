
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  tags: string[];
  isVisible?: boolean; // New property for soft-delete/undo behavior
  assignee?: {
    name: string;
    avatar: string;
  };
}

export interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

export interface ProjectContext {
  name: string;
  description: string;
}

export interface AISuggestion {
  title: string;
  description: string;
  priority: Priority;
  tags: string[];
}
