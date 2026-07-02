const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/auth');
const contentRoutes = require('./routes/content');
const uploadRoutes = require('./routes/upload');
const { notFound, errorHandler } = require('./middleware/errorHandler');

function buildApp() {
  const app = express();

  // Behind Render's proxy — needed for correct client IPs (rate limiting).
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(express.json({ limit: '1mb' }));

  // CORS — allow the configured client origin (+ localhost for dev).
  const allowedOrigins = new Set(
    [process.env.CLIENT_URL, 'http://localhost:3000', 'http://127.0.0.1:3000'].filter(Boolean)
  );
  app.use(
    cors({
      origin(origin, cb) {
        // Allow non-browser tools (no Origin header) and whitelisted origins.
        if (!origin || allowedOrigins.has(origin)) return cb(null, true);
        return cb(new Error(`Origin ${origin} not allowed by CORS`));
      },
      credentials: true,
    })
  );

  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('dev'));
  }

  // Health check (Render pings this; also handy locally).
  app.get('/api/health', (req, res) => res.json({ ok: true, service: 'skks-api' }));

  // Rate-limit the login route specifically.
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many login attempts. Please try again later.' },
  });
  app.use('/api/auth/login', loginLimiter);

  app.use('/api/auth', authRoutes);
  app.use('/api/content', contentRoutes);
  app.use('/api/upload', uploadRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { buildApp };
