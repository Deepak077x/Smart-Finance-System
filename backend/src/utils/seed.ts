import mongoose from 'mongoose';
import { config } from 'dotenv';
import { User, Expense, Budget, Goal } from '../models';
import { logger } from './logger';

config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smartfin';

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@smartfin.com',
    password: 'admin123',
    role: 'admin',
    status: 'active',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
    status: 'active',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'user123',
    role: 'user',
    status: 'active',
  },
  {
    name: 'Bob Wilson',
    email: 'bob@example.com',
    password: 'user123',
    role: 'user',
    status: 'active',
  },
];

const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Healthcare', 'Education'];

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    logger.info('MongoDB Connected for seeding');
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Error: ${error.message}`);
    }
    process.exit(1);
  }
};

// Import data
const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Expense.deleteMany({});
    await Budget.deleteMany({});
    await Goal.deleteMany({});

    logger.info('Existing data cleared');

    // Create users
    const createdUsers = await User.create(users);
    logger.info('Users created');

    // Get regular users (skip admin)
    const regularUsers = createdUsers.filter((user) => user.role === 'user');

    // Create expenses for each user
    for (const user of regularUsers) {
      const expenses = [];
      
      // Generate 10 expenses per user with varying dates in the last 3 months
      for (let i = 0; i < 10; i++) {
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        const randomAmount = Math.floor(Math.random() * 500) + 50;
        const randomDaysAgo = Math.floor(Math.random() * 90);
        const expenseDate = new Date();
        expenseDate.setDate(expenseDate.getDate() - randomDaysAgo);

        expenses.push({
          userId: user._id,
          amount: randomAmount,
          category: randomCategory,
          date: expenseDate,
          notes: `Sample expense for ${randomCategory}`,
        });
      }

      await Expense.create(expenses);
      logger.info(`Expenses created for ${user.name}`);
    }

    // Create budgets for each user
    for (const user of regularUsers) {
      const budgets = [];
      
      // Create 2-3 budgets per user
      const selectedCategories = categories.slice(0, Math.floor(Math.random() * 2) + 2);
      
      for (const category of selectedCategories) {
        const budgetAmount = Math.floor(Math.random() * 2000) + 1000;
        
        // Calculate spent amount from expenses
        const expenses = await Expense.aggregate([
          {
            $match: {
              userId: user._id,
              category,
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$amount' },
            },
          },
        ]);

        const spentAmount = expenses.length > 0 ? expenses[0].total : 0;

        budgets.push({
          userId: user._id,
          category,
          budgetAmount,
          duration: 'Month',
          spentAmount,
        });
      }

      await Budget.create(budgets);
      logger.info(`Budgets created for ${user.name}`);
    }

    // Create goals for each user
    for (const user of regularUsers) {
      const goals = [];
      
      // Create 2-3 goals per user
      const goalTemplates = [
        {
          goalTitle: 'Emergency Fund',
          description: 'Build a 6-month emergency fund',
          targetAmount: 10000,
          currentAmount: Math.floor(Math.random() * 5000),
        },
        {
          goalTitle: 'Vacation Savings',
          description: 'Save for a dream vacation',
          targetAmount: 3000,
          currentAmount: Math.floor(Math.random() * 2000),
        },
        {
          goalTitle: 'New Laptop',
          description: 'Save for a new laptop',
          targetAmount: 1500,
          currentAmount: 1500, // This one will be achieved
        },
        {
          goalTitle: 'Car Down Payment',
          description: 'Save for a car down payment',
          targetAmount: 5000,
          currentAmount: Math.floor(Math.random() * 2000),
        },
      ];

      const selectedGoals = goalTemplates
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 2) + 2);

      for (const goalTemplate of selectedGoals) {
        const deadline = new Date();
        deadline.setMonth(deadline.getMonth() + Math.floor(Math.random() * 12) + 6);

        const status = goalTemplate.currentAmount >= goalTemplate.targetAmount ? 'achieved' : 'in progress';

        goals.push({
          userId: user._id,
          ...goalTemplate,
          deadline,
          status,
        });
      }

      await Goal.create(goals);
      logger.info(`Goals created for ${user.name}`);
    }

    logger.info('✅ Data import successful!');
    logger.info('\n📊 Summary:');
    logger.info(`Users: ${await User.countDocuments()}`);
    logger.info(`Expenses: ${await Expense.countDocuments()}`);
    logger.info(`Budgets: ${await Budget.countDocuments()}`);
    logger.info(`Goals: ${await Goal.countDocuments()}`);
    logger.info('\n🔑 Login Credentials:');
    logger.info('Admin: admin@smartfin.com / admin123');
    logger.info('User: john@example.com / user123');
    
    process.exit(0);
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Error: ${error.message}`);
    }
    process.exit(1);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Expense.deleteMany({});
    await Budget.deleteMany({});
    await Goal.deleteMany({});

    logger.info('✅ Data deletion successful!');
    process.exit(0);
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Error: ${error.message}`);
    }
    process.exit(1);
  }
};

// Check command line arguments
if (process.argv[2] === '-d') {
  deleteData();
} else {
  importData();
}
