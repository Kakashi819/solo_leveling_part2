import pool from '../db/pool.js';
import { buildChapterPath } from '../utils/pathTemplate.js';

export async function listChapters() {
  try {
    const { rows } = await pool.query(
      'SELECT id, title, storage_path FROM chapters ORDER BY id ASC'
    );
    return rows;
  } catch (e) {
    console.warn('DB unavailable, falling back to generated chapter list');
    return Array.from({ length: 180 }, (_, id) => ({
      id,
      title: `Chapter ${id}`,
      storage_path: buildChapterPath(id),
    }));
  }
}

export async function getChapterById(id) {
  try {
    const { rows } = await pool.query(
      'SELECT id, title, storage_path FROM chapters WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  } catch (e) {
    console.warn('DB unavailable, generating chapter by id');
    if (id >= 0 && id <= 179) {
      return {
        id,
        title: `Chapter ${id}`,
        storage_path: buildChapterPath(id),
      };
    }
    return null;
  }
}
