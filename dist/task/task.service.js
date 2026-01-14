"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const uuid_1 = require("uuid");
const path = __importStar(require("path"));
const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'tasks.json');
let TaskService = class TaskService {
    async readTasksFile() {
        try {
            const data = await fs_1.promises.readFile(DATA_FILE_PATH, 'utf-8');
            return JSON.parse(data);
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                return [];
            }
            throw error;
        }
    }
    async writeTasksFile(tasks) {
        await fs_1.promises.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true });
        await fs_1.promises.writeFile(DATA_FILE_PATH, JSON.stringify(tasks, null, 2));
    }
    async getAllTasks() {
        return this.readTasksFile();
    }
    async getTaskById(id) {
        const tasks = await this.readTasksFile();
        const task = tasks.find(task => task.id === id);
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID "${id}" not found`);
        }
        return task;
    }
    async createTask(taskData) {
        const tasks = await this.readTasksFile();
        const newTask = {
            id: (0, uuid_1.v4)(),
            title: taskData.title,
            description: taskData.description || '',
            status: 'todo',
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        tasks.push(newTask);
        await this.writeTasksFile(tasks);
        return newTask;
    }
    async updateTask(id, taskData) {
        const tasks = await this.readTasksFile();
        const taskIndex = tasks.findIndex(task => task.id === id);
        if (taskIndex === -1) {
            throw new common_1.NotFoundException(`Task with ID "${id}" not found`);
        }
        const updatedTask = {
            ...tasks[taskIndex],
            ...taskData,
            updatedAt: new Date(),
        };
        tasks[taskIndex] = updatedTask;
        await this.writeTasksFile(tasks);
        return updatedTask;
    }
    async deleteTask(id) {
        const tasks = await this.readTasksFile();
        const initialLength = tasks.length;
        const filteredTasks = tasks.filter(task => task.id !== id);
        if (filteredTasks.length === initialLength) {
            throw new common_1.NotFoundException(`Task with ID "${id}" not found`);
        }
        await this.writeTasksFile(filteredTasks);
    }
};
exports.TaskService = TaskService;
exports.TaskService = TaskService = __decorate([
    (0, common_1.Injectable)()
], TaskService);
//# sourceMappingURL=task.service.js.map