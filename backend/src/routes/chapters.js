import express from 'express';
import { getChapterById, listChapters } from '../services/chaptersService.js';
import { createReadStreamForChapter, getObjectMetadata } from '../services/gcsService.js';

const router = express.Router();

// GET /api/chapters -> list minimal metadata
router.get('/', async (req, res, next) => {
  try {
    const items = await listChapters();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// GET /api/chapters/:id/pdf -> stream or download PDF
router.get('/:id/pdf', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id) || id < 0 || id > 179) {
      return res.status(400).json({ error: 'Invalid chapter id. Must be between 0 and 179.' });
    }

    const chapter = await getChapterById(id);
    if (!chapter) return res.status(404).json({ error: 'Chapter not found' });

    // Set headers for PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="chapter-${id}.pdf"`);

    // Attempt to stream from GCS
    const rangeHeader = req.headers.range || null;
    const { stream, statusCode, headers } = await createReadStreamForChapter(chapter.storage_path, rangeHeader);

    if (headers) {
      for (const [k, v] of Object.entries(headers)) {
        if (v !== undefined && v !== null) res.setHeader(k, v);
      }
    }
    if (statusCode) res.status(statusCode);

    stream.on('error', (err) => {
      console.error('Stream error:', err);
      if (!res.headersSent) res.status(500);
      res.end();
    });

    stream.pipe(res);
  } catch (err) {
    next(err);
  }
});

// HEAD /api/chapters/:id/pdf -> returns headers only
router.head('/:id/pdf', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id) || id < 0 || id > 179) {
      return res.status(400).end();
    }

    const chapter = await getChapterById(id);
    if (!chapter) return res.status(404).end();

    const meta = await getObjectMetadata(chapter.storage_path);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', 'application/pdf');
    if (meta?.size) res.setHeader('Content-Length', meta.size);
    res.setHeader('Cache-Control', process.env.GCS_CACHE_CONTROL || 'public, max-age=3600, immutable');
    return res.status(200).end();
  } catch (err) {
    next(err);
  }
});

export default router;
