import axios from '../lib/axios';
import type { Expense, ExpenseInput, ExpenseStats, ApiResponse } from '../types';

export const expenseService = {
  // Get all expenses
  getExpenses: async (params?: {
    category?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<ApiResponse<Expense[]>> => {
    const response = await axios.get<ApiResponse<Expense[]>>('/expenses', { params });
    return response.data;
  },

  // Get single expense
  getExpense: async (id: string): Promise<ApiResponse<Expense>> => {
    const response = await axios.get<ApiResponse<Expense>>(`/expenses/${id}`);
    return response.data;
  },

  // Create expense
  createExpense: async (data: ExpenseInput): Promise<ApiResponse<Expense>> => {
    const response = await axios.post<ApiResponse<Expense>>('/expenses', data);
    return response.data;
  },

  // Update expense
  updateExpense: async (id: string, data: Partial<ExpenseInput>): Promise<ApiResponse<Expense>> => {
    const response = await axios.put<ApiResponse<Expense>>(`/expenses/${id}`, data);
    return response.data;
  },

  // Delete expense
  deleteExpense: async (id: string): Promise<ApiResponse<void>> => {
    const response = await axios.delete<ApiResponse<void>>(`/expenses/${id}`);
    return response.data;
  },

  // Get expense statistics
  getExpenseStats: async (): Promise<ApiResponse<ExpenseStats>> => {
    const response = await axios.get<ApiResponse<ExpenseStats>>('/expenses/stats/summary');
    return response.data;
  },
};
