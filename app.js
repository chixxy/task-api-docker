const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapiSpec = require("./openapi.json");
const taskService = require("./taskService");
const redis = require("./redis");

const app = express();
app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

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

app.get("/health/redis", async (req, res) => {
  const reply = await redis.ping();
  res.json({ redis: reply });
});

app.get("/tasks", async (req, res) => {
  res.json(await taskService.getTasks());
});

app.get("/tasks/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  res.json(await taskService.getTask(id));
});

app.post("/tasks", async (req, res) => {
  const task = await taskService.createTask(req.body.title);
  res.status(201).json(task);
});

app.put("/tasks/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  res.json(await taskService.updateTask(id, req.body));
});

app.delete("/tasks/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await taskService.deleteTask(id);
  res.status(204).send();
});

// Error handler: turns errors thrown by the service into JSON responses
app.use((err, req, res, next) => {
  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`app is listening on port ${PORT}`);
});
