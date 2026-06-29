import multer from 'multer';
import { env } from '../config/env.js';

const storage = multer.memoryStorage();

const imageFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowed.includes(file.mimetype)) return cb(new Error('Solo se permiten imágenes JPG, PNG, WEBP o GIF'));
  cb(null, true);
};

export const upload = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: env.maxFileSizeMb * 1024 * 1024 }
});