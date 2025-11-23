import { Router } from 'express';
import {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getUserStats,
} from '../controllers/user.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = Router();

// Protect all routes and require admin role
router.use(protect);
router.use(authorize('admin'));

router.route('/').get(getUsers).post(createUser);

router.route('/stats').get(getUserStats);

router.route('/:id').get(getUser).put(updateUser).delete(deleteUser);

export default router;
