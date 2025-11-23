import axios from '../lib/axios';
import type { ApiResponse } from '../types';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
  createdAt: string;
  updatedAt: string;
}

export interface UserFilters {
  search?: string;
  role?: 'admin' | 'user';
  status?: 'active' | 'suspended';
  page?: number;
  limit?: number;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  role?: 'admin' | 'user';
  status?: 'active' | 'suspended';
}

export const adminService = {
  // User Management
  getUsers: async (filters: UserFilters = {}): Promise<ApiResponse<User[]>> => {
    const params = new URLSearchParams();
    
    if (filters.search) params.append('search', filters.search);
    if (filters.role) params.append('role', filters.role);
    if (filters.status) params.append('status', filters.status);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    
    const response = await axios.get(`/admin/users?${params.toString()}`);
    return response.data;
  },

  getUser: async (userId: string): Promise<ApiResponse<User>> => {
    const response = await axios.get(`/admin/users/${userId}`);
    return response.data;
  },

  createUser: async (userData: CreateUserData): Promise<ApiResponse<User>> => {
    const response = await axios.post('/admin/users', userData);
    return response.data;
  },

  updateUser: async (
    userId: string, 
    userData: UpdateUserData
  ): Promise<ApiResponse<User>> => {
    const response = await axios.put(`/admin/users/${userId}`, userData);
    return response.data;
  },

  deleteUser: async (userId: string): Promise<ApiResponse<null>> => {
    const response = await axios.delete(`/admin/users/${userId}`);
    return response.data;
  },

  // Dashboard Stats
  getDashboardStats: async (): Promise<ApiResponse<any>> => {
    const response = await axios.get('/admin/dashboard-stats');
    return response.data;
  },

  // Settings
  getSettings: async (): Promise<ApiResponse<any>> => {
    const response = await axios.get('/admin/settings');
    return response.data;
  },

  updateSettings: async (settings: any): Promise<ApiResponse<any>> => {
    const response = await axios.put('/admin/settings', settings);
    return response.data;
  },

  // Security Logs
  getSecurityLogs: async (): Promise<ApiResponse<any[]>> => {
    const response = await axios.get('/admin/security-logs');
    return response.data;
  },
};
