import 'dotenv/config';
import pool from '../src/db/pool.js';
import { buildChapterPath } from '../src/utils/pathTemplate.js';

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (let i = 0; i <= 179; i++) {
      const title = `Chapter ${i}`;
      const storagePath = buildChapterPath(i);
      await client.query(
        `INSERT INTO chapters (id, title, storage_path)
         VALUES ($1, $2, $3)
         ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, storage_path = EXCLUDED.storage_path`,
        [i, title, storagePath]
      );
    }
    await client.query('COMMIT');
    console.log('Seeded 180 chapters.');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
