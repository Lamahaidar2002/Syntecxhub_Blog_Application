import express from 'express';
import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { getSupabase } from '../supabase.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { fileTypeFromBuffer } from 'file-type';

const router = express.Router();

const allowedTypes = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    if (Object.hasOwn(allowedTypes, file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG and WebP images are allowed'));
    }
  },
});

router.post('/', authMiddleware, (req, res) => {
  upload.single('image')(req, res, async (error) => {
    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: 'Please select an image',
      });
    }

    try {
      const detectedType = await fileTypeFromBuffer(req.file.buffer);

      if (!detectedType || detectedType.mime !== req.file.mimetype) {
        return res.status(400).json({
          message: 'Invalid image file',
        });
      }

      const supabase = getSupabase();
      const extension = allowedTypes[req.file.mimetype];
      const fileName = `${req.userId}/${randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from('blog-images')
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('blog-images')
        .getPublicUrl(fileName);

      res.status(201).json({
        message: 'Image uploaded successfully',
        imageUrl: data.publicUrl,
      });
    } catch (error) {
      console.error('Image upload error:', {
        name: error.name,
        message: error.message,
        status: error.statusCode || error.status,
        code: error.code,
      });

      res.status(500).json({
        message: 'Image upload failed',
      });
    }
  });
});

export default router;
