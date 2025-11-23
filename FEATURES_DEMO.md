# 🎯 Features Demo Guide

A comprehensive walkthrough of all features in the SmartFin Finance Management Platform.

---

## 🚀 Getting Started

### Step 1: Create Your Account

1. Navigate to http://localhost:3000/login
2. Click **"Sign up"** at the bottom
3. Fill in your details:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
4. Click **"Sign up"**
5. You'll be automatically logged in and redirected to the dashboard

---

## 📊 Dashboard Overview

After logging in, you'll see the **Dashboard** with four main statistics:

### Statistics Cards
1. **Total Expenses** - Sum of all your expenses
2. **Monthly Expenses** - Expenses for current month
3. **Budget Utilization** - Percentage of budget used
4. **Goals Progress** - Overall progress toward all goals

### Dashboard Sections
- **Expenses by Category** - Breakdown of spending
- **Budget Overview** - Current budget status
- **Goals Summary** - Active and achieved goals
- **Quick Actions** - Shortcuts to add data

💡 **Tip:** Click on any statistic card to navigate to that section!

---

## 💰 Managing Expenses

### Add Your First Expense

1. Click **"Expenses"** in the sidebar
2. Click **"Add Expense"** button (top right)
3. Fill in the form:
   - **Amount**: 45.99
   - **Category**: Food
   - **Date**: Today's date (default)
   - **Notes**: Lunch at Italian restaurant
4. Click **"Add"**

✅ Your expense is now visible in the table!

### Search and Filter Expenses

**Search by Notes:**
1. Type "lunch" in the search box
2. Only matching expenses appear

**Filter by Category:**
1. Select "Food" from category dropdown
2. Only Food expenses shown

### Edit an Expense

1. Click the **pencil icon** next to any expense
2. Modify the details (e.g., change amount to 50.00)
3. Click **"Update"**

### Delete an Expense

1. Click the **trash icon** next to an expense
2. Confirm the deletion
3. Expense is removed

---

## 📊 Budget Management

### Create Your First Budget

1. Click **"Budgets"** in sidebar
2. Click **"Create Budget"** button
3. Fill in the form:
   - **Category**: Food
   - **Budget Amount**: 500
   - **Duration**: Month
4. Click **"Create"**

### Understanding Budget Cards

Each budget card shows:
- **Category name** (e.g., Food)
- **Duration** (Month/Quarter/Year)
- **Budget**: Total allocated
- **Spent**: Amount spent so far
- **Remaining**: Money left
- **Progress bar**: Visual representation
  - 🟢 Green (0-79%): Safe zone
  - 🟡 Yellow (80-99%): Warning zone
  - 🔴 Red (100%+): Over budget!

### Create Multiple Budgets

Create budgets for different categories:
- Food: $500/month
- Travel: $200/month
- Shopping: $300/month
- Entertainment: $150/month

💡 **Note:** You can only have ONE budget per category. Update existing budgets instead of creating duplicates.

### Update a Budget

1. Click **pencil icon** on budget card
2. Change budget amount (e.g., from $500 to $600)
3. Click **"Update"**

### Delete a Budget

1. Click **trash icon** on budget card
2. Confirm deletion

---

## 🎯 Financial Goals

### Set Your First Goal

1. Click **"Goals"** in sidebar
2. Click **"Set New Goal"** button
3. Fill in the form:
   - **Goal Title**: Buy a New Car
   - **Description**: Save for Tesla Model 3
   - **Target Amount**: 40000
   - **Current Amount**: 5000
   - **Deadline**: 2025-12-31
4. Click **"Create"**

### Understanding Goal Cards

**In Progress Goals** show:
- Goal title and description
- Target amount
- Current amount saved
- Remaining amount needed
- Deadline date
- Progress bar with percentage

**Achieved Goals** show:
- Green success banner with checkmark
- Goal title
- Target amount achieved
- Achievement date

### Update Goal Progress

1. Click **pencil icon** on goal card
2. Update **Current Amount** (e.g., from $5,000 to $8,000)
3. Click **"Update"**
4. Progress bar updates automatically

💡 **Auto-Achievement:** When Current Amount ≥ Target Amount, status automatically changes to "achieved"!

### Track Multiple Goals

Create various financial goals:
- Emergency Fund: $10,000
- Vacation: $5,000
- Home Down Payment: $50,000
- Debt Payoff: $15,000

---

## 👤 User Profile

### View Your Profile

1. Click **"Dashboard"** in sidebar
2. Your profile info is shown in the sidebar:
   - Profile initial in colored circle
   - Your name
   - Your email

### Change Password (via API)

Currently through API:
```powershell
$headers = @{ "Authorization" = "Bearer $token" }
$body = @{
    currentPassword = "password123"
    newPassword = "newpassword123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/updatepassword" -Method Put -Headers $headers -ContentType "application/json" -Body $body
```

---

## 👑 Admin Features

> **Note:** Admin features are only available if your account has `role: "admin"`.

### Access Admin Panel

1. Navigate to http://localhost:3000/admin/dashboard
2. Or click admin panel link (if admin)

---

## 👥 Admin - User Management

### View All Users

1. Go to **Admin → User Management**
2. See table of all registered users
3. Each row shows:
   - Name
   - Email
   - Role badge (Admin/User)
   - Status badge (Active/Suspended)
   - Action buttons

### Search Users

1. Type in search box (searches name and email)
2. Results filter in real-time

### Filter Users

**By Role:**
- Select "Admin" or "User" from dropdown

**By Status:**
- Select "Active" or "Suspended"

### Add New User

1. Click **"Add User"** button
2. Fill in form:
   - Name: Jane Smith
   - Email: jane@example.com
   - Password: password123
   - Role: User or Admin
   - Status: Active or Suspended
3. Click **"Create"**

### Edit User

1. Click **pencil icon** next to user
2. Modify details (e.g., change role to Admin)
3. Click **"Update"**

### Suspend/Activate User

1. Click **pencil icon** next to user
2. Change **Status** to "Suspended" or "Active"
3. Click **"Update"**

💡 **Suspended users cannot log in!**

### Delete User

1. Click **trash icon** next to user
2. Confirm deletion
3. User and all their data is removed

⚠️ **Warning:** You cannot delete your own admin account!

---

## ⚙️ Admin - System Settings

### Access Settings

1. Go to **Admin → Settings**
2. Settings are organized into sections

### General Settings

**Site Name:**
- Change the application name

**Currency:**
- USD, EUR, GBP, INR

**Date Format:**
- YYYY-MM-DD
- DD/MM/YYYY
- MM/DD/YYYY

**Time Zone:**
- UTC, Eastern, Pacific, London, India, etc.

### Security Settings

**Session Timeout:**
- Set timeout in minutes (5-1440)
- Default: 30 minutes

**Max Login Attempts:**
- Failed login attempts before lockout (3-10)
- Default: 5 attempts

**Minimum Password Length:**
- Required password length (6-20)
- Default: 6 characters

### Feature Toggles

**Maintenance Mode:**
- Toggle ON/OFF
- When ON, site shows maintenance page

**Allow Registration:**
- Toggle ON/OFF
- When OFF, new users cannot register

**Email Notifications:**
- Toggle ON/OFF
- Enable/disable email alerts

**Two-Factor Authentication:**
- Toggle ON/OFF
- Require 2FA for all users

### Save Settings

1. Make your changes
2. Click **"Save Settings"** at bottom
3. Success notification appears

---

## 🔒 Admin - Security Logs

### View Security Logs

1. Go to **Admin → Security**
2. See table of security events

### Understanding Log Entries

Each log shows:
- **Timestamp**: When event occurred
- **Event**: Type of security event
  - Login Success
  - Failed Login Attempt
  - Password Changed
  - Account Suspended
  - User Created
- **User**: Email address involved
- **IP Address**: Where request came from
- **Severity**: Info/Warning/Critical

### Security Statistics

Top cards show counts:
- **Info Events**: Normal activities (blue)
- **Warnings**: Suspicious activities (yellow)
- **Critical Events**: Security issues (red)

### Filter by Severity

Select from dropdown:
- All Severities
- Info only
- Warning only
- Critical only

---

## 📈 Real-World Usage Scenarios

### Scenario 1: Monthly Budget Planning

1. **Create budgets** for all categories at month start
2. **Add expenses** as you spend throughout month
3. **Check dashboard** daily to monitor spending
4. **Get alerts** when approaching budget limits (visual indicators)
5. **Adjust budgets** next month based on actual spending

### Scenario 2: Saving for a Goal

1. **Set a goal** (e.g., Vacation - $3,000)
2. **Track deposits** by updating current amount weekly
3. **Watch progress bar** fill up
4. **Celebrate** when goal reaches 100%!
5. **Archive achieved goals** or delete them

### Scenario 3: Team/Family Finance Management

1. **Admin creates accounts** for family members
2. Each member **tracks their expenses**
3. **Admin monitors** overall spending via Admin Dashboard
4. **Set family budgets** for shared expenses
5. **Review together** at month end

### Scenario 4: Business Expense Tracking

1. **Create expense categories** matching your business
2. **Log expenses** immediately after purchases
3. **Filter by category** for tax reports
4. **Export data** (manual for now) for accounting
5. **Set budgets** per department or project

---

## 💡 Pro Tips

### Expense Management
- ✅ Add expenses immediately (don't wait)
- ✅ Use descriptive notes for easy searching
- ✅ Review expenses weekly to stay aware
- ✅ Use categories consistently

### Budget Planning
- ✅ Start conservative, adjust later
- ✅ Include buffer for unexpected expenses
- ✅ Review budget vs actual monthly
- ✅ Update budgets for new life changes

### Goal Setting
- ✅ Make goals specific and measurable
- ✅ Set realistic deadlines
- ✅ Break large goals into smaller ones
- ✅ Celebrate achieving milestones

### Admin Management
- ✅ Regular security log reviews
- ✅ Keep user list clean (remove inactive)
- ✅ Monitor suspended users
- ✅ Backup data regularly

---

## 🎊 Congratulations!

You now know how to use all features of SmartFin Finance Management Platform!

### Next Steps:
1. Start tracking your real expenses
2. Set up meaningful budgets
3. Create achievable financial goals
4. Review your progress weekly
5. Adjust strategy monthly

### Need Help?
- Check TROUBLESHOOTING.md for issues
- Review API_TESTING.md for API usage
- Read PROJECT_COMPLETE.md for technical details

**Happy Financial Management! 💰📊**
