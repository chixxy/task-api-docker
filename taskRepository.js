const { pool } = require("./db");

const getAll = async () => {
  const result = await pool.query("SELECT * FROM tasks ORDER BY id");
  return result.rows;
};

const getById = async (id) => {
  const result = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);
  return result.rows[0] || null;
};

const create = async (title) => {
  const result = await pool.query(
    "INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *",
    [title, false],
  );
  return result.rows[0];
};

const update = async (id, { title, done }) => {
  const result = await pool.query(
    `UPDATE tasks
     SET title = COALESCE($1, title),
         done = COALESCE($2, done)
     WHERE id = $3
     RETURNING *`,
    [title ?? null, done ?? null, id],
  );
  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "DELETE FROM tasks WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0] || null;
};

module.exports = { getAll, getById, create, update, remove };
