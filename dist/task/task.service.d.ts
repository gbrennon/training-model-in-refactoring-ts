import { Task } from './task.entity';
export declare class TaskService {
    private readTasksFile;
    private writeTasksFile;
    getAllTasks(): Promise<Task[]>;
    getTaskById(id: string): Promise<Task>;
    createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Task>;
    updateTask(id: string, taskData: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Task>;
    deleteTask(id: string): Promise<void>;
}
