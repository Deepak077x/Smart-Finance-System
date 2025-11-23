import mongoose, { Schema, Model } from 'mongoose';
import { IExpense } from '../interfaces/expense.interface';

const ExpenseSchema: Schema<IExpense> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Food',
        'Travel',
        'Bills',
        'Shopping',
        'Entertainment',
        'Healthcare',
        'Education',
        'Other',
      ],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Create compound indexes for better query performance
ExpenseSchema.index({ userId: 1, date: -1 });
ExpenseSchema.index({ userId: 1, category: 1 });
ExpenseSchema.index({ date: -1 });

const Expense: Model<IExpense> = mongoose.model<IExpense>(
  'Expense',
  ExpenseSchema
);

export default Expense;
