import { TaskService } from './task.service';
import { Task } from './task.entity';
export declare class TaskController {
    private readonly taskService;
    constructor(taskService: TaskService);
    create(createTaskDto: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>;
    findAll(): Promise<Task[]>;
    findOne(id: string): Promise<Task | null>;
    update(id: string, updateTaskDto: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<Task | null>;
    remove(id: string): Promise<boolean>;
}
