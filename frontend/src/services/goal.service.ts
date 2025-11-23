import axios from '../lib/axios';
import type { Goal, GoalInput, GoalStats, ApiResponse } from '../types';

export const goalService = {
  // Get all goals
  getGoals: async (params?: {
    status?: string;
  }): Promise<ApiResponse<Goal[]>> => {
    const response = await axios.get<ApiResponse<Goal[]>>('/goals', { params });
    return response.data;
  },

  // Get single goal
  getGoal: async (id: string): Promise<ApiResponse<Goal>> => {
    const response = await axios.get<ApiResponse<Goal>>(`/goals/${id}`);
    return response.data;
  },

  // Create goal
  createGoal: async (data: GoalInput): Promise<ApiResponse<Goal>> => {
    const response = await axios.post<ApiResponse<Goal>>('/goals', data);
    return response.data;
  },

  // Update goal
  updateGoal: async (id: string, data: Partial<GoalInput>): Promise<ApiResponse<Goal>> => {
    const response = await axios.put<ApiResponse<Goal>>(`/goals/${id}`, data);
    return response.data;
  },

  // Delete goal
  deleteGoal: async (id: string): Promise<ApiResponse<void>> => {
    const response = await axios.delete<ApiResponse<void>>(`/goals/${id}`);
    return response.data;
  },

  // Update goal progress
  updateGoalProgress: async (id: string, amount: number): Promise<ApiResponse<Goal>> => {
    const response = await axios.patch<ApiResponse<Goal>>(`/goals/${id}/progress`, { amount });
    return response.data;
  },

  // Get goal statistics
  getGoalStats: async (): Promise<ApiResponse<GoalStats>> => {
    const response = await axios.get<ApiResponse<GoalStats>>('/goals/stats/summary');
    return response.data;
  },
};
