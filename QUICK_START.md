# 🚀 Quick Start Guide - SmartFin

## Start the Application

### 1️⃣ Backend Server
```bash
cd backend
npm run dev
```
✅ Server will start on: **http://localhost:5000**

### 2️⃣ Frontend Server
```bash
cd frontend
npm run dev
```
✅ Application will open on: **http://localhost:3000** (or Vite's assigned port)

---

## 🎯 First Time Setup

### Create Your Admin Account

**Option 1: Via API (Recommended for Admin)**
```bash
# Use PowerShell or any API client
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -ContentType "application/json" -Body '{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}'
```

**Option 2: Via Web Interface**
1. Open http://localhost:3000/login
2. Click "Sign up"
3. Register with your details
4. (Note: Default role will be 'user', not 'admin')

---

## 🔐 Test Credentials

After creating your admin account, you can use:
- **Email**: admin@example.com
- **Password**: admin123

---

## 📱 Access Points

### User Dashboard
- **URL**: http://localhost:3000/dashboard
- **Features**: Expenses, Budgets, Goals

### Admin Panel
- **URL**: http://localhost:3000/admin/dashboard
- **Features**: User Management, Settings, Security Logs

---

## ✅ Verification Steps

1. ✅ Backend API responding at http://localhost:5000/api
2. ✅ MongoDB Atlas connected (check backend logs)
3. ✅ Frontend loading at http://localhost:3000
4. ✅ Can register/login successfully
5. ✅ Can access dashboard after login

---

## 🎉 You're Ready!

Start exploring the SmartFin Finance Management Platform!
