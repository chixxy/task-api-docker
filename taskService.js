const repo = require("./taskRepository");

const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

const getTasks = () => repo.getAll();

const getTask = async (id) => {
  const task = await repo.getById(id);
  if (!task) throw createError(404, `Task ${id} not found`);
  return task;
};

const createTask = async (title) => {
  if (typeof title !== "string" || title.trim() === "") {
    throw createError(400, "title is required and cannot be empty");
  }
  return repo.create(title);
};

const updateTask = async (id, { title, done }) => {
  if (title === undefined && done === undefined) {
    throw createError(400, "please provide atleast title or done to update");
  }
  if (
    title !== undefined &&
    (typeof title !== "string" || title.trim() === "")
  ) {
    throw createError(400, "title must be a non empty string");
  }
  if (done !== undefined && typeof done !== "boolean") {
    throw createError(400, "done must be true or false");
  }

  const task = await repo.update(id, { title, done });
  if (!task) throw createError(404, `task ${id} not found`);
  return task;
};

const deleteTask = async (id) => {
  const task = await repo.remove(id);
  if (!task) throw createError(404, `task ${id} not found`);
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
