/**
 * Seed (or update) the single admin account from ADMIN_EMAIL / ADMIN_PASSWORD.
 * Usage:  npm run seed:admin
 * Re-running updates the password to whatever is currently in .env.
 */
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { connectDB } = require('../config/db');
const Admin = require('../models/Admin');

async function run() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('[seed:admin] ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
    process.exit(1);
  }

  await connectDB(process.env.MONGO_URI);

  const passwordHash = await bcrypt.hash(password, 12);
  const result = await Admin.findOneAndUpdate(
    { email: email.toLowerCase().trim() },
    { email: email.toLowerCase().trim(), passwordHash },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  console.log(`[seed:admin] admin ready: ${result.email}`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch(async (err) => {
  console.error('[seed:admin] error:', err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
