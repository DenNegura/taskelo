export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'blocked';

export interface Task {
  id: number;             
  user_id: number;        
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: number;       
  due_date?: string | null; 
  created_at: string;
  updated_at: string;
}