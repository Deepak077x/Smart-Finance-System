import React, { useEffect, useState } from 'react';
import axios from '../../lib/axios';
import toast from 'react-hot-toast';
import { PlusIcon, PencilIcon, TrashIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { Goal, GoalInput } from '../../types';
import { format } from 'date-fns';

export const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  
  const [formData, setFormData] = useState<GoalInput>({
    goalTitle: '',
    description: '',
    targetAmount: 0,
    currentAmount: 0,
    deadline: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
  });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await axios.get('/goals');
      setGoals(response.data.data || []);
    } catch (error: any) {
      toast.error('Failed to load goals');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingGoal) {
        await axios.put(`/goals/${editingGoal._id}`, formData);
        toast.success('Goal updated successfully');
      } else {
        await axios.post('/goals', formData);
        toast.success('Goal created successfully');
      }
      fetchGoals();
      closeModal();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this goal?')) return;
    
    try {
      await axios.delete(`/goals/${id}`);
      toast.success('Goal deleted successfully');
      fetchGoals();
    } catch (error: any) {
      toast.error('Failed to delete goal');
    }
  };

  const openModal = (goal?: Goal) => {
    if (goal) {
      setEditingGoal(goal);
      setFormData({
        goalTitle: goal.goalTitle,
        description: goal.description || '',
        targetAmount: goal.targetAmount,
        currentAmount: goal.currentAmount,
        deadline: format(new Date(goal.deadline), 'yyyy-MM-dd'),
      });
    } else {
      setEditingGoal(null);
      setFormData({
        goalTitle: '',
        description: '',
        targetAmount: 0,
        currentAmount: 0,
        deadline: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingGoal(null);
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return 'bg-green-500';
    if (progress >= 75) return 'bg-blue-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-gray-400';
  };

  const inProgressGoals = goals.filter(g => g.status === 'in progress');
  const achievedGoals = goals.filter(g => g.status === 'achieved');

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Financial Goals</h1>
        <button
          onClick={() => openModal()}
          className="flex items-center space-x-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Set New Goal</span>
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="rounded-lg bg-white p-12 text-center shadow">
          <p className="text-gray-500">No goals found. Set your first financial goal!</p>
        </div>
      ) : (
        <>
          {/* In Progress Goals */}
          {inProgressGoals.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-bold text-gray-900">In Progress</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {inProgressGoals.map((goal) => (
                  <div key={goal._id} className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{goal.goalTitle}</h3>
                          {goal.description && (
                            <p className="mt-1 text-sm text-gray-600">{goal.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="mb-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Target</span>
                          <span className="font-bold text-gray-900">${goal.targetAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Current</span>
                          <span className="font-bold text-gray-900">${goal.currentAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Remaining</span>
                          <span className="font-bold text-blue-600">
                            ${(goal.targetAmount - goal.currentAmount).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Deadline</span>
                          <span className="text-gray-900">{format(new Date(goal.deadline), 'MMM dd, yyyy')}</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="mb-1 flex justify-between text-xs text-gray-600">
                          <span>Progress</span>
                          <span>{goal.progress}%</span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                          <div
                            className={`h-full transition-all ${getProgressColor(goal.progress)}`}
                            style={{ width: `${Math.min(goal.progress, 100)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => openModal(goal)}
                          className="rounded p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(goal._id)}
                          className="rounded p-2 text-red-600 hover:bg-red-50"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achieved Goals */}
          {achievedGoals.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-bold text-gray-900">Achieved</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {achievedGoals.map((goal) => (
                  <div key={goal._id} className="overflow-hidden rounded-lg bg-green-50 shadow">
                    <div className="p-6">
                      <div className="mb-4 flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          <CheckCircleIcon className="h-6 w-6 text-green-600" />
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">{goal.goalTitle}</h3>
                            {goal.description && (
                              <p className="mt-1 text-sm text-gray-600">{goal.description}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mb-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Target Amount</span>
                          <span className="font-bold text-gray-900">${goal.targetAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Achieved on</span>
                          <span className="text-gray-900">{format(new Date(goal.updatedAt), 'MMM dd, yyyy')}</span>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleDelete(goal._id)}
                          className="rounded p-2 text-red-600 hover:bg-red-50"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">
              {editingGoal ? 'Edit Goal' : 'Set New Goal'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Goal Title</label>
                <input
                  type="text"
                  required
                  value={formData.goalTitle}
                  onChange={(e) => setFormData({ ...formData, goalTitle: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g., Buy a new car"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description (Optional)</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Add more details..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Target Amount</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  min="0"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: parseFloat(e.target.value) })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Current Amount</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  min="0"
                  value={formData.currentAmount}
                  onChange={(e) => setFormData({ ...formData, currentAmount: parseFloat(e.target.value) })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Deadline</label>
                <input
                  type="date"
                  required
                  min={format(new Date(), 'yyyy-MM-dd')}
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  {editingGoal ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
