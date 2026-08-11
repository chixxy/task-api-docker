# Task API

A simple CRUD REST API for managing a to-do list, built with Node.js and Express as part of the FlyRank Week 2 assignment. Tasks are stored in memory — data resets whenever the server restarts.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18 or higher recommended)

### Installation

1. Clone this repository
2. Install dependencies:

npm install

### Running the server

npm start

The server will start on http://localhost:3000

## Endpoints

| Method | Path       | Description                              |
| ------ | ---------- | ---------------------------------------- |
| GET    | /          | API info                                 |
| GET    | /health    | Health check                             |
| GET    | /tasks     | List all tasks                           |
| GET    | /tasks/:id | Get a single task by id                  |
| POST   | /tasks     | Create a new task                        |
| PUT    | /tasks/:id | Update a task's title and/or done status |
| DELETE | /tasks/:id | Delete a task                            |

## Example request

```
curl -i http://localhost:3000/tasks
```

```
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 183
ETag: W/"b7-JaJEPIt4VEsSh6QBVuuMAEJV7ks"
Date: Tue, 21 Jul 2026 00:54:05 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"title":"Take a walk","done":false},{"id":2,"title":"Finish assignment","done":false},{"id":3,"title":"Clean the house","done":true},{"id":4,"title":"Buy hair","done":false}]

```

## API Documentation (Swagger UI)

Interactive documentation is available at http://localhost:3000/docs once the server is running.

![Swagger UI screenshot](./swagger-screenshot.png)

## Notes on in-memory storage

This API stores tasks in a plain JavaScript array in memory — there is no database. Restarting the server resets the task list back to its original 3 example tasks. This is intentional for this stage of the project; persistent storage will be added in a later assignment.
