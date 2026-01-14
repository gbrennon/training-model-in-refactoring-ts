import { Task } from '../task.entity';

export interface TaskRepository {
  createTask(createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>;
  getAllTasks(): Promise<Task[]>;
  getTaskById(id: string): Promise<Task | null>;
  updateTask(id: string, updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null>;
  deleteTask(id: string): Promise<boolean>;
}
