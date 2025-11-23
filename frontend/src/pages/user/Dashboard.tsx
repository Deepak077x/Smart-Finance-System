import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../lib/axios';
import { CurrencyDollarIcon, ChartBarIcon, TrophyIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface DashboardData {
  expenses: {
    totalExpenses: number;
    monthlyExpenses: number;
    byCategory: Array<{ _id: string; total: number; count: number }>;
  };
  budgets: {
    totalBudget: number;
    totalSpent: number;
    totalRemaining: number;
    utilizationRate: number;
    overBudgetCount: number;
  };
  goals: {
    totalGoals: number;
    achievedGoals: number;
    inProgressGoals: number;
    overallProgress: number;
  };
}

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [expensesRes, budgetsRes, goalsRes] = await Promise.all([
        axios.get('/expenses/stats/summary'),
        axios.get('/budgets/stats/summary'),
        axios.get('/goals/stats/summary'),
      ]);

      setData({
        expenses: expensesRes.data.data || { totalExpenses: 0, monthlyExpenses: 0, byCategory: [] },
        budgets: budgetsRes.data.data || { totalBudget: 0, totalSpent: 0, totalRemaining: 0, utilizationRate: 0, overBudgetCount: 0 },
        goals: goalsRes.data.data || { totalGoals: 0, achievedGoals: 0, inProgressGoals: 0, overallProgress: 0 },
      });
    } catch (error: any) {
      toast.error('Failed to load dashboard data');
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

  const stats = [
    {
      name: 'Total Expenses',
      value: `$${data?.expenses.totalExpenses.toFixed(2) || '0.00'}`,
      icon: CurrencyDollarIcon,
      color: 'bg-blue-500',
      link: '/expenses',
    },
    {
      name: 'Monthly Expenses',
      value: `$${data?.expenses.monthlyExpenses.toFixed(2) || '0.00'}`,
      icon: ArrowTrendingUpIcon,
      color: 'bg-green-500',
      link: '/expenses',
    },
    {
      name: 'Budget Utilization',
      value: `${data?.budgets.utilizationRate.toFixed(0) || '0'}%`,
      icon: ChartBarIcon,
      color: 'bg-yellow-500',
      link: '/budgets',
    },
    {
      name: 'Goals Progress',
      value: `${data?.goals.overallProgress.toFixed(0) || '0'}%`,
      icon: TrophyIcon,
      color: 'bg-purple-500',
      link: '/goals',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            to={stat.link}
            className="transform overflow-hidden rounded-lg bg-white p-6 shadow transition-transform hover:scale-105"
          >
            <div className="flex items-center">
              <div className={`rounded-lg p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Expenses by Category */}
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Expenses by Category</h2>
          {data?.expenses.byCategory.length === 0 ? (
            <p className="text-center text-gray-500">No expense data available</p>
          ) : (
            <div className="space-y-3">
              {data?.expenses.byCategory.slice(0, 5).map((cat) => (
                <div key={cat._id} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{cat._id}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">{cat.count} items</span>
                    <span className="text-sm font-bold text-gray-900">${cat.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Budget Overview */}
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Budget Overview</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Budget</span>
              <span className="text-sm font-bold text-gray-900">${data?.budgets.totalBudget.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Spent</span>
              <span className="text-sm font-bold text-gray-900">${data?.budgets.totalSpent.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Remaining</span>
              <span className="text-sm font-bold text-green-600">${data?.budgets.totalRemaining.toFixed(2)}</span>
            </div>
            <div className="mt-4">
              <div className="h-4 w-full rounded-full bg-gray-200">
                <div
                  className={`h-4 rounded-full ${
                    (data?.budgets.utilizationRate || 0) > 90 ? 'bg-red-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${Math.min(data?.budgets.utilizationRate || 0, 100)}%` }}
                ></div>
              </div>
              <p className="mt-2 text-center text-xs text-gray-500">
                {data?.budgets.utilizationRate.toFixed(0)}% utilized
              </p>
            </div>
          </div>
        </div>

        {/* Goals Summary */}
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Goals Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Goals</span>
              <span className="text-sm font-bold text-gray-900">{data?.goals.totalGoals}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">In Progress</span>
              <span className="text-sm font-bold text-blue-600">{data?.goals.inProgressGoals}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Achieved</span>
              <span className="text-sm font-bold text-green-600">{data?.goals.achievedGoals}</span>
            </div>
            <div className="mt-4">
              <div className="h-4 w-full rounded-full bg-gray-200">
                <div
                  className="h-4 rounded-full bg-purple-500"
                  style={{ width: `${Math.min(data?.goals.overallProgress || 0, 100)}%` }}
                ></div>
              </div>
              <p className="mt-2 text-center text-xs text-gray-500">
                {data?.goals.overallProgress.toFixed(0)}% overall progress
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Quick Actions</h2>
          <div className="space-y-2">
            <Link
              to="/expenses"
              className="block rounded-lg bg-blue-50 p-3 text-center text-sm font-medium text-blue-600 hover:bg-blue-100"
            >
              Add New Expense
            </Link>
            <Link
              to="/budgets"
              className="block rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-600 hover:bg-green-100"
            >
              Create Budget
            </Link>
            <Link
              to="/goals"
              className="block rounded-lg bg-purple-50 p-3 text-center text-sm font-medium text-purple-600 hover:bg-purple-100"
            >
              Set New Goal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
