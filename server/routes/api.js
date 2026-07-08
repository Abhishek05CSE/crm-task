import express from 'express';
import multer from 'multer';
import { parseCsvFile } from '../controllers/csvController.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/status', (req, res) => {
  res.json({ status: 'ok', service: 'KEA Clone API' });
});

router.post('/csv-import', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Missing file upload' });
  }

  try {
    const result = await parseCsvFile(req.file.buffer.toString('utf-8'));
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to parse CSV file' });
  }
});

export default router;
