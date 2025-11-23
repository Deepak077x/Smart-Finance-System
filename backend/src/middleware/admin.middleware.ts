import { Request, Response, NextFunction } from 'express';
import { IUser } from '../interfaces/user.interface';
import { logger } from '../utils/logger';

// Extend Express Request type to include user
interface IRequestWithUser extends Request {
  user?: IUser;
}

/**
 * Middleware to check if the authenticated user is an admin
 */
export const isAdmin = (req: IRequestWithUser, res: Response, next: NextFunction) => {
  try {
    // Check if user exists and has admin role
    if (!req.user) {
      logger.warn('Unauthorized: No user in request');
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    if (req.user.role !== 'admin') {
      logger.warn(`Forbidden: User ${req.user._id} attempted to access admin route`);
      return res.status(403).json({ success: false, message: 'Access denied. Admin privileges required.' });
    }

    next();
  } catch (error) {
    logger.error('Admin middleware error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * Middleware to check if the authenticated user is the same as the requested user or an admin
 */
export const isAdminOrSelf = (req: IRequestWithUser, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      logger.warn('Unauthorized: No user in request');
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    // Allow if user is admin or accessing their own data
    if (req.user.role === 'admin' || req.user._id.toString() === req.params.id) {
      return next();
    }

    logger.warn(`Forbidden: User ${req.user._id} attempted to access another user's data`);
    return res.status(403).json({ success: false, message: 'Access denied' });
  } catch (error) {
    logger.error('Admin or self middleware error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
