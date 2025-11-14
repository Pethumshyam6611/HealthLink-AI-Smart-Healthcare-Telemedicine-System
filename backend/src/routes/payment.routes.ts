import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Payment routes will be implemented
router.post('/create-intent', authenticate, (req, res) => {
  res.json({ message: 'Payment routes - coming soon' });
});

export default router;
