# Installation Guide - SmartFin Manager

Complete step-by-step guide to set up the SmartFin Manager application.

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **MongoDB** - Either:
  - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Cloud - Recommended)
  - [MongoDB Community Edition](https://www.mongodb.com/try/download/community) (Local)
- **Git** (optional) - For version control

---

## Step 1: Install Dependencies

### Backend Setup

1. Open a terminal/command prompt
2. Navigate to the backend directory:
   ```bash
   cd d:\finance-system\backend
   ```

3. Install backend dependencies:
   ```bash
   npm install
   ```

   This will install all required packages:
   - express
   - mongoose
   - bcryptjs
   - jsonwebtoken
   - cors
   - helmet
   - winston
   - zod
   - And more...

### Frontend Setup

1. Open a new terminal/command prompt
2. Navigate to the frontend directory:
   ```bash
   cd d:\finance-system\frontend
   ```

3. Install frontend dependencies:
   ```bash
   npm install
   ```

   This will install:
   - React
   - React Router
   - TailwindCSS
   - Axios
   - Recharts
   - And more...

---

## Step 2: Configure Environment Variables

### Backend Environment

1. Navigate to the backend directory
2. You'll find two files:
   - `.env.example` - Template file
   - `.env` - Your actual configuration

3. Open `backend/.env` and update the following:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# MongoDB Configuration
# OPTION 1: MongoDB Atlas (Recommended)
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/smartfin?retryWrites=true&w=majority

# OPTION 2: Local MongoDB
# MONGODB_URI=mongodb://localhost:27017/smartfin

# JWT Configuration (Change in production!)
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=30d

# Client URL
CLIENT_URL=http://localhost:3000
```

**Important:** 
- Replace MongoDB connection string with your actual credentials
- Change JWT_SECRET to a secure random string in production
- Never commit `.env` file to version control

### Frontend Environment

1. Navigate to the frontend directory
2. Open `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=SmartFin Manager
VITE_APP_VERSION=1.0.0
```

---

## Step 3: Set Up Database

### Option A: MongoDB Atlas (Cloud - Recommended)

1. Follow the detailed guide in `docs/DATABASE_SETUP.md`
2. Key steps:
   - Create free MongoDB Atlas account
   - Create a new cluster
   - Add database user
   - Whitelist your IP address
   - Get connection string
   - Update `backend/.env` with connection string

### Option B: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   
   **Windows:**
   ```bash
   net start MongoDB
   ```
   
   **macOS:**
   ```bash
   brew services start mongodb-community
   ```
   
   **Linux:**
   ```bash
   sudo systemctl start mongod
   ```

3. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/smartfin
   ```

---

## Step 4: Seed Sample Data (Optional)

To populate the database with test data:

```bash
cd backend
npm run seed
```

This creates:
- 1 Admin user (admin@smartfin.com / admin123)
- 3 Regular users (john@example.com / user123)
- Sample expenses, budgets, and goals

To remove seed data:
```bash
npm run seed:delete
```

---

## Step 5: Start the Application

### Start Backend Server

1. Open terminal in backend directory
2. Run development server:
   ```bash
   npm run dev
   ```

3. You should see:
   ```
   MongoDB Connected: cluster0.xxxxx.mongodb.net
   Server running in development mode on port 5000
   ```

4. Test the API:
   - Open browser: `http://localhost:5000/api/health`
   - Should return: `{"status":"success","message":"Server is running"}`

### Start Frontend Application

1. Open a new terminal in frontend directory
2. Run development server:
   ```bash
   npm run dev
   ```

3. You should see:
   ```
   VITE v5.0.0  ready in 500 ms
   ➜  Local:   http://localhost:3000/
   ```

4. Open browser: `http://localhost:3000`

---

## Step 6: Verify Installation

### Test Backend API

Use a tool like Postman or cURL to test:

**Register a new user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "role": "user"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

### Test Frontend

1. Navigate to `http://localhost:3000`
2. You should see the landing page
3. Try registering/logging in
4. Navigate through different pages

---

## Common Issues and Solutions

### Issue: Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
1. Find and stop the process using port 5000:
   
   **Windows:**
   ```bash
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```
   
   **macOS/Linux:**
   ```bash
   lsof -ti:5000 | xargs kill -9
   ```

2. Or change the port in `backend/.env`:
   ```env
   PORT=5001
   ```

### Issue: MongoDB Connection Failed

**Error:** `MongoServerError: Authentication failed`

**Solution:**
1. Verify username and password in connection string
2. Ensure database user has proper permissions
3. Check if IP address is whitelisted in MongoDB Atlas
4. URL-encode special characters in password

### Issue: Cannot Find Module

**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript Errors

**Error:** Various TypeScript compilation errors

**Solution:**
1. Install type definitions:
   ```bash
   npm install --save-dev @types/node @types/express @types/morgan
   ```

2. Rebuild:
   ```bash
   npm run build
   ```

### Issue: Frontend Not Connecting to Backend

**Symptoms:** API calls fail with CORS errors

**Solution:**
1. Verify backend is running on port 5000
2. Check `frontend/.env` has correct API URL
3. Verify CORS is configured in `backend/src/app.ts`
4. Restart both servers

---

## Production Build

### Build Backend

```bash
cd backend
npm run build
```

Compiled files will be in `backend/dist/`

### Build Frontend

```bash
cd frontend
npm run build
```

Optimized files will be in `frontend/dist/`

### Start Production Server

```bash
cd backend
npm start
```

---

## Environment-Specific Configuration

### Development
- Hot-reload enabled
- Detailed error messages
- Debug logging
- CORS open for local development

### Production
- Minified code
- Error messages hidden
- Production logging
- Restricted CORS
- HTTPS required
- Environment variables secured

---

## Folder Structure After Installation

```
finance-system/
├── backend/
│   ├── node_modules/        # Backend dependencies
│   ├── logs/                # Application logs
│   ├── dist/                # Compiled TypeScript (after build)
│   ├── src/                 # Source code
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── node_modules/        # Frontend dependencies
│   ├── dist/                # Production build (after build)
│   ├── public/              # Static assets
│   ├── src/                 # Source code
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── vite.config.ts
│
└── docs/
    ├── API_DOCUMENTATION.md
    ├── DATABASE_SETUP.md
    └── INSTALLATION.md
```

---

## Next Steps

1. **Explore the Application:**
   - Landing page
   - User registration/login
   - Dashboard
   - Expense tracking
   - Budget management
   - Goal setting

2. **Review Documentation:**
   - API Documentation: `docs/API_DOCUMENTATION.md`
   - Database Setup: `docs/DATABASE_SETUP.md`

3. **Customize:**
   - Update branding
   - Modify color schemes
   - Add custom features
   - Configure email notifications

4. **Deploy:**
   - Choose hosting provider (Heroku, AWS, DigitalOcean)
   - Set up CI/CD pipeline
   - Configure production environment
   - Set up monitoring

---

## Support

For issues or questions:
- Check the documentation in `docs/` folder
- Review error logs in `backend/logs/`
- Contact support team

---

## License

This project is licensed under the MIT License.

© 2024 GUVI Geek Network Pvt. Ltd. All rights reserved.
