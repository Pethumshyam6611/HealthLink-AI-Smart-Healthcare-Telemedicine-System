import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// Appointment routes will be implemented
router.get('/', authenticate, (req, res) => {
  res.json({ message: 'Appointment routes - coming soon' });
});

export default router;
