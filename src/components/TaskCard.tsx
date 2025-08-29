// src/components/TaskCard.tsx
'use client';

import { Task } from '@/types/task';
import { Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

export default function TaskCard({ task, onToggleComplete, onDelete, onEdit }: TaskCardProps) {
  const handleToggleComplete = () => {
    onToggleComplete(task.id, !task.completed);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const handleCardClick = () => {
    onEdit(task.id);
  };

  return (
    <div 
      className={`bg-gray-800 rounded-lg p-4 border-l-4 task-color-${task.color} cursor-pointer hover:bg-gray-700 transition-colors`}
      onClick={handleCardClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <button
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
              task.completed 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'border-gray-400 hover:border-blue-500'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleComplete();
            }}
          >
            {task.completed && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
          <span className={`${task.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
            {task.title}
          </span>
        </div>
        <button
          className="text-gray-400 hover:text-red-400 transition-colors p-1"
          onClick={handleDelete}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}