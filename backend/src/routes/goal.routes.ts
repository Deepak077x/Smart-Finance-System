import { Router } from 'express';
import {
  getGoals,
  getGoal,
  createGoal,
  updateGoal,
  deleteGoal,
  updateGoalProgress,
  getGoalStats,
} from '../controllers/goal.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

// Protect all routes
router.use(protect);

router.route('/').get(getGoals).post(createGoal);

router.route('/stats/summary').get(getGoalStats);

router.route('/:id').get(getGoal).put(updateGoal).delete(deleteGoal);

router.route('/:id/progress').patch(updateGoalProgress);

export default router;
