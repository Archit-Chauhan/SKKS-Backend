const express = require('express');
const SiteContent = require('../models/SiteContent');
const { requireAuth } = require('../middleware/requireAuth');
const { deepMerge, clone } = require('../utils/deepMerge');
const { sanitizePatch } = require('../utils/sanitize');
const { triggerRevalidate } = require('../utils/revalidate');

const router = express.Router();

/**
 * GET /api/content/live   (public)
 * Returns the PUBLISHED content — this is what the public site renders.
 */
router.get('/live', async (req, res, next) => {
  try {
    const doc = await SiteContent.getSingleton();
    const last = doc.publishHistory[doc.publishHistory.length - 1] || null;
    res.json({ content: doc.published || {}, lastPublished: last });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/content/draft   (auth)
 * Returns the DRAFT content — used by the admin editor and the preview page.
 */
router.get('/draft', requireAuth, async (req, res, next) => {
  try {
    const doc = await SiteContent.getSingleton();
    const last = doc.publishHistory[doc.publishHistory.length - 1] || null;
    res.json({ content: doc.draft || {}, lastPublished: last });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/content/draft   (auth)
 * Body: a partial deep-merge patch of the draft shape.
 * Rich-text fields are sanitized; arrays are replaced wholesale.
 */
router.put('/draft', requireAuth, async (req, res, next) => {
  try {
    const patch = req.body && typeof req.body === 'object' ? req.body : {};
    sanitizePatch(patch);

    const doc = await SiteContent.getSingleton();
    doc.draft = deepMerge(doc.draft || {}, patch);
    doc.markModified('draft');
    await doc.save();

    res.json({ content: doc.draft });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/content/publish   (auth)
 * Deep-copies draft -> published, records history, then fires the Next.js
 * revalidation webhook so the public static pages regenerate immediately.
 */
router.post('/publish', requireAuth, async (req, res, next) => {
  try {
    const doc = await SiteContent.getSingleton();
    doc.published = clone(doc.draft || {});
    doc.markModified('published');
    const entry = { publishedAt: new Date(), publishedBy: req.admin.email };
    doc.publishHistory.push(entry);
    await doc.save();

    // Best-effort revalidation (does not block the response on failure).
    const revalidation = await triggerRevalidate();

    res.json({ ok: true, lastPublished: entry, revalidation });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/content/discard-draft   (auth)
 * Resets draft back to a copy of published ("undo unpublished changes").
 */
router.post('/discard-draft', requireAuth, async (req, res, next) => {
  try {
    const doc = await SiteContent.getSingleton();
    doc.draft = clone(doc.published || {});
    doc.markModified('draft');
    await doc.save();

    res.json({ content: doc.draft });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
