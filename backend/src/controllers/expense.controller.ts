import { Request, Response } from 'express';
import Expense from '../models/Expense.model';
import Budget from '../models/Budget.model';

/**
 * @desc    Get all expenses for logged in user
 * @route   GET /api/expenses
 * @access  Private
 */
export const getExpenses = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { category, startDate, endDate } = req.query;
    
    const query: any = { userId: req.user?._id };

    if (category) query.category = category;
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate as string);
      if (endDate) query.date.$lte = new Date(endDate as string);
    }

    const expenses = await Expense.find(query).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching expenses',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get single expense
 * @route   GET /api/expenses/:id
 * @access  Private
 */
export const getExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!expense) {
      res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching expense',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Create new expense
 * @route   POST /api/expenses
 * @access  Private
 */
export const createExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { amount, category, date, notes } = req.body;

    const expense = await Expense.create({
      userId: req.user?._id,
      amount,
      category,
      date: date || new Date(),
      notes,
    });

    // Update budget spent amount if budget exists for this category
    const budget = await Budget.findOne({
      userId: req.user?._id,
      category,
    });

    if (budget) {
      budget.spentAmount += amount;
      await budget.save();
    }

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating expense',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Update expense
 * @route   PUT /api/expenses/:id
 * @access  Private
 */
export const updateExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!expense) {
      res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
      return;
    }

    const oldAmount = expense.amount;
    const oldCategory = expense.category;

    const { amount, category, date, notes } = req.body;

    // Update expense fields
    if (amount !== undefined) expense.amount = amount;
    if (category) expense.category = category;
    if (date) expense.date = date;
    if (notes !== undefined) expense.notes = notes;

    await expense.save();

    // Update budget if amount or category changed
    if (amount !== undefined || category) {
      // Remove from old budget
      const oldBudget = await Budget.findOne({
        userId: req.user?._id,
        category: oldCategory,
      });
      if (oldBudget) {
        oldBudget.spentAmount -= oldAmount;
        await oldBudget.save();
      }

      // Add to new budget
      const newBudget = await Budget.findOne({
        userId: req.user?._id,
        category: category || oldCategory,
      });
      if (newBudget) {
        newBudget.spentAmount += amount || oldAmount;
        await newBudget.save();
      }
    }

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating expense',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Delete expense
 * @route   DELETE /api/expenses/:id
 * @access  Private
 */
export const deleteExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!expense) {
      res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
      return;
    }

    // Update budget spent amount
    const budget = await Budget.findOne({
      userId: req.user?._id,
      category: expense.category,
    });

    if (budget) {
      budget.spentAmount -= expense.amount;
      await budget.save();
    }

    await expense.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting expense',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get expense statistics
 * @route   GET /api/expenses/stats/summary
 * @access  Private
 */
export const getExpenseStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?._id;

    // Total expenses
    const totalResult = await Expense.aggregate([
      { $match: { userId: userId } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const totalExpenses = totalResult.length > 0 ? totalResult[0].total : 0;

    // Expenses by category
    const byCategory = await Expense.aggregate([
      { $match: { userId: userId } },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]);

    // Monthly expenses
    const currentDate = new Date();
    const firstDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    );

    const monthlyResult = await Expense.aggregate([
      {
        $match: {
          userId: userId,
          date: { $gte: firstDayOfMonth },
        },
      },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const monthlyExpenses =
      monthlyResult.length > 0 ? monthlyResult[0].total : 0;

    res.status(200).json({
      success: true,
      data: {
        totalExpenses,
        monthlyExpenses,
        byCategory,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching expense statistics',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
