// src/components/TaskSummary.tsx
import { Task } from '@/types/task';

interface TaskSummaryProps {
  tasks: Task[];
}

export default function TaskSummary({ tasks }: TaskSummaryProps) {
  const completedTasks = tasks.filter(task => task.completed);
  const totalTasks = tasks.length;

  if (totalTasks === 0) {
    return (
      <div className="text-center py-12">
        {/* Empty */}
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center mb-6">
      <div className="text-primary-blue font-semibold">
        Tasks <span className="bg-primary-gray-200 text-white px-2 py-1 rounded-full text-sm ml-2">
          {totalTasks}
        </span>
      </div>
      <div className="text-purple-400 font-semibold">
        Completed <span className="bg-primary-gray-200 text-white px-2 py-1 rounded-full text-sm ml-2">
          {completedTasks.length} of {totalTasks}
        </span>
      </div>
    </div>
  );
}