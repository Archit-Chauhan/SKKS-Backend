/**
 * Convenience dev server that runs the real API against an EPHEMERAL in-memory
 * MongoDB — so you can run the whole project locally without installing Mongo
 * or setting up Atlas. Data is reset every time you restart.
 *
 *   npm run dev:mem
 *
 * Requires the `mongodb-memory-server` dev dependency. NOT for production
 * (production uses `npm start` with a real MONGO_URI).
 */
require('dotenv').config();

const bcrypt = require('bcryptjs');

async function main() {
  const { MongoMemoryServer } = require('mongodb-memory-server');
  const mem = await MongoMemoryServer.create();
  process.env.MONGO_URI = mem.getUri();
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev-in-memory-secret';
  process.env.CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
  process.env.REVALIDATE_SECRET = process.env.REVALIDATE_SECRET || 'dev-revalidate-secret';

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@skksvidyamandir.org';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin12345';

  const { connectDB } = require('../src/config/db');
  const Admin = require('../src/models/Admin');
  const SiteContent = require('../src/models/SiteContent');
  const { defaultContent } = require('../src/content/defaultContent');
  const { buildApp } = require('../src/app');

  await connectDB(process.env.MONGO_URI);

  await Admin.create({ email: adminEmail.toLowerCase(), passwordHash: await bcrypt.hash(adminPassword, 12) });
  const doc = await SiteContent.getSingleton();
  doc.draft = structuredClone(defaultContent);
  doc.published = structuredClone(defaultContent);
  doc.markModified('draft');
  doc.markModified('published');
  doc.publishHistory = [{ publishedAt: new Date(), publishedBy: 'seed' }];
  await doc.save();

  const PORT = process.env.PORT || 5000;
  buildApp().listen(PORT, () => {
    console.log('\n────────────────────────────────────────────────');
    console.log(` SKKS API (in-memory MongoDB) → http://localhost:${PORT}`);
    console.log(` Admin login:  ${adminEmail}  /  ${adminPassword}`);
    console.log(' Data resets when you stop this process.');
    console.log('────────────────────────────────────────────────\n');
  });

  const shutdown = async () => {
    await mem.stop();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('[dev:mem] failed:', err);
  process.exit(1);
});
