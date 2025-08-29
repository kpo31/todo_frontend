// src/types/task.ts
export interface Task {
    id: number;
    title: string;
    color: string;
    completed: boolean;
    createdAt: string;
    updatedAt: string;
  }
  
  export type TaskColor = 
    | 'red' 
    | 'orange' 
    | 'yellow' 
    | 'green' 
    | 'mint' 
    | 'teal' 
    | 'cyan' 
    | 'blue' 
    | 'indigo' 
    | 'purple' 
    | 'pink' 
    | 'brown';
  
  export const TASK_COLORS: TaskColor[] = [
    'red', 'orange', 'yellow', 'green', 'mint', 'teal',
    'cyan', 'blue', 'indigo', 'purple', 'pink', 'brown'
  ];
  
  export interface CreateTaskData {
    title: string;
    color: TaskColor;
  }
  
  export interface UpdateTaskData {
    title?: string;
    color?: TaskColor;
    completed?: boolean;
  }