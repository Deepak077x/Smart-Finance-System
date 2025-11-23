import { Document, Types } from 'mongoose';

export interface IGoal extends Document {
  _id: string;
  userId: Types.ObjectId | string;
  goalTitle: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  status: 'in progress' | 'achieved';
  createdAt: Date;
  updatedAt: Date;
}

export interface IGoalInput {
  userId: string;
  goalTitle: string;
  description?: string;
  targetAmount: number;
  currentAmount?: number;
  deadline: Date;
  status?: 'in progress' | 'achieved';
}

export interface IGoalResponse {
  _id: string;
  userId: string;
  goalTitle: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  status: 'in progress' | 'achieved';
  progress: number;
  createdAt: Date;
}

export type GoalStatus = 'in progress' | 'achieved';
