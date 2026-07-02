/**
 * Seed the singleton site-content document with the real extracted content.
 * Sets BOTH draft and published to defaultContent so the public site has
 * content immediately after seeding.
 *
 * Usage:  npm run seed:content
 * By default it will NOT overwrite existing published content (to avoid
 * clobbering live edits). Pass --force to overwrite.
 */
require('dotenv').config();

const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const SiteContent = require('../models/SiteContent');
const { defaultContent } = require('../content/defaultContent');

const force = process.argv.includes('--force');

async function run() {
  await connectDB(process.env.MONGO_URI);

  const doc = await SiteContent.getSingleton();
  const alreadySeeded = doc.published && Object.keys(doc.published).length > 0;

  if (alreadySeeded && !force) {
    console.log('[seed:content] published content already exists — skipping. Use --force to overwrite.');
    await mongoose.disconnect();
    process.exit(0);
  }

  doc.draft = structuredClone(defaultContent);
  doc.published = structuredClone(defaultContent);
  doc.markModified('draft');
  doc.markModified('published');
  if (!doc.publishHistory || doc.publishHistory.length === 0) {
    doc.publishHistory = [{ publishedAt: new Date(), publishedBy: 'seed' }];
  }
  await doc.save();

  console.log(`[seed:content] seeded draft + published content${force ? ' (forced overwrite)' : ''}.`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch(async (err) => {
  console.error('[seed:content] error:', err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
