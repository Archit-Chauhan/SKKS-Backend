const mongoose = require('mongoose');

/**
 * Single "singleton" document that holds ALL site content.
 * `draft` and `published` follow the exact same nested shape (see
 * ../content/defaultContent.js). Both are stored as Mixed so the generic
 * PUT /api/content/draft endpoint can deep-merge arbitrary partial patches.
 *
 * There is only ever ONE document (singleton: 'main').
 */
const SiteContentSchema = new mongoose.Schema(
  {
    singleton: {
      type: String,
      default: 'main',
      unique: true,
    },
    draft: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    published: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    // Lightweight publish history: newest entries pushed to the end.
    publishHistory: [
      {
        _id: false,
        publishedAt: { type: Date, default: Date.now },
        publishedBy: { type: String },
      },
    ],
  },
  { timestamps: true, minimize: false }
);

/**
 * Fetch the singleton, creating it (empty) if it does not exist yet.
 */
SiteContentSchema.statics.getSingleton = async function getSingleton() {
  let doc = await this.findOne({ singleton: 'main' });
  if (!doc) {
    doc = await this.create({ singleton: 'main', draft: {}, published: {}, publishHistory: [] });
  }
  return doc;
};

module.exports = mongoose.model('SiteContent', SiteContentSchema);
