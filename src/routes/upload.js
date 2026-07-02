const express = require('express');
const multer = require('multer');
const { requireAuth } = require('../middleware/requireAuth');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

const router = express.Router();

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB cap
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIME.has(file.mimetype)) {
      cb(null, true);
    } else {
      const err = new Error('Only image files are allowed (jpeg, png, webp, gif, avif).');
      err.status = 400;
      cb(err);
    }
  },
});

function uploadBufferToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: process.env.CLOUDINARY_FOLDER || 'skks', resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        return resolve(result);
      }
    );
    stream.end(buffer);
  });
}

/**
 * POST /api/upload   (auth, multipart/form-data, field name: "image")
 * Returns: { url, publicId }
 */
router.post('/', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    if (!isCloudinaryConfigured()) {
      return res.status(500).json({ error: 'Cloudinary is not configured on the server.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No image file received (expected field "image").' });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer);
    return res.json({ url: result.secure_url, publicId: result.public_id });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
