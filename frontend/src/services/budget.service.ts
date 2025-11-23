import axios from '../lib/axios';
import type { Budget, BudgetInput, BudgetStats, ApiResponse } from '../types';

export const budgetService = {
  // Get all budgets
  getBudgets: async (params?: {
    category?: string;
    duration?: string;
  }): Promise<ApiResponse<Budget[]>> => {
    const response = await axios.get<ApiResponse<Budget[]>>('/budgets', { params });
    return response.data;
  },

  // Get single budget
  getBudget: async (id: string): Promise<ApiResponse<Budget>> => {
    const response = await axios.get<ApiResponse<Budget>>(`/budgets/${id}`);
    return response.data;
  },

  // Create budget
  createBudget: async (data: BudgetInput): Promise<ApiResponse<Budget>> => {
    const response = await axios.post<ApiResponse<Budget>>('/budgets', data);
    return response.data;
  },

  // Update budget
  updateBudget: async (id: string, data: Partial<BudgetInput>): Promise<ApiResponse<Budget>> => {
    const response = await axios.put<ApiResponse<Budget>>(`/budgets/${id}`, data);
    return response.data;
  },

  // Delete budget
  deleteBudget: async (id: string): Promise<ApiResponse<void>> => {
    const response = await axios.delete<ApiResponse<void>>(`/budgets/${id}`);
    return response.data;
  },

  // Get budget statistics
  getBudgetStats: async (): Promise<ApiResponse<BudgetStats>> => {
    const response = await axios.get<ApiResponse<BudgetStats>>('/budgets/stats/summary');
    return response.data;
  },
};
