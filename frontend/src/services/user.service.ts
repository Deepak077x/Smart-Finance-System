import axios from '../lib/axios';
import type { User, UserStats, ApiResponse } from '../types';

export const userService = {
  // Get all users (Admin only)
  getUsers: async (params?: {
    role?: string;
    status?: string;
    search?: string;
  }): Promise<ApiResponse<User[]>> => {
    const response = await axios.get<ApiResponse<User[]>>('/users', { params });
    return response.data;
  },

  // Get single user (Admin only)
  getUser: async (id: string): Promise<ApiResponse<User>> => {
    const response = await axios.get<ApiResponse<User>>(`/users/${id}`);
    return response.data;
  },

  // Create user (Admin only)
  createUser: async (data: {
    name: string;
    email: string;
    password: string;
    role?: string;
    status?: string;
  }): Promise<ApiResponse<User>> => {
    const response = await axios.post<ApiResponse<User>>('/users', data);
    return response.data;
  },

  // Update user (Admin only)
  updateUser: async (id: string, data: {
    name?: string;
    email?: string;
    role?: string;
    status?: string;
  }): Promise<ApiResponse<User>> => {
    const response = await axios.put<ApiResponse<User>>(`/users/${id}`, data);
    return response.data;
  },

  // Delete user (Admin only)
  deleteUser: async (id: string): Promise<ApiResponse<void>> => {
    const response = await axios.delete<ApiResponse<void>>(`/users/${id}`);
    return response.data;
  },

  // Get user statistics (Admin only)
  getUserStats: async (): Promise<ApiResponse<UserStats>> => {
    const response = await axios.get<ApiResponse<UserStats>>('/users/stats');
    return response.data;
  },
};
