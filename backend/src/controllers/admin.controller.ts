import { Request, Response } from 'express';

/**
 * @desc    Get system settings (Mock)
 * @route   GET /api/admin/settings
 * @access  Private/Admin
 */
export const getSettings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Mock settings data
    const settings = {
      siteName: 'SmartFin - Finance Management System',
      maintenanceMode: false,
      allowRegistration: true,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      passwordMinLength: 6,
      enableEmailNotifications: true,
      enableTwoFactorAuth: false,
      currency: 'USD',
      dateFormat: 'YYYY-MM-DD',
      timeZone: 'UTC',
    };

    res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching settings',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Update system settings (Mock)
 * @route   PUT /api/admin/settings
 * @access  Private/Admin
 */
export const updateSettings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const updatedSettings = req.body;

    res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      data: updatedSettings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating settings',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get security logs (Mock)
 * @route   GET /api/admin/security-logs
 * @access  Private/Admin
 */
export const getSecurityLogs = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Mock security logs data
    const logs = [
      {
        id: 1,
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        event: 'Login Success',
        user: 'admin@example.com',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0',
        severity: 'info',
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        event: 'Failed Login Attempt',
        user: 'unknown@example.com',
        ipAddress: '192.168.1.105',
        userAgent: 'Mozilla/5.0',
        severity: 'warning',
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        event: 'Password Changed',
        user: 'user@example.com',
        ipAddress: '192.168.1.110',
        userAgent: 'Mozilla/5.0',
        severity: 'info',
      },
      {
        id: 4,
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        event: 'Account Suspended',
        user: 'suspended@example.com',
        ipAddress: '192.168.1.115',
        userAgent: 'Admin Panel',
        severity: 'critical',
      },
      {
        id: 5,
        timestamp: new Date(Date.now() - 1000 * 60 * 240),
        event: 'User Created',
        user: 'newuser@example.com',
        ipAddress: '192.168.1.120',
        userAgent: 'Admin Panel',
        severity: 'info',
      },
    ];

    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching security logs',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * @desc    Get dashboard statistics (Admin)
 * @route   GET /api/admin/dashboard-stats
 * @access  Private/Admin
 */
export const getDashboardStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const User = (await import('../models/User.model')).default;
    const Expense = (await import('../models/Expense.model')).default;
    const Budget = (await import('../models/Budget.model')).default;
    const Goal = (await import('../models/Goal.model')).default;

    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'active' });
    const totalExpenses = await Expense.countDocuments();
    const totalBudgets = await Budget.countDocuments();
    const totalGoals = await Goal.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        activeUsers,
        totalExpenses,
        totalBudgets,
        totalGoals,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
