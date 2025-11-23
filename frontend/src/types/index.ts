// User Types
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data: {
    user: User;
    token: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role?: 'admin' | 'user';
}

// Expense Types
export interface Expense {
  _id: string;
  userId: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type ExpenseCategory =
  | 'Food'
  | 'Travel'
  | 'Bills'
  | 'Shopping'
  | 'Entertainment'
  | 'Healthcare'
  | 'Education'
  | 'Other';

export interface ExpenseInput {
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
}

export interface ExpenseStats {
  totalExpenses: number;
  monthlyExpenses: number;
  byCategory: Array<{
    _id: string;
    total: number;
    count: number;
  }>;
}

// Budget Types
export interface Budget {
  _id: string;
  userId: string;
  category: ExpenseCategory;
  budgetAmount: number;
  duration: BudgetDuration;
  spentAmount: number;
  remaining: number;
  percentage: number;
  createdAt: string;
  updatedAt: string;
}

export type BudgetDuration = 'Month' | 'Quarter' | 'Year';

export interface BudgetInput {
  category: ExpenseCategory;
  budgetAmount: number;
  duration: BudgetDuration;
}

export interface BudgetStats {
  totalBudget: number;
  totalSpent: number;
  totalRemaining: number;
  utilizationRate: number;
  totalCategories: number;
  overBudgetCount: number;
  budgets: Array<{
    category: string;
    budgetAmount: number;
    spentAmount: number;
    remaining: number;
    percentage: number;
  }>;
}

// Goal Types
export interface Goal {
  _id: string;
  userId: string;
  goalTitle: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  status: GoalStatus;
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export type GoalStatus = 'in progress' | 'achieved';

export interface GoalInput {
  goalTitle: string;
  description?: string;
  targetAmount: number;
  currentAmount?: number;
  deadline: string;
}

export interface GoalStats {
  totalGoals: number;
  achievedGoals: number;
  inProgressGoals: number;
  totalTargetAmount: number;
  totalCurrentAmount: number;
  overallProgress: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
  error?: string;
}

// Dashboard Stats
export interface DashboardStats {
  expenses: ExpenseStats;
  budgets: BudgetStats;
  goals: GoalStats;
}

// User Management (Admin)
export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  adminUsers: number;
  regularUsers: number;
}
