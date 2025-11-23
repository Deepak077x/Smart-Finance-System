import { Document, Types } from 'mongoose';

export interface IBudget extends Document {
  _id: string;
  userId: Types.ObjectId | string;
  category: string;
  budgetAmount: number;
  duration: 'Month' | 'Quarter' | 'Year';
  spentAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBudgetInput {
  userId: string;
  category: string;
  budgetAmount: number;
  duration: 'Month' | 'Quarter' | 'Year';
  spentAmount?: number;
}

export interface IBudgetResponse {
  _id: string;
  userId: string;
  category: string;
  budgetAmount: number;
  duration: 'Month' | 'Quarter' | 'Year';
  spentAmount: number;
  remaining: number;
  percentage: number;
  createdAt: Date;
}

export type BudgetDuration = 'Month' | 'Quarter' | 'Year';
