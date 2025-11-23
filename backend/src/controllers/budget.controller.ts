import { Request, Response } from 'express';
import Budget from '../models/Budget.model';
import Expense from '../models/Expense.model';

/**
 * @desc    Get all budgets for logged in user
 * @route   GET /api/budgets
 * @access  Private
 */
export const getBudgets = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { category, duration } = req.query;
    
    const query: any = { userId: req.user?._id };

    if (category) query.category = category;
    if (duration) query.duration = duration;

    const budgets = await Budget.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: budgets.length,
      data: budgets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching budgets',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get single budget
 * @route   GET /api/budgets/:id
 * @access  Private
 */
export const getBudget = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!budget) {
      res.status(404).json({
        success: false,
        message: 'Budget not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching budget',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Create new budget
 * @route   POST /api/budgets
 * @access  Private
 */
export const createBudget = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { category, budgetAmount, duration } = req.body;

    // Check if budget already exists for this category
    const existingBudget = await Budget.findOne({
      userId: req.user?._id,
      category,
    });

    if (existingBudget) {
      res.status(400).json({
        success: false,
        message: 'Budget already exists for this category',
      });
      return;
    }

    // Calculate spent amount from existing expenses
    const expenses = await Expense.aggregate([
      {
        $match: {
          userId: req.user?._id,
          category,
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' },
        },
      },
    ]);

    const spentAmount = expenses.length > 0 ? expenses[0].total : 0;

    const budget = await Budget.create({
      userId: req.user?._id,
      category,
      budgetAmount,
      duration: duration || 'Month',
      spentAmount,
    });

    res.status(201).json({
      success: true,
      message: 'Budget created successfully',
      data: budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating budget',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Update budget
 * @route   PUT /api/budgets/:id
 * @access  Private
 */
export const updateBudget = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!budget) {
      res.status(404).json({
        success: false,
        message: 'Budget not found',
      });
      return;
    }

    const { budgetAmount, duration, spentAmount } = req.body;

    if (budgetAmount !== undefined) budget.budgetAmount = budgetAmount;
    if (duration) budget.duration = duration;
    if (spentAmount !== undefined) budget.spentAmount = spentAmount;

    await budget.save();

    res.status(200).json({
      success: true,
      message: 'Budget updated successfully',
      data: budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating budget',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Delete budget
 * @route   DELETE /api/budgets/:id
 * @access  Private
 */
export const deleteBudget = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!budget) {
      res.status(404).json({
        success: false,
        message: 'Budget not found',
      });
      return;
    }

    await budget.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Budget deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting budget',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get budget statistics
 * @route   GET /api/budgets/stats/summary
 * @access  Private
 */
export const getBudgetStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?._id;

    const budgets = await Budget.find({ userId });

    const totalBudget = budgets.reduce((sum, b) => sum + b.budgetAmount, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + b.spentAmount, 0);
    const totalRemaining = totalBudget - totalSpent;

    const overBudgetCategories = budgets.filter(
      (b) => b.spentAmount > b.budgetAmount
    );

    const utilizationRate =
      totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

    res.status(200).json({
      success: true,
      data: {
        totalBudget,
        totalSpent,
        totalRemaining,
        utilizationRate,
        totalCategories: budgets.length,
        overBudgetCount: overBudgetCategories.length,
        budgets: budgets.map((b) => ({
          category: b.category,
          budgetAmount: b.budgetAmount,
          spentAmount: b.spentAmount,
          remaining: b.budgetAmount - b.spentAmount,
          percentage: Math.round((b.spentAmount / b.budgetAmount) * 100),
        })),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching budget statistics',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
