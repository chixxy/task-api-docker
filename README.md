# Task API

A simple CRUD REST API for managing a to-do list, built with Node.js, Express, and PostgreSQL. It started as an in-memory API (Week 2), moved to a real PostgreSQL database (Week 3), and now runs together with its database (and Redis) in Docker with a single command.

## Why PostgreSQL

PostgreSQL is a full relational database server, which better reflects how real production backends store data. Unlike SQLite (a single file), it runs as a separate process and is accessed over a connection (host, port, user, password, database name).

## Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (running)

No local Node.js or PostgreSQL install is needed to run the full stack.

### Run the whole stack

1. Copy the example env file and fill in your own values:

   ```
   Copy-Item .env.example .env
   ```

   (On macOS/Linux: `cp .env.example .env`.) For example:

   ```
   POSTGRES_USER=taskuser
   POSTGRES_PASSWORD=taskpass
   POSTGRES_DB=taskdb
   DATABASE_URL=postgresql://taskuser:taskpass@localhost:5433/taskdb
   REDIS_URL=redis://localhost:6379
   ```

2. Start everything:

   ```
   docker compose up --build
   ```

The API is then at http://localhost:3000 and the docs at http://localhost:3000/docs.

`.env` is gitignored and never committed. `.env.example` is committed with placeholder values.

### How the pieces connect

- Inside Docker, the app reaches the database at host `db` and Redis at host `redis`. These are set in
