import { Router } from 'express';
import {
  getBudgets,
  getBudget,
  createBudget,
  updateBudget,
  deleteBudget,
  getBudgetStats,
} from '../controllers/budget.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

// Protect all routes
router.use(protect);

router.route('/').get(getBudgets).post(createBudget);

router.route('/stats/summary').get(getBudgetStats);

router.route('/:id').get(getBudget).put(updateBudget).delete(deleteBudget);

export default router;
