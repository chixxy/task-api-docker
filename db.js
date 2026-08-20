const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const initDb = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT false
    )
    `);

  const result = await pool.query("SELECT COUNT(*) FROM tasks");
  const taskCount = parseInt(result.rows[0].count);

  if (taskCount === 0) {
    await pool.query(`
        INSERT INTO tasks (title, done) VALUES 
        ('Visit the salon', false),
        ('Buy clothes', false),
        ('Watch a documentary', true)
        `);
    console.log("Seeded 3 example tasks");
  }
};

module.exports = { pool, initDb };
