import { Request, Response } from 'express';
import Goal from '../models/Goal.model';

/**
 * @desc    Get all goals for logged in user
 * @route   GET /api/goals
 * @access  Private
 */
export const getGoals = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.query;
    
    const query: any = { userId: req.user?._id };

    if (status) query.status = status;

    const goals = await Goal.find(query).sort({ deadline: 1 });

    res.status(200).json({
      success: true,
      count: goals.length,
      data: goals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching goals',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get single goal
 * @route   GET /api/goals/:id
 * @access  Private
 */
export const getGoal = async (req: Request, res: Response): Promise<void> => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!goal) {
      res.status(404).json({
        success: false,
        message: 'Goal not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: goal,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching goal',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Create new goal
 * @route   POST /api/goals
 * @access  Private
 */
export const createGoal = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { goalTitle, description, targetAmount, currentAmount, deadline } =
      req.body;

    const goal = await Goal.create({
      userId: req.user?._id,
      goalTitle,
      description,
      targetAmount,
      currentAmount: currentAmount || 0,
      deadline,
      status: 'in progress',
    });

    res.status(201).json({
      success: true,
      message: 'Goal created successfully',
      data: goal,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating goal',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Update goal
 * @route   PUT /api/goals/:id
 * @access  Private
 */
export const updateGoal = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!goal) {
      res.status(404).json({
        success: false,
        message: 'Goal not found',
      });
      return;
    }

    const {
      goalTitle,
      description,
      targetAmount,
      currentAmount,
      deadline,
      status,
    } = req.body;

    if (goalTitle) goal.goalTitle = goalTitle;
    if (description !== undefined) goal.description = description;
    if (targetAmount !== undefined) goal.targetAmount = targetAmount;
    if (currentAmount !== undefined) goal.currentAmount = currentAmount;
    if (deadline) goal.deadline = deadline;
    if (status) goal.status = status;

    await goal.save();

    res.status(200).json({
      success: true,
      message: 'Goal updated successfully',
      data: goal,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating goal',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Delete goal
 * @route   DELETE /api/goals/:id
 * @access  Private
 */
export const deleteGoal = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!goal) {
      res.status(404).json({
        success: false,
        message: 'Goal not found',
      });
      return;
    }

    await goal.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Goal deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting goal',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Update goal progress (add amount)
 * @route   PATCH /api/goals/:id/progress
 * @access  Private
 */
export const updateGoalProgress = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      res.status(400).json({
        success: false,
        message: 'Please provide a valid amount',
      });
      return;
    }

    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user?._id,
    });

    if (!goal) {
      res.status(404).json({
        success: false,
        message: 'Goal not found',
      });
      return;
    }

    goal.currentAmount += amount;
    await goal.save();

    res.status(200).json({
      success: true,
      message: 'Goal progress updated successfully',
      data: goal,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating goal progress',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get goal statistics
 * @route   GET /api/goals/stats/summary
 * @access  Private
 */
export const getGoalStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?._id;

    const totalGoals = await Goal.countDocuments({ userId });
    const achievedGoals = await Goal.countDocuments({
      userId,
      status: 'achieved',
    });
    const inProgressGoals = await Goal.countDocuments({
      userId,
      status: 'in progress',
    });

    const goals = await Goal.find({ userId });

    const totalTargetAmount = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalCurrentAmount = goals.reduce(
      (sum, g) => sum + g.currentAmount,
      0
    );

    const overallProgress =
      totalTargetAmount > 0
        ? Math.round((totalCurrentAmount / totalTargetAmount) * 100)
        : 0;

    res.status(200).json({
      success: true,
      data: {
        totalGoals,
        achievedGoals,
        inProgressGoals,
        totalTargetAmount,
        totalCurrentAmount,
        overallProgress,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching goal statistics',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
