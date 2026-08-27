const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapiSpec = require("./openapi.json");
const { pool, initDb } = require("./db");
const app = express();
app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

let tasks = [
  { id: 1, title: "Take a walk", done: false },
  { id: 2, title: "Finish assignment", done: false },
  { id: 3, title: "Clean the house", done: true },
];

app.get("/", (req, res) => {
  res.json({
    name: "Task API",
    version: "1.0",
    endpoints: ["/tasks"],
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tasks", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "something went wrong fetching tasks" });
  }
});

app.get("/tasks/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: `Task ${id} not found` });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong fetching the task" });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === "") {
      return res
        .status(400)
        .json({ error: "title is required and cannot be empty" });
    }
    const result = await pool.query(
      "INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *",
      [title, false],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong creating the task" });
  }
});

app.put("/tasks/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, done } = req.body;

    if (title === undefined && done === undefined) {
      return res
        .status(400)
        .json({ error: "please provide atleast title or done to update" });
    }

    if (
      title !== undefined &&
      (typeof title !== "string" || title.trim() === "")
    ) {
      return res
        .status(400)
        .json({ error: "title must be a non empty string" });
    }

    if (done !== undefined && typeof done !== "boolean") {
      return res.status(400).json({ error: "done must be true or false" });
    }

    const result = await pool.query(
      `UPDATE tasks
       SET title = COALESCE($1, title),
           done = COALESCE($2, done)
       WHERE id = $3
       RETURNING *`,
      [title ?? null, done ?? null, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: `task ${id} not found` });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong updating the task" });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: `task ${id} not found` });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Something went wrong deleting the task" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`app is listening on port ${PORT}`);
});
