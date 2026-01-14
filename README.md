<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

This is a NestJS project that implements a CRUD API for a Task entity using JSON files as the database. The application provides a simple, file-based storage solution without requiring any external database services.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete tasks
- **JSON Database**: Data is stored in JSON files instead of a traditional database
- **REST API**: RESTful endpoints for task management
- **API Documentation**: Home page with API documentation and available endpoints

## Project setup

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## API Endpoints

### Home Page

- **GET** `/` - API documentation and welcome message with available endpoints

### Tasks

- **GET** `/tasks` - Get all tasks
- **GET** `/tasks/:id` - Get a task by ID
- **POST** `/tasks` - Create a new task
- **PUT** `/tasks/:id` - Update a task by ID
- **DELETE** `/tasks/:id` - Delete a task by ID

## Data Storage

The application stores data in JSON files located in the `data` directory. This approach provides a simple, file-based database solution that doesn't require any external database services. The data is stored in `data/tasks.json` and gets automatically created when the application starts.

## Home Page Details

The home page (`/`) provides a JSON response with:
- Welcome message
- API description
- List of available endpoints with their URLs

Example response:
```json
{
  "message": "Welcome to the Task Management API!",
  "description": "This is the root endpoint of the Task Management API. Use the endpoints below to manage your tasks.",
  "endpoints": {
    "tasks": "/tasks",
    "taskDetails": "/tasks/:id",
    "createTask": "/tasks (POST)",
    "updateTask": "/tasks/:id (PUT)",
    "deleteTask": "/tasks/:id (DELETE)"
  }
}
```

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

## Future Improvements Plan (Next Month)

### Goal: Enhance Architecture and Scalability

1. **Database Migration Strategy**
   - Evaluate transitioning from JSON file storage to a proper database (SQLite, PostgreSQL, or MongoDB)
   - Implement data migration scripts to preserve existing data
   - Create database schema and models for better data structure

2. **Authentication and Authorization**
   - Implement JWT-based authentication
   - Add role-based access control (admin, user, guest)
   - Secure API endpoints with proper authorization checks

3. **Testing Enhancement**
   - Implement comprehensive unit tests for all services
   - Add integration tests for API endpoints
   - Set up test coverage reporting and enforce minimum coverage thresholds

4. **Performance Optimization**
   - Implement caching for frequently accessed data
   - Optimize database queries and reduce file I/O operations
   - Add rate limiting to prevent API abuse

5. **Error Handling Improvement**
   - Implement centralized error handling with proper HTTP status codes
   - Add detailed error messages for development environment
   - Create custom error classes for different error types

6. **Documentation Enhancement**
   - Generate OpenAPI/Swagger documentation
   - Create detailed API documentation with examples
   - Implement API versioning for future changes

7. **Deployment Pipeline**
   - Set up CI/CD pipeline for automated testing and deployment
   - Implement environment-specific configurations
   - Add health checks and monitoring capabilities

## Session Summary

### What Was Accomplished in This Session

Based on documentation from `docs/03_HOME_PAGE.md`:

1. **Home Page Implementation**
   - Created a JSON-based home page at the root URL (`/`) providing API documentation and available endpoints
   - Moved the home page from TaskController to AppController to resolve route conflicts
   - Enhanced AppService to return comprehensive API documentation in JSON format

2. **Route Conflict Resolution**
   - Successfully addressed routing conflicts between home page and task endpoints
   - Ensured proper differentiation between root path (`/`) and task-related paths (`/tasks`)

3. **README Improvements**
   - Added detailed information about JSON database implementation
   - Included home page details and API documentation section
   - Added future improvements plan for next month covering architecture enhancements

4. **Verification**
   - Confirmed home page functionality through curl testing
   - Verified that API returns expected JSON response with proper structure
   - Ensured all task-related endpoints continue to function correctly

The implementation has been fully validated and all components are working as designed.
