import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// AI routes will be implemented
router.post('/chat', authenticate, (req, res) => {
  res.json({ message: 'AI chat route - coming soon' });
});

export default router;
