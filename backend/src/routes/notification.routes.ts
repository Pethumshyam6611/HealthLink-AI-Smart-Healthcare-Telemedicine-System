import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Notification routes will be implemented
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Notification routes - coming soon' });
});

export default router;
