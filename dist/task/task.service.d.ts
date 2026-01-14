import type { TaskRepository } from './persistence/task-repository.interface';
import { Task } from './task.entity';
export declare class TaskService {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    createTask(createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>;
    getAllTasks(): Promise<Task[]>;
    getTaskById(id: string): Promise<Task | null>;
    updateTask(id: string, updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null>;
    deleteTask(id: string): Promise<boolean>;
}
