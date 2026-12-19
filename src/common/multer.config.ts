import { BadRequestException } from '@nestjs/common';
import { existsSync, mkdirSync } from 'fs';
import { diskStorage } from 'multer';
import { extname } from 'path';
import {
  ALLOWED_IMAGE_TYPES,
  MAX_FILE_SIZE,
  UPLOADS_DIR,
} from '../shared/constants';

export const multerOptions = {
  storage: diskStorage({
    destination: (_req, _file, cb) => {
      if (!existsSync(UPLOADS_DIR)) {
        mkdirSync(UPLOADS_DIR, { recursive: true });
      }
      cb(null, UPLOADS_DIR);
    },
    filename: (_req, file, cb) => {
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      cb(null, `${unique}${extname(file.originalname)}`);
    },
  }),
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
      return cb(
        new BadRequestException('Faqat rasm (jpeg, png, webp, gif) yuklash mumkin'),
        false,
      );
    }
    cb(null, true);
  },
  limits: { fileSize: MAX_FILE_SIZE },
};
