// src/app/create/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { TaskColor } from '@/types/task';
import { taskApi } from '@/lib/api';
import ColorPicker from '@/components/ColorPicker';

export default function CreateTaskPage() {
  const [title, setTitle] = useState('');
  const [color, setColor] = useState<TaskColor>('blue');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Please enter a task title');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await taskApi.createTask({
        title: title.trim(),
        color,
      });
      router.push('/');
    } catch (err) {
      console.error('Failed to create task:', err);
      setError('Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.push('/');
  };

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
        <h1 className="text-xl font-semibold">New Task</h1>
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
          disabled={loading || !title.trim()}
          className="w-full bg-primary-blue hover:bg-blue-600 disabled:bg-primary-gray-200 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
        >
          {loading ? 'Creating...' : 'Create Task'}
        </button>
      </form>
    </div>
  );
}