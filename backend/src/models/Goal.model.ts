import mongoose, { Schema, Model } from 'mongoose';
import { IGoal } from '../interfaces/goal.interface';

const GoalSchema: Schema<IGoal> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    goalTitle: {
      type: String,
      required: [true, 'Goal title is required'],
      trim: true,
      maxlength: [100, 'Goal title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    targetAmount: {
      type: Number,
      required: [true, 'Target amount is required'],
      min: [0, 'Target amount cannot be negative'],
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: [0, 'Current amount cannot be negative'],
    },
    deadline: {
      type: Date,
      required: [true, 'Deadline is required'],
      validate: {
        validator: function (value: Date) {
          return value > new Date();
        },
        message: 'Deadline must be in the future',
      },
    },
    status: {
      type: String,
      enum: ['in progress', 'achieved'],
      default: 'in progress',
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

// Virtual for progress percentage
GoalSchema.virtual('progress').get(function () {
  if (this.targetAmount === 0) return 0;
  const progress = Math.round((this.currentAmount / this.targetAmount) * 100);
  return Math.min(progress, 100); // Cap at 100%
});

// Automatically update status when target is reached
GoalSchema.pre('save', function (next) {
  if (this.currentAmount >= this.targetAmount) {
    this.status = 'achieved';
  }
  next();
});

// Create compound indexes
GoalSchema.index({ userId: 1, status: 1 });
GoalSchema.index({ userId: 1, deadline: 1 });

const Goal: Model<IGoal> = mongoose.model<IGoal>('Goal', GoalSchema);

export default Goal;
