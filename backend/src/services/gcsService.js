import { Storage } from '@google-cloud/storage';

// Expect envs:
// - GCP_PROJECT_ID
// - GCS_BUCKET_NAME
// - GOOGLE_APPLICATION_CREDENTIALS (path to JSON key) OR ADC on host

const storage = new Storage({ projectId: process.env.GCP_PROJECT_ID });
const bucketName = process.env.GCS_BUCKET_NAME;
if (!bucketName) {
  console.warn('GCS_BUCKET_NAME not set. Streaming will fail until configured.');
}

export async function createReadStreamForChapter(storagePath, rangeHeader) {
  if (!bucketName) {
    throw new Error('GCS_BUCKET_NAME not configured');
  }
  const file = storage.bucket(bucketName).file(storagePath);
  // First get metadata to know size for range support
  let metadata;
  try {
    [metadata] = await file.getMetadata();
  } catch (e) {
    if (e?.code === 404) {
      const err = new Error('File not found');
      err.status = 404;
      throw err;
    }
    throw e;
  }
  const size = Number(metadata.size);

  let start;
  let end;
  let statusCode = 200;
  const headers = {
    'Accept-Ranges': 'bytes',
    'Content-Type': 'application/pdf',
    'Cache-Control': process.env.GCS_CACHE_CONTROL || 'public, max-age=3600, immutable',
    'Content-Disposition': 'inline',
  };

  if (rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader)) {
    const [rangeStart, rangeEnd] = rangeHeader.replace(/bytes=/, '').split('-');
    start = rangeStart ? parseInt(rangeStart, 10) : 0;
    end = rangeEnd ? parseInt(rangeEnd, 10) : size - 1;
    if (Number.isFinite(start) && Number.isFinite(end) && start <= end) {
      statusCode = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
      headers['Content-Length'] = end - start + 1;
    } else {
      start = undefined; // fallback full
      end = undefined;
    }
  } else {
    headers['Content-Length'] = size;
  }

  const stream = file.createReadStream(
    start !== undefined && end !== undefined ? { start, end } : {}
  );

  return { stream, statusCode, headers };
}

export async function getObjectMetadata(storagePath) {
  if (!bucketName) {
    throw new Error('GCS_BUCKET_NAME not configured');
  }
  const file = storage.bucket(bucketName).file(storagePath);
  try {
    const [metadata] = await file.getMetadata();
    return metadata; // includes size, contentType, etc.
  } catch (e) {
    if (e?.code === 404) {
      const err = new Error('File not found');
      err.status = 404;
      throw err;
    }
    throw e;
  }
}
