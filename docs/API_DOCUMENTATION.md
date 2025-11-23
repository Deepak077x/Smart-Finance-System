# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "status": "active"
    },
    "token": "jwt_token"
  }
}
```

### Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "status": "active"
    },
    "token": "jwt_token"
  }
}
```

### Get Current User
**GET** `/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "status": "active",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Update Password
**PUT** `/auth/updatepassword`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

**Response:** `200 OK`

---

## User Management (Admin Only)

### Get All Users
**GET** `/users?role=user&status=active&search=john`

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `role` (optional): Filter by role (admin/user)
- `status` (optional): Filter by status (active/suspended)
- `search` (optional): Search by name or email

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### Get Single User
**GET** `/users/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Create User
**POST** `/users`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123",
  "role": "user",
  "status": "active"
}
```

**Response:** `201 Created`

### Update User
**PUT** `/users/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "Jane Updated",
  "email": "jane.updated@example.com",
  "role": "admin",
  "status": "suspended"
}
```

**Response:** `200 OK`

### Delete User
**DELETE** `/users/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`

### Get User Statistics
**GET** `/users/stats`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalUsers": 50,
    "activeUsers": 45,
    "suspendedUsers": 5,
    "adminUsers": 2,
    "regularUsers": 48
  }
}
```

---

## Expense Management

### Get All Expenses
**GET** `/expenses?category=Food&startDate=2024-01-01&endDate=2024-12-31`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `category` (optional): Filter by category
- `startDate` (optional): Filter expenses from date
- `endDate` (optional): Filter expenses to date

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 25,
  "data": [
    {
      "_id": "expense_id",
      "userId": "user_id",
      "amount": 50.99,
      "category": "Food",
      "date": "2024-01-15T00:00:00.000Z",
      "notes": "Grocery shopping",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Single Expense
**GET** `/expenses/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Create Expense
**POST** `/expenses`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "amount": 50.99,
  "category": "Food",
  "date": "2024-01-15",
  "notes": "Grocery shopping"
}
```

**Response:** `201 Created`

### Update Expense
**PUT** `/expenses/:id`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "amount": 55.99,
  "category": "Food",
  "notes": "Updated notes"
}
```

**Response:** `200 OK`

### Delete Expense
**DELETE** `/expenses/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Get Expense Statistics
**GET** `/expenses/stats/summary`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalExpenses": 5000,
    "monthlyExpenses": 800,
    "byCategory": [
      { "_id": "Food", "total": 1500, "count": 30 },
      { "_id": "Travel", "total": 1200, "count": 15 }
    ]
  }
}
```

---

## Budget Management

### Get All Budgets
**GET** `/budgets?category=Food&duration=Month`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `category` (optional): Filter by category
- `duration` (optional): Filter by duration (Month/Quarter/Year)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "budget_id",
      "userId": "user_id",
      "category": "Food",
      "budgetAmount": 500,
      "spentAmount": 350,
      "duration": "Month",
      "remaining": 150,
      "percentage": 70,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Single Budget
**GET** `/budgets/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Create Budget
**POST** `/budgets`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "category": "Food",
  "budgetAmount": 500,
  "duration": "Month"
}
```

**Response:** `201 Created`

### Update Budget
**PUT** `/budgets/:id`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "budgetAmount": 600,
  "duration": "Quarter"
}
```

**Response:** `200 OK`

### Delete Budget
**DELETE** `/budgets/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Get Budget Statistics
**GET** `/budgets/stats/summary`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalBudget": 2000,
    "totalSpent": 1500,
    "totalRemaining": 500,
    "utilizationRate": 75,
    "totalCategories": 5,
    "overBudgetCount": 1,
    "budgets": [...]
  }
}
```

---

## Goal Management

### Get All Goals
**GET** `/goals?status=in progress`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status` (optional): Filter by status (in progress/achieved)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "goal_id",
      "userId": "user_id",
      "goalTitle": "Emergency Fund",
      "description": "Save for emergencies",
      "targetAmount": 10000,
      "currentAmount": 5000,
      "deadline": "2024-12-31T00:00:00.000Z",
      "status": "in progress",
      "progress": 50,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Get Single Goal
**GET** `/goals/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Create Goal
**POST** `/goals`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "goalTitle": "Emergency Fund",
  "description": "Save for emergencies",
  "targetAmount": 10000,
  "currentAmount": 0,
  "deadline": "2024-12-31"
}
```

**Response:** `201 Created`

### Update Goal
**PUT** `/goals/:id`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "goalTitle": "Updated Emergency Fund",
  "targetAmount": 15000,
  "currentAmount": 7000
}
```

**Response:** `200 OK`

### Delete Goal
**DELETE** `/goals/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Update Goal Progress
**PATCH** `/goals/:id/progress`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "amount": 500
}
```

**Response:** `200 OK`

### Get Goal Statistics
**GET** `/goals/stats/summary`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalGoals": 5,
    "achievedGoals": 2,
    "inProgressGoals": 3,
    "totalTargetAmount": 25000,
    "totalCurrentAmount": 15000,
    "overallProgress": 60
  }
}
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role 'user' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error",
  "error": "Error details"
}
```

---

## Rate Limiting

- **Window**: 15 minutes
- **Max Requests**: 100 per IP address
- Exceeding the limit returns `429 Too Many Requests`

---

## Categories

Valid expense and budget categories:
- Food
- Travel
- Bills
- Shopping
- Entertainment
- Healthcare
- Education
- Other
