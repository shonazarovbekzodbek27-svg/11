import { unlink } from 'fs/promises';
import { join } from 'path';
import { UPLOADS_DIR } from '../shared/constants';

export async function deleteUploadedFile(fileName: string): Promise<void> {
  try {
    await unlink(join(UPLOADS_DIR, fileName));
  } catch {
    // fayl allaqachon yo'q bo'lsa e'tibor bermaymiz
  }
}
