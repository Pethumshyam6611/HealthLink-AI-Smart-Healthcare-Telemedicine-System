import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// User routes will be implemented
router.get('/profile', authenticate, (req, res) => {
  res.json({ message: 'User profile route - coming soon' });
});

export default router;
