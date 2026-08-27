# Task API

A simple CRUD REST API for managing a to-do list, built with Node.js, Express, and PostgreSQL. This project started as an in-memory API (Week 2) and was upgraded to use a real PostgreSQL database (Week 3), so task data now survives server restarts.

## Why PostgreSQL

This project uses PostgreSQL instead of SQLite. PostgreSQL is a full relational database server, which better reflects how real production backends store data, and was chosen as a chance to apply PostgreSQL skills directly. Unlike SQLite (a single file), PostgreSQL runs as a background server process and is accessed over a connection (host, port, username, password, database name) rather than a file path.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18 or higher recommended)
- [PostgreSQL](https://www.postgresql.org/download/) (v14 or higher recommended), installed and running locally

### Database setup

1. Make sure PostgreSQL is installed and running on your machine.
2. Create a database for this project:

   ```
   psql -U postgres -c "CREATE DATABASE task_api_db;"
   ```

3. In the project root, create a `.env` file with your connection details:

   ```
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=task_api_db
   DB_PASSWORD=your_postgres_password
   DB_PORT=5432
   ```

   The `tasks` table is created automatically the first time the app runs, and 3 example tasks are seeded only if the table is empty.

### Installation

1. Clone this repository
2. Install dependencies:

   ```
   npm install
   ```

### Running the server

```
npm start
```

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
Content-Length: 144
ETag: W/"90-UAGqnMl2eypYPhcNYTDiSfK6Mw8"
Date: Tue, 25 Aug 2026 15:06:04 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"title":"Visit the salon","done":false},{"id":2,"title":"Buy clothes","done":false},{"id":3,"title":"Watch a documentary","done":true}]
```

## API Documentation (Swagger UI)

Interactive documentation is available at http://localhost:3000/docs once the server is running.

![Swagger UI screenshot](./swagger-screenshot.png)

## Database

Tasks are stored in a PostgreSQL table called `tasks`, with columns `id` (auto-incrementing primary key), `title` (text), and `done` (boolean). Below is a query run directly against the database using `psql`, showing the live contents of the table:

```
task_api_db=# SELECT * FROM tasks ORDER BY id;
 id |        title        | done
----+---------------------+------
  1 | Visit the salon     | f
  2 | Buy clothes         | t
  3 | Watch a documentary | t
  4 | Learn SQL joins     | t
(4 rows)
```

![Database screenshot](./database-screenshot.png)

## Notes on persistence

Unlike the original Week 2 version of this API, task data is no longer lost when the server restarts. All CRUD operations (create, read, update, delete) are backed by real SQL queries against a PostgreSQL database, so data persists across restarts, crashes, and redeployments.
