# Database Setup Guide

## MongoDB Atlas Configuration

### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Verify your email address

### 2. Create a New Cluster

1. After logging in, click **"Build a Database"**
2. Choose **"Shared" (Free tier)**
3. Select a cloud provider (AWS, GCP, or Azure)
4. Choose a region close to your location
5. Click **"Create Cluster"** (takes 3-5 minutes)

### 3. Configure Database Access

1. Click **"Database Access"** in the left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter a username (e.g., `smartfin_admin`)
5. Generate a secure password and **save it**
6. Set database user privileges to **"Read and write to any database"**
7. Click **"Add User"**

### 4. Configure Network Access

1. Click **"Network Access"** in the left sidebar
2. Click **"Add IP Address"**
3. For development, click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - **Note:** For production, restrict to specific IP addresses
4. Click **"Confirm"**

### 5. Get Connection String

1. Click **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** as driver and version **4.1 or later**
5. Copy the connection string, it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Update .env File

1. Open `backend/.env` file
2. Replace the `MONGODB_URI` value with your connection string
3. Replace `<username>` with your database username
4. Replace `<password>` with your database password
5. Add your database name after `.net/` (e.g., `smartfin`)

Example:
```env
MONGODB_URI=mongodb+srv://smartfin_admin:YourPassword123@cluster0.xxxxx.mongodb.net/smartfin?retryWrites=true&w=majority
```

## Local MongoDB Setup (Alternative)

If you prefer to run MongoDB locally:

### Install MongoDB Community Edition

**Windows:**
1. Download MongoDB from [mongodb.com/download-center/community](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a service
5. MongoDB will run on `mongodb://localhost:27017`

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Update .env for Local MongoDB

```env
MONGODB_URI=mongodb://localhost:27017/smartfin
```

## Database Collections

The application will automatically create these collections:

### 1. Users Collection
- **_id**: ObjectId (auto-generated)
- **name**: String
- **email**: String (unique)
- **password**: String (hashed)
- **role**: "admin" | "user"
- **status**: "active" | "suspended"
- **createdAt**: Date
- **updatedAt**: Date

### 2. Expenses Collection
- **_id**: ObjectId (auto-generated)
- **userId**: ObjectId (reference to Users)
- **amount**: Number
- **category**: String (Food, Travel, Bills, etc.)
- **date**: Date
- **notes**: String (optional)
- **createdAt**: Date
- **updatedAt**: Date

### 3. Budgets Collection
- **_id**: ObjectId (auto-generated)
- **userId**: ObjectId (reference to Users)
- **category**: String
- **budgetAmount**: Number
- **duration**: "Month" | "Quarter" | "Year"
- **spentAmount**: Number
- **createdAt**: Date
- **updatedAt**: Date

### 4. Goals Collection
- **_id**: ObjectId (auto-generated)
- **userId**: ObjectId (reference to Users)
- **goalTitle**: String
- **description**: String (optional)
- **targetAmount**: Number
- **currentAmount**: Number
- **deadline**: Date
- **status**: "in progress" | "achieved"
- **createdAt**: Date
- **updatedAt**: Date

## Indexes

The following indexes are automatically created for optimal performance:

### Users
- `email` (unique)
- `role, status`

### Expenses
- `userId, date` (compound)
- `userId, category` (compound)
- `date`

### Budgets
- `userId, category` (compound, unique)
- `userId, duration` (compound)

### Goals
- `userId, status` (compound)
- `userId, deadline` (compound)

## Seeding the Database

To populate the database with sample data for testing:

```bash
cd backend
npm run seed
```

This will create:
- 1 Admin user
- 3 Regular users
- 10 expenses per user
- 2-3 budgets per user
- 2-3 goals per user

### Sample Login Credentials

After seeding:
- **Admin**: admin@smartfin.com / admin123
- **User**: john@example.com / user123

### Delete Seed Data

To remove all seed data:

```bash
npm run seed:delete
```

## Database Security Best Practices

1. **Strong Passwords**: Use complex passwords for database users
2. **IP Whitelisting**: Restrict access to known IP addresses in production
3. **Connection String Security**: Never commit `.env` files to version control
4. **Regular Backups**: Enable automatic backups in MongoDB Atlas
5. **Monitoring**: Set up alerts for unusual activity
6. **Encryption**: MongoDB Atlas encrypts data at rest by default

## Troubleshooting

### Connection Timeout
- Check if your IP address is whitelisted
- Verify your connection string is correct
- Ensure MongoDB Atlas cluster is running

### Authentication Failed
- Double-check username and password
- Ensure special characters in password are URL-encoded
- Verify database user has proper permissions

### Database Not Found
- Make sure you specified the database name in the connection string
- The database will be created automatically on first connection

## MongoDB Atlas Features

### Monitoring
- View real-time metrics in the Atlas dashboard
- Monitor query performance
- Track connection usage

### Backups
- Atlas automatically creates backups
- Configure backup schedule and retention
- Restore from any point in time

### Scaling
- Start with free tier (512 MB storage)
- Upgrade as your data grows
- Scale vertically or horizontally

## Support

For MongoDB Atlas issues:
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Atlas Support](https://www.mongodb.com/cloud/atlas/support)
- [Community Forums](https://www.mongodb.com/community/forums/)
