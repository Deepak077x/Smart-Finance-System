import { Router } from 'express';
import {
  getSettings,
  updateSettings,
  getSecurityLogs,
  getDashboardStats,
} from '../controllers/admin.controller';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/admin/user.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = Router();

// Protect all routes and require admin role
router.use(protect);
router.use(authorize('admin'));

// User management routes
router.route('/users')
  .get(getUsers)
  .post(createUser);

router.route('/users/:id')
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);

// System settings routes
router.route('/settings')
  .get(getSettings)
  .put(updateSettings);

// Security logs
router.route('/security-logs')
  .get(getSecurityLogs);

// Dashboard statistics
router.route('/dashboard-stats')
  .get(getDashboardStats);

export default router;
