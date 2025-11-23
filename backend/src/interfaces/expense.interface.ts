import { Document, Types } from 'mongoose';

export interface IExpense extends Document {
  _id: string;
  userId: Types.ObjectId | string;
  amount: number;
  category: string;
  date: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IExpenseInput {
  userId: string;
  amount: number;
  category: string;
  date: Date;
  notes?: string;
}

export interface IExpenseResponse {
  _id: string;
  userId: string;
  amount: number;
  category: string;
  date: Date;
  notes?: string;
  createdAt: Date;
}

export type ExpenseCategory = 
  | 'Food' 
  | 'Travel' 
  | 'Bills' 
  | 'Shopping' 
  | 'Entertainment'
  | 'Healthcare'
  | 'Education'
  | 'Other';
