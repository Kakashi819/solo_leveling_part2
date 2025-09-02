CREATE TABLE IF NOT EXISTS chapters (
  id INT PRIMARY KEY,
  title TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS chapters_storage_path_idx ON chapters(storage_path);
