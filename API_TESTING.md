# 🧪 API Testing Guide

This document provides examples for testing all API endpoints using PowerShell (Windows).

---

## 🔐 Authentication Endpoints

### 1. Register User
```powershell
$body = @{
    name = "John Doe"
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -ContentType "application/json" -Body $body
```

### 2. Register Admin
```powershell
$body = @{
    name = "Admin User"
    email = "admin@example.com"
    password = "admin123"
    role = "admin"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -ContentType "application/json" -Body $body
```

### 3. Login
```powershell
$body = @{
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -ContentType "application/json" -Body $body
$token = $response.data.token
Write-Host "Token: $token"
```

### 4. Get Current User
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/me" -Method Get -Headers $headers
```

### 5. Logout
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/logout" -Method Post
```

---

## 💰 Expense Endpoints

### 1. Create Expense
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    amount = 50.99
    category = "Food"
    date = "2025-10-31"
    notes = "Lunch at restaurant"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Post -Headers $headers -ContentType "application/json" -Body $body
```

### 2. Get All Expenses
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Get -Headers $headers
```

### 3. Get Expenses by Category
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses?category=Food" -Method Get -Headers $headers
```

### 4. Get Expense Statistics
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/stats/summary" -Method Get -Headers $headers
```

### 5. Update Expense
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    amount = 75.50
    notes = "Updated lunch expense"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/{expense_id}" -Method Put -Headers $headers -ContentType "application/json" -Body $body
```

### 6. Delete Expense
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/{expense_id}" -Method Delete -Headers $headers
```

---

## 📊 Budget Endpoints

### 1. Create Budget
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    category = "Food"
    budgetAmount = 500
    duration = "Month"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/budgets" -Method Post -Headers $headers -ContentType "application/json" -Body $body
```

### 2. Get All Budgets
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/budgets" -Method Get -Headers $headers
```

### 3. Get Budget Statistics
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/budgets/stats/summary" -Method Get -Headers $headers
```

### 4. Update Budget
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    budgetAmount = 600
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/budgets/{budget_id}" -Method Put -Headers $headers -ContentType "application/json" -Body $body
```

### 5. Delete Budget
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/budgets/{budget_id}" -Method Delete -Headers $headers
```

---

## 🎯 Goal Endpoints

### 1. Create Goal
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    goalTitle = "Buy a Car"
    description = "Save for a new car"
    targetAmount = 20000
    currentAmount = 5000
    deadline = "2025-12-31"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/goals" -Method Post -Headers $headers -ContentType "application/json" -Body $body
```

### 2. Get All Goals
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/goals" -Method Get -Headers $headers
```

### 3. Get Goal Statistics
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/goals/stats/summary" -Method Get -Headers $headers
```

### 4. Update Goal Progress
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    amount = 1000
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/goals/{goal_id}/progress" -Method Patch -Headers $headers -ContentType "application/json" -Body $body
```

### 5. Update Goal
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

$body = @{
    currentAmount = 8000
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/goals/{goal_id}" -Method Put -Headers $headers -ContentType "application/json" -Body $body
```

### 6. Delete Goal
```powershell
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/goals/{goal_id}" -Method Delete -Headers $headers
```

---

## 👥 Admin - User Management (Admin Only)

### 1. Get All Users
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/users" -Method Get -Headers $headers
```

### 2. Search Users
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/users?search=john&role=user&status=active" -Method Get -Headers $headers
```

### 3. Get User Statistics
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/users/stats" -Method Get -Headers $headers
```

### 4. Create User
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

$body = @{
    name = "New User"
    email = "newuser@example.com"
    password = "password123"
    role = "user"
    status = "active"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/users" -Method Post -Headers $headers -ContentType "application/json" -Body $body
```

### 5. Update User
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

$body = @{
    status = "suspended"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/users/{user_id}" -Method Put -Headers $headers -ContentType "application/json" -Body $body
```

### 6. Delete User
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/users/{user_id}" -Method Delete -Headers $headers
```

---

## ⚙️ Admin - Settings & Security (Admin Only)

### 1. Get System Settings
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/admin/settings" -Method Get -Headers $headers
```

### 2. Update System Settings
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

$body = @{
    siteName = "SmartFin"
    maintenanceMode = $false
    allowRegistration = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/admin/settings" -Method Put -Headers $headers -ContentType "application/json" -Body $body
```

### 3. Get Security Logs
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/admin/security-logs" -Method Get -Headers $headers
```

### 4. Get Dashboard Statistics
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/admin/dashboard-stats" -Method Get -Headers $headers
```

---

## 🔄 Complete Testing Workflow

```powershell
# 1. Register a new user
$registerBody = @{
    name = "Test User"
    email = "test@example.com"
    password = "test123"
} | ConvertTo-Json

$registerResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -ContentType "application/json" -Body $registerBody

# 2. Extract token
$token = $registerResponse.data.token
Write-Host "Token: $token" -ForegroundColor Green

# 3. Create headers for authenticated requests
$headers = @{
    "Authorization" = "Bearer $token"
}

# 4. Add an expense
$expenseBody = @{
    amount = 100
    category = "Food"
    date = (Get-Date -Format "yyyy-MM-dd")
    notes = "Test expense"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/expenses" -Method Post -Headers $headers -ContentType "application/json" -Body $expenseBody

# 5. Create a budget
$budgetBody = @{
    category = "Food"
    budgetAmount = 500
    duration = "Month"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/budgets" -Method Post -Headers $headers -ContentType "application/json" -Body $budgetBody

# 6. Set a goal
$goalBody = @{
    goalTitle = "Emergency Fund"
    targetAmount = 10000
    currentAmount = 2000
    deadline = "2025-12-31"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/goals" -Method Post -Headers $headers -ContentType "application/json" -Body $goalBody

# 7. Get dashboard data
Write-Host "`nExpense Stats:" -ForegroundColor Cyan
Invoke-RestMethod -Uri "http://localhost:5000/api/expenses/stats/summary" -Method Get -Headers $headers

Write-Host "`nBudget Stats:" -ForegroundColor Cyan
Invoke-RestMethod -Uri "http://localhost:5000/api/budgets/stats/summary" -Method Get -Headers $headers

Write-Host "`nGoal Stats:" -ForegroundColor Cyan
Invoke-RestMethod -Uri "http://localhost:5000/api/goals/stats/summary" -Method Get -Headers $headers
```

---

## 📝 Notes

- Replace `{expense_id}`, `{budget_id}`, `{goal_id}`, `{user_id}` with actual IDs
- Store the token after login for subsequent requests
- Admin endpoints require admin role
- All protected endpoints require the Authorization header

---

## 🐛 Troubleshooting

### 401 Unauthorized
- Check if token is valid and included in headers
- Token may have expired

### 403 Forbidden
- User doesn't have required permissions (e.g., admin-only endpoint)

### 404 Not Found
- Check if the resource ID exists
- Verify the URL is correct

### 500 Server Error
- Check backend logs for details
- Verify MongoDB connection
