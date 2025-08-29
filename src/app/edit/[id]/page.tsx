// src/app/edit/[id]/page.tsx
'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Task, TaskColor } from '@/types/task';
import { taskApi } from '@/lib/api';
import ColorPicker from '@/components/ColorPicker';

interface EditTaskPageProps {
  params: Promise<{ id: string }>;
}

export default function EditTaskPage({ params }: EditTaskPageProps) {
  const [task, setTask] = useState<Task | null>(null);
  const [title, setTitle] = useState('');
  const [color, setColor] = useState<TaskColor>('blue');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  
  // Use React.use() to unwrap the params Promise
  const resolvedParams = use(params);
  const taskId = parseInt(resolvedParams.id);

  // Fetch task data on component mount
  useEffect(() => {
    if (isNaN(taskId)) {
      setError('Invalid task ID');
      setLoading(false);
      return;
    }

    fetchTask();
  }, [taskId]);

  const fetchTask = async () => {
    try {
      const fetchedTask = await taskApi.getTaskById(taskId);
      setTask(fetchedTask);
      setTitle(fetchedTask.title);
      setColor(fetchedTask.color as TaskColor);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch task:', err);
      setError('Task not found');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Please enter a task title');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await taskApi.updateTask(taskId, {
        title: title.trim(),
        color,
      });
      router.push('/');
    } catch (err) {
      console.error('Failed to update task:', err);
      setError('Failed to update task');
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-primary-gray-100">Loading task...</div>
      </div>
    );
  }

  if (error && !task) {
    return (
      <div className="max-w-md mx-auto text-center">
        <div className="bg-red-900 text-red-300 p-4 rounded-lg mb-4">
          {error}
        </div>
        <button
          onClick={handleBack}
          className="text-primary-blue hover:text-blue-400 transition-colors"
        >
          ← Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={handleBack}
          className="text-primary-blue hover:text-blue-400 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold">Edit Task</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title Input */}
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-white">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 bg-primary-gray-300 text-white rounded-lg border border-primary-gray-200 focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue transition-colors"
            placeholder="Ex. Brush your teeth"
            autoFocus
          />
        </div>

        {/* Color Picker */}
        <ColorPicker selectedColor={color} onColorChange={setColor} />

        {/* Error Message */}
        {error && (
          <div className="bg-red-900 text-red-300 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={saving || !title.trim()}
          className="w-full bg-primary-blue hover:bg-blue-600 disabled:bg-primary-gray-200 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}