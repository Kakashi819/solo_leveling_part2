import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import chaptersRouter from './routes/chapters.js';
import seoRouter from './routes/seo.js';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const openapi = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'openapi.json'), 'utf-8')
);

const app = express();

// Security & performance middlewares
const corsOriginsEnv = process.env.CORS_ORIGIN || '';
const allowedAncestors = corsOriginsEnv
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(helmet({
  // Disable X-Frame-Options; rely on CSP frame-ancestors (more flexible and standard)
  frameguard: false,
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      // Allow embedding from self and any explicitly configured frontends
      'frame-ancestors': ["'self'", ...allowedAncestors],
    },
  },
}));
app.use(compression());
const corsOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*';
const corsOptions = Array.isArray(corsOrigins)
  ? { origin: corsOrigins, credentials: true }
  : corsOrigins === '*'
    ? { origin: '*' }
    : { origin: corsOrigins, credentials: true };
app.use(cors(corsOptions));
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Health check
app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok' }));
// Convenience redirects
app.get('/', (req, res) => res.redirect(302, '/api/docs'));
app.get('/docs', (req, res) => res.redirect(302, '/api/docs'));

// Routes
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapi));
app.use('/api/chapters', chaptersRouter);
app.use('/', seoRouter);

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
