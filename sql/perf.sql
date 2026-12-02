-- Practice table for the EXPLAIN ANALYZE demo (not part of the app schema)
CREATE TABLE IF NOT EXISTS tasks_perf (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT false
);

INSERT INTO tasks_perf (title, done)
SELECT 'Task ' || n, (n % 2 = 0) FROM generate_series(1, 500000) AS n;

ANALYZE tasks_perf;

-- Before the index
EXPLAIN ANALYZE SELECT * FROM tasks_perf WHERE title = 'Task 250000';

CREATE INDEX IF NOT EXISTS idx_tasks_perf_title ON tasks_perf (title);
ANALYZE tasks_perf;

-- After the index
EXPLAIN ANALYZE SELECT * FROM tasks_perf WHERE title = 'Task 250000';