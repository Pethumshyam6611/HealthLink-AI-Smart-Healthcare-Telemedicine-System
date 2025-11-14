import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Health record routes will be implemented
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Health record routes - coming soon' });
});

export default router;
