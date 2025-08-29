// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { Task } from '@/types/task';
import { taskApi } from '@/lib/api';
import TaskCard from '@/components/TaskCard';
import TaskSummary from '@/components/TaskSummary';

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const fetchedTasks = await taskApi.getAllTasks();
      setTasks(fetchedTasks);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (id: number, completed: boolean) => {
    try {
      await taskApi.updateTask(id, { completed });
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, completed } : task
      ));
    } catch (err) {
      console.error('Failed to update task:', err);
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await taskApi.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
      setError('Failed to delete task');
    }
  };

  const handleEditTask = (id: number) => {
    router.push(`/edit/${id}`);
  };

  const handleCreateTask = () => {
    router.push('/create');
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-primary-gray-100">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Create Task Button */}
      <div className="flex justify-center">
        <button
          onClick={handleCreateTask}
          className="bg-primary-blue hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition-colors"
        >
          <Plus size={20} />
          Create Task
        </button>
      </div>

      {/* Task Summary */}
      <TaskSummary tasks={tasks} />

      {/* Error Message */}
      {error && (
        <div className="bg-red-900 text-red-300 p-3 rounded-lg text-center">
          {error}
        </div>
      )}

      {/* Task List */}
      {tasks.length > 0 ? (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onEdit={handleEditTask}
            />
          ))}
        </div>
      ) : (
        !loading && (
          <div className="text-center py-12">
            <p className="text-primary-gray-100 text-lg mb-2">
              You don't have any tasks registered yet.
            </p>
            <p className="text-primary-gray-100">
              Create tasks and organize your to-do items.
            </p>
          </div>
        )
      )}
    </div>
  );
}