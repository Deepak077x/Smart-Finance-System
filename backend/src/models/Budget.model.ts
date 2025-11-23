import mongoose, { Schema, Model } from 'mongoose';
import { IBudget } from '../interfaces/budget.interface';

const BudgetSchema: Schema<IBudget> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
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
    budgetAmount: {
      type: Number,
      required: [true, 'Budget amount is required'],
      min: [0, 'Budget amount cannot be negative'],
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      enum: ['Month', 'Quarter', 'Year'],
      default: 'Month',
    },
    spentAmount: {
      type: Number,
      default: 0,
      min: [0, 'Spent amount cannot be negative'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
    toObject: { virtuals: true },
  }
);

// Virtual for remaining budget
BudgetSchema.virtual('remaining').get(function () {
  return this.budgetAmount - this.spentAmount;
});

// Virtual for budget utilization percentage
BudgetSchema.virtual('percentage').get(function () {
  if (this.budgetAmount === 0) return 0;
  return Math.round((this.spentAmount / this.budgetAmount) * 100);
});

// Create compound indexes
BudgetSchema.index({ userId: 1, category: 1 }, { unique: true });
BudgetSchema.index({ userId: 1, duration: 1 });

const Budget: Model<IBudget> = mongoose.model<IBudget>('Budget', BudgetSchema);

export default Budget;
