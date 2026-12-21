const multer = require("multer");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { mkdirSync } = require("node:fs");

const destination = path.join(__dirname, "../storage/library");

mkdirSync(destination, { recursive: true });

const allowedTypes = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const storage = multer.diskStorage({
  destination,

  filename(req, file, callback) {
    const extension = allowedTypes[file.mimetype];

    callback(null, `${randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage,

  limits: {
    files: 1,
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter(req, file, callback) {
    if (!allowedTypes[file.mimetype]) {
      const error = new Error("Envie imagens JPEG, PNG ou WebP.");
      error.status = 400;
      return callback(error);
    }

    callback(null, true);
  },
});

module.exports = upload;