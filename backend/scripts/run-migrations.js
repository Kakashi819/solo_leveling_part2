import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import pool from '../src/db/pool.js';

async function run() {
  const sqlPath = path.resolve(process.cwd(), 'sql', '001_init.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  await pool.query(sql);
  console.log('Migration applied.');
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
