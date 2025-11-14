import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Consultation routes will be implemented
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Consultation routes - coming soon' });
});

export default router;
