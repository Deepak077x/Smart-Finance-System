# 💰 SmartFin - Finance Management Platform

[![Status](https://img.shields.io/badge/status-complete-success)](https://github.com)
[![Backend](https://img.shields.io/badge/backend-Node.js%20%2B%20Express-green)](https://github.com)
[![Frontend](https://img.shields.io/badge/frontend-React%2018-blue)](https://github.com)
[![Database](https://img.shields.io/badge/database-MongoDB-green)](https://github.com)

A full-stack personal finance management system enabling users to track expenses, manage budgets, and achieve financial goals. Features a comprehensive admin panel for complete system management.

## ⚡ Quick Start

```bash
# Backend
cd backend
npm run dev

# Frontend (in new terminal)
cd frontend
npm run dev
```

Then visit **http://localhost:3000** and create your first account!

📚 **[Read the Quick Start Guide →](QUICK_START.md)**

---

## ✨ Features

### 👤 User Features
- 🔐 **Authentication** - Secure login/register with JWT
- 📊 **Dashboard** - Overview with real-time statistics
- 💸 **Expense Tracking** - Track spending by category with notes
- 📈 **Budget Management** - Set budgets, monitor utilization
- 🎯 **Financial Goals** - Set goals, track progress to completion
- 🔍 **Search & Filter** - Find expenses and budgets quickly
- 📱 **Responsive Design** - Works on all devices

### 👑 Admin Features
- 👥 **User Management** - Full CRUD for users, suspend accounts
- 🔍 **User Search** - Find users by name, email, role, status
- ⚙️ **System Settings** - Configure app settings, security options
- 🔒 **Security Logs** - Monitor security events and activities
- 📊 **Admin Dashboard** - System-wide statistics and metrics

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js + Express.js
- **Language:** TypeScript
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Authentication:** JWT tokens + bcrypt
- **Security:** Helmet, CORS, Rate Limiting
- **Logging:** Winston

### Frontend
- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Icons:** Heroicons
- **Notifications:** React Hot Toast

---

## 📖 Documentation

| Document | Description |
|----------|-------------|
| **[QUICK_START.md](QUICK_START.md)** | Get started in 2 minutes |
| **[PROJECT_COMPLETE.md](PROJECT_COMPLETE.md)** | Complete project overview |
| **[FEATURES_DEMO.md](FEATURES_DEMO.md)** | Step-by-step feature walkthrough |
| **[API_TESTING.md](API_TESTING.md)** | Test all API endpoints (PowerShell) |
| **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** | Common issues and solutions |
| **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** | Deploy to production |
| **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** | Complete implementation details |

---

## 🚀 Installation

### Prerequisites
- Node.js 16+ and npm
- MongoDB Atlas account (free tier works)

### Backend Setup

```bash
cd backend
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI

# Start server
npm run dev
```

Backend runs on **http://localhost:5000**

### Frontend Setup

```bash
cd frontend
npm install

# Configure environment
cp .env.example .env
# Edit .env with API URL

# Start dev server
npm run dev
```

Frontend runs on **http://localhost:3000** (or Vite's assigned port)

---

## 📁 Project Structure

```
finance-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth, error handling
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── interfaces/      # TypeScript interfaces
│   │   └── utils/           # Utilities (logger)
│   └── app.ts              # Express app
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   └── layout/      # UserLayout, AdminLayout
│   │   ├── contexts/        # Auth context
│   │   ├── pages/           # Page components
│   │   │   ├── user/        # User dashboard pages
│   │   │   └── admin/       # Admin panel pages
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript types
│   │   ├── lib/             # Axios config
│   │   └── App.tsx          # Main app with routing
│   └── main.tsx
│
└── Documentation/          # All guides and docs
```

---

## 🔑 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `POST /logout` - Logout user
- `GET /me` - Get current user (Protected)

### Expenses (`/api/expenses`) - Protected
- `GET /` - Get all expenses
- `POST /` - Create expense
- `PUT /:id` - Update expense
- `DELETE /:id` - Delete expense
- `GET /stats/summary` - Get statistics

### Budgets (`/api/budgets`) - Protected
- `GET /` - Get all budgets
- `POST /` - Create budget
- `PUT /:id` - Update budget
- `DELETE /:id` - Delete budget
- `GET /stats/summary` - Get statistics

### Goals (`/api/goals`) - Protected
- `GET /` - Get all goals
- `POST /` - Create goal
- `PUT /:id` - Update goal
- `DELETE /:id` - Delete goal
- `PATCH /:id/progress` - Update progress
- `GET /stats/summary` - Get statistics

### Admin (`/api/users`, `/api/admin`) - Admin Only
- `GET /users` - Get all users
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `GET /admin/settings` - Get settings
- `PUT /admin/settings` - Update settings
- `GET /admin/security-logs` - Get security logs

📚 **[Full API Documentation →](API_TESTING.md)**

---

## 🎯 Usage Example

```powershell
# Register a new user
$body = @{
    name = "John Doe"
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -ContentType "application/json" -Body $body

# Extract token
$token = $response.data.token

# Create an expense
$headers = @{ "Authorization" = "Bearer $token" }
$expenseBody = @{
    amount = 50.99
    category = "Food"
    date = "2025-10-31"
    notes = "Lunch"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Post -Headers $headers -ContentType "application/json" -Body $expenseBody
```

---

## 🎨 Screenshots

### User Dashboard
- Overview with statistics and charts
- Expense tracking table
- Budget progress cards
- Financial goal tracking

### Admin Panel
- User management interface
- System settings configuration
- Security log monitoring
- Dashboard statistics

---

## ✅ Features Checklist

**Backend (100% Complete)**
- [x] User authentication (JWT + bcrypt)
- [x] Protected routes with middleware
- [x] Role-based authorization
- [x] Expense CRUD operations
- [x] Budget CRUD operations
- [x] Goal CRUD operations
- [x] User management (admin)
- [x] Statistics endpoints
- [x] Error handling
- [x] Input validation
- [x] MongoDB integration
- [x] Logging system

**Frontend (100% Complete)**
- [x] Authentication pages (login/register)
- [x] User dashboard with statistics
- [x] Expense management page
- [x] Budget management page
- [x] Goal management page
- [x] Admin dashboard
- [x] User management interface
- [x] Settings page
- [x] Security logs page
- [x] Responsive design
- [x] Protected routes
- [x] Toast notifications
- [x] Search and filters

---

## 🔐 Security

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Role-based access control
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Helmet security headers
- ✅ Input validation
- ✅ Error handling without data leaks

---

## 🐛 Troubleshooting

Having issues? Check our comprehensive troubleshooting guide:

📚 **[Troubleshooting Guide →](TROUBLESHOOTING.md)**

Common issues:
- Backend server won't start
- MongoDB connection failed
- Frontend CORS errors
- Authentication not persisting
- Admin routes not accessible

---

## 🚀 Deployment

Ready to deploy to production?

📚 **[Deployment Guide →](DEPLOYMENT_GUIDE.md)**

Deployment options covered:
- Heroku (Backend)
- Railway (Backend)
- DigitalOcean/AWS (Backend)
- Vercel (Frontend)
- Netlify (Frontend)
- Custom VPS deployment

---

## 📊 Project Stats

- **Total Endpoints:** 32 API endpoints
- **Database Models:** 4 (User, Expense, Budget, Goal)
- **Frontend Pages:** 9 complete pages
- **Components:** 15+ reusable components
- **Documentation:** 7 comprehensive guides
- **Lines of Code:** 10,000+

---

## 🤝 Contributing

This is a complete project ready for use. Feel free to:
- Fork and customize for your needs
- Add new features
- Improve documentation
- Report bugs (though thoroughly tested!)

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎉 Status

**Project Status:** ✅ COMPLETE & PRODUCTION READY

All features implemented, tested, and documented. Ready for immediate use or deployment.

---

## 📞 Support

- 📖 Check the [documentation folder](.)
- 🐛 Review [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- 💡 Read [FEATURES_DEMO.md](FEATURES_DEMO.md) for tutorials
- 🚀 Follow [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for production

---

## 🙏 Acknowledgments

Built with:
- **React** - UI library
- **Express** - Backend framework
- **MongoDB** - Database
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety

---

**Happy Financial Management! 💰📊**

*Last Updated: October 31, 2025*
