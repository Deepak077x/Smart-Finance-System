import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import expenseRoutes from './expense.routes';
import budgetRoutes from './budget.routes';
import goalRoutes from './goal.routes';
import adminRoutes from './admin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/expenses', expenseRoutes);
router.use('/budgets', budgetRoutes);
router.use('/goals', goalRoutes);
router.use('/admin', adminRoutes);

export default router;
