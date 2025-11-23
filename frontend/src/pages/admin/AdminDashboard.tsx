import React, { useEffect, useState } from 'react';
import axios from '../../lib/axios';
import toast from 'react-hot-toast';
import { UsersIcon, CurrencyDollarIcon, ChartBarIcon, TrophyIcon } from '@heroicons/react/24/outline';

interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalExpenses: number;
  totalBudgets: number;
  totalGoals: number;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/admin/dashboard-stats');
      setStats(response.data.data);
    } catch (error: any) {
      toast.error('Failed to load statistics');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  const statCards = [
    {
      name: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: UsersIcon,
      color: 'bg-blue-500',
    },
    {
      name: 'Active Users',
      value: stats?.activeUsers || 0,
      icon: UsersIcon,
      color: 'bg-green-500',
    },
    {
      name: 'Total Expenses',
      value: stats?.totalExpenses || 0,
      icon: CurrencyDollarIcon,
      color: 'bg-yellow-500',
    },
    {
      name: 'Total Budgets',
      value: stats?.totalBudgets || 0,
      icon: ChartBarIcon,
      color: 'bg-purple-500',
    },
    {
      name: 'Total Goals',
      value: stats?.totalGoals || 0,
      icon: TrophyIcon,
      color: 'bg-pink-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {statCards.map((stat) => (
          <div key={stat.name} className="overflow-hidden rounded-lg bg-white p-6 shadow">
            <div className="flex items-center">
              <div className={`rounded-lg p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* System Overview */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-900">System Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers || 0}</p>
              </div>
              <UsersIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-green-600">{stats?.activeUsers || 0}</p>
              </div>
              <UsersIcon className="h-8 w-8 text-green-500" />
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Quick Actions</h2>
          <div className="space-y-2">
            <a
              href="/admin/users"
              className="block rounded-lg bg-blue-50 p-3 text-center text-sm font-medium text-blue-600 hover:bg-blue-100"
            >
              Manage Users
            </a>
            <a
              href="/admin/settings"
              className="block rounded-lg bg-purple-50 p-3 text-center text-sm font-medium text-purple-600 hover:bg-purple-100"
            >
              System Settings
            </a>
            <a
              href="/admin/security"
              className="block rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-600 hover:bg-red-100"
            >
              View Security Logs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
