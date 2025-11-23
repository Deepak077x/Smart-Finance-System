# SmartFin - Finance Management Platform 🚀

## Project Status: ✅ COMPLETE

A full-stack personal finance management system built with **React**, **TypeScript**, **Node.js**, **Express**, and **MongoDB**.

---

## 🎯 Features Implemented

### User Features
- ✅ **Authentication**: Secure login/registration with JWT tokens and bcrypt password hashing
- ✅ **Dashboard Overview**: View summary statistics, charts, and quick actions
- ✅ **Expense Tracking**: Add, edit, delete, search, and filter expenses by category
- ✅ **Budget Management**: Create budgets per category, track spending vs budget, visual progress bars
- ✅ **Financial Goals**: Set goals with target amounts, track progress, deadline management

### Admin Features
- ✅ **User Management**: Full CRUD operations for users (create, read, update, delete)
- ✅ **User Search & Filters**: Filter by role, status, and search by name/email
- ✅ **System Settings**: Configure site settings, security options, and feature toggles
- ✅ **Security Logs**: View mock security events with severity levels
- ✅ **Dashboard Statistics**: Overview of system-wide metrics

---

## 🏗️ Technical Architecture

### Backend (`/backend`)
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens with Bearer authentication
- **Security**: bcrypt password hashing, protected routes, role-based access control
- **API Structure**: RESTful API with proper status codes and error handling

### Frontend (`/frontend`)
- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **State Management**: React Context API for authentication
- **Styling**: Tailwind CSS with custom components
- **UI Components**: Heroicons for icons
- **API Communication**: Axios with interceptors
- **Notifications**: React Hot Toast

---

## 📁 Project Structure

```
finance-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers (auth, user, expense, budget, goal, admin)
│   │   ├── middleware/      # Auth middleware (protect, authorize)
│   │   ├── models/          # Mongoose models (User, Expense, Budget, Goal)
│   │   ├── routes/          # API routes
│   │   ├── interfaces/      # TypeScript interfaces
│   │   └── utils/           # Utilities (logger)
│   └── app.ts              # Express app entry point
│
└── frontend/
    ├── src/
    │   ├── components/      # Reusable components (ProtectedRoute, Layouts)
    │   ├── contexts/        # Auth context provider
    │   ├── pages/           # Page components (Auth, User pages, Admin pages)
    │   ├── services/        # API service layer
    │   ├── types/           # TypeScript type definitions
    │   ├── lib/             # Axios configuration
    │   ├── App.tsx          # Main app with routing
    │   └── main.tsx         # React entry point
    └── index.html
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (already configured)
- npm or yarn

### 1. Start the Backend Server

```bash
cd backend
npm install  # If dependencies need updating
npm run dev
```

Backend will run on: **http://localhost:5000**

### 2. Start the Frontend Server

```bash
cd frontend
npm install  # If dependencies need updating
npm run dev
```

Frontend will run on: **http://localhost:3000** (or the port Vite assigns)

---

## 🔑 Test Accounts

### Create Your First Admin Account
1. Go to http://localhost:3000/login
2. Click "Sign up"
3. Fill in the registration form
4. **Important**: The first user you create can be manually promoted to admin in the database, or you can use the registration endpoint with `role: 'admin'`

### API Endpoint for Creating Admin (Direct API Call)
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

---

## 📋 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `POST /logout` - Logout user
- `GET /me` - Get current user (Protected)
- `PUT /updatepassword` - Update password (Protected)

### User Expenses (`/api/expenses`) - Protected
- `GET /` - Get all expenses (with filters)
- `POST /` - Create expense
- `GET /:id` - Get single expense
- `PUT /:id` - Update expense
- `DELETE /:id` - Delete expense
- `GET /stats/summary` - Get expense statistics

### User Budgets (`/api/budgets`) - Protected
- `GET /` - Get all budgets
- `POST /` - Create budget
- `GET /:id` - Get single budget
- `PUT /:id` - Update budget
- `DELETE /:id` - Delete budget
- `GET /stats/summary` - Get budget statistics

### User Goals (`/api/goals`) - Protected
- `GET /` - Get all goals
- `POST /` - Create goal
- `GET /:id` - Get single goal
- `PUT /:id` - Update goal
- `DELETE /:id` - Delete goal
- `PATCH /:id/progress` - Update goal progress
- `GET /stats/summary` - Get goal statistics

### Admin - User Management (`/api/users`) - Admin Only
- `GET /` - Get all users (with search and filters)
- `POST /` - Create user
- `GET /stats` - Get user statistics
- `GET /:id` - Get single user
- `PUT /:id` - Update user
- `DELETE /:id` - Delete user

### Admin - Settings & Security (`/api/admin`) - Admin Only
- `GET /settings` - Get system settings
- `PUT /settings` - Update system settings
- `GET /security-logs` - Get security logs
- `GET /dashboard-stats` - Get dashboard statistics

---

## 🎨 Frontend Routes

### Public Routes
- `/login` - Login/Register page

### User Routes (Protected)
- `/dashboard` - Overview dashboard
- `/expenses` - Expense tracking
- `/budgets` - Budget management
- `/goals` - Financial goals

### Admin Routes (Admin Only)
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management
- `/admin/settings` - System settings
- `/admin/security` - Security logs

---

## 🔒 Security Features

1. **Password Hashing**: bcrypt with configurable salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Protected Routes**: Middleware-based route protection
4. **Role-Based Access**: Admin-only routes and actions
5. **Request Validation**: Input validation on all endpoints
6. **Error Handling**: Comprehensive error handling middleware
7. **Token Interceptors**: Automatic token attachment and 401 handling

---

## 🎯 Key Features

### Expense Management
- Add expenses with category, amount, date, and notes
- Filter by category and search functionality
- Real-time expense statistics
- Category-based expense breakdown

### Budget Management
- Create budgets per expense category
- Set budget duration (Month/Quarter/Year)
- Visual progress bars showing budget utilization
- Color-coded alerts for over-budget categories
- Automatic spent amount calculation

### Goal Tracking
- Set financial goals with target amounts
- Track progress with visual indicators
- Deadline management
- Automatic status updates when goals are achieved
- Separate views for in-progress and achieved goals

### Admin Panel
- Complete user management system
- Search and filter users by role/status
- System settings configuration
- Security event monitoring
- Dashboard with system statistics

---

## 🛠️ Technologies Used

### Backend
- Node.js & Express.js
- TypeScript
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- bcrypt.js
- Winston (logging)
- Express Rate Limit
- Helmet (security headers)
- CORS

### Frontend
- React 18
- TypeScript
- React Router DOM v6
- Axios
- Tailwind CSS
- Heroicons
- React Hot Toast
- date-fns
- Vite (build tool)

---

## 📊 Database Models

### User
- name, email, password (hashed)
- role: admin | user
- status: active | suspended
- timestamps

### Expense
- userId, amount, category, date, notes
- Categories: Food, Travel, Bills, Shopping, Entertainment, Healthcare, Education, Other

### Budget
- userId, category, budgetAmount, duration, spentAmount
- Virtual fields: remaining, percentage

### Goal
- userId, goalTitle, description, targetAmount, currentAmount, deadline
- status: in progress | achieved
- Virtual field: progress percentage

---

## 🎉 What's Working

✅ Full authentication flow (login/register/logout)
✅ Protected routes with JWT authentication
✅ Role-based access control (user/admin)
✅ Complete CRUD operations for all resources
✅ Real-time statistics and dashboard
✅ Responsive design for mobile/tablet/desktop
✅ Search and filter functionality
✅ Form validation and error handling
✅ Toast notifications for user feedback
✅ MongoDB Atlas integration
✅ Automatic password hashing
✅ Secure API endpoints

---

## 🚨 Important Notes

1. **MongoDB Connection**: Already configured and working with MongoDB Atlas
2. **Environment Variables**: Check `.env` files in both backend and frontend
3. **First User**: Create your first user through the registration page
4. **Admin Access**: First user should be promoted to admin role
5. **Port Configuration**: Backend (5000), Frontend (3000 or Vite default)

---

## 📝 Next Steps (Optional Enhancements)

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Export data to CSV/PDF
- [ ] Expense categories customization
- [ ] Multi-currency support
- [ ] Recurring expenses
- [ ] Budget recommendations
- [ ] Financial reports/analytics
- [ ] Mobile app version

---

## 🙌 Success!

The SmartFin Finance Management Platform is now fully functional and ready to use. Both the backend and frontend are complete with all the requested features implemented.

**To test the application:**
1. Start both servers (backend and frontend)
2. Create a user account
3. Explore the dashboard, add expenses, create budgets, and set financial goals
4. For admin features, ensure your user has admin role

Enjoy managing your finances! 💰📊
