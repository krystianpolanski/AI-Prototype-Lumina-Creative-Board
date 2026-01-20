
import React from 'react';
import { Column } from './types';

export const INITIAL_DATA: Column[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    tasks: [
      {
        id: '1',
        title: 'User Interview Analysis',
        description: 'Synthesize feedback from the latest round of usability testing.',
        priority: 'medium',
        tags: ['Research', 'UX'],
        assignee: { name: 'Sarah L.', avatar: 'https://picsum.photos/32/32?random=1' }
      },
      {
        id: '2',
        title: 'Brand Palette Refinement',
        description: 'Adjust the primary blue to be more accessible on dark backgrounds.',
        priority: 'high',
        tags: ['Design', 'Brand'],
      }
    ]
  },
  {
    id: 'todo',
    title: 'To Do',
    tasks: [
      {
        id: '3',
        title: 'Landing Page Hero Section',
        description: 'Finalize the layout for the responsive hero banner.',
        priority: 'high',
        tags: ['Design', 'Web'],
        assignee: { name: 'Alex K.', avatar: 'https://picsum.photos/32/32?random=2' }
      }
    ]
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    tasks: [
      {
        id: '4',
        title: 'Icon System Expansion',
        description: 'Draft 15 new UI icons for the mobile navigation.',
        priority: 'low',
        tags: ['Icons', 'Design System'],
      }
    ]
  },
  {
    id: 'done',
    title: 'Done',
    tasks: [
      {
        id: '5',
        title: 'Client Review Meeting',
        description: 'Present the initial wireframes to the stakeholders.',
        priority: 'medium',
        tags: ['Meeting'],
      }
    ]
  }
];

export const PRIORITY_COLORS = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700',
};

export const TAG_COLORS: Record<string, string> = {
  Research: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  UX: 'bg-purple-50 text-purple-600 border-purple-100',
  Design: 'bg-pink-50 text-pink-600 border-pink-100',
  Brand: 'bg-blue-50 text-blue-600 border-blue-100',
  Web: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  Icons: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  'Design System': 'bg-violet-50 text-violet-600 border-violet-100',
  Meeting: 'bg-slate-50 text-slate-600 border-slate-100',
};
