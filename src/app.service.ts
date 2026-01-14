import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'Welcome to the Task Management API!',
      description: 'This is the root endpoint of the Task Management API. Use the endpoints below to manage your tasks.',
      endpoints: {
        tasks: '/tasks',
        taskDetails: '/tasks/:id',
        createTask: '/tasks (POST)',
        updateTask: '/tasks/:id (PUT)',
        deleteTask: '/tasks/:id (DELETE)'
      }
    };
  }
}
