# 🔧 Troubleshooting Guide

Common issues and their solutions for the SmartFin Finance Management Platform.

---

## 🚨 Backend Issues

### Issue: Backend server won't start

**Symptoms:**
- Error: "Cannot find module..."
- Port already in use

**Solutions:**
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Check if port 5000 is already in use:
   ```powershell
   # Find process using port 5000
   netstat -ano | findstr :5000
   
   # Kill the process (replace PID with actual process ID)
   taskkill /PID <PID> /F
   ```

3. Change port in backend/.env:
   ```
   PORT=5001
   ```

---

### Issue: MongoDB connection failed

**Symptoms:**
- "Error connecting to MongoDB"
- "ECONNREFUSED"

**Solutions:**
1. Check your `.env` file has correct `MONGODB_URI`
2. Verify MongoDB Atlas cluster is running
3. Check IP whitelist in MongoDB Atlas (allow 0.0.0.0/0 for testing)
4. Verify network connection

**Test Connection:**
```bash
cd backend
node -e "require('./src/config/database').default"
```

---

### Issue: JWT_SECRET not found

**Symptoms:**
- Warning about fallback JWT secret
- Authentication not working properly

**Solution:**
Add to backend/.env:
```
JWT_SECRET=your_super_secret_key_here_change_in_production
JWT_EXPIRE=30d
```

---

## 🎨 Frontend Issues

### Issue: Frontend won't start

**Symptoms:**
- Error: "Cannot find module..."
- Vite build errors

**Solutions:**
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Clear cache and reinstall:
   ```bash
   rm -rf node_modules
   rm package-lock.json
   npm install
   ```

3. Check Node version (requires v16+):
   ```bash
   node --version
   ```

---

### Issue: API calls failing (CORS errors)

**Symptoms:**
- "CORS policy" errors in browser console
- Network requests blocked

**Solutions:**
1. Verify backend is running on port 5000
2. Check frontend/.env has correct API URL:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

3. Verify CORS is enabled in backend (already configured)

---

### Issue: Authentication not persisting

**Symptoms:**
- User logged out on page refresh
- Token not stored

**Solutions:**
1. Check browser localStorage (F12 → Application → Local Storage)
2. Clear browser cache and localStorage
3. Verify token is being returned from login API
4. Check axios interceptors are configured

---

### Issue: Protected routes not working

**Symptoms:**
- Redirected to login when logged in
- Infinite redirect loop

**Solutions:**
1. Check AuthContext is properly wrapping the app
2. Verify token is valid and not expired
3. Check ProtectedRoute component logic
4. Clear localStorage and login again

---

## 🔐 Authentication Issues

### Issue: Cannot login after registration

**Symptoms:**
- "Invalid credentials" error
- Login fails immediately after registration

**Solutions:**
1. Check password meets minimum requirements (6 characters)
2. Verify bcrypt is working:
   ```bash
   cd backend
   npm list bcryptjs
   ```

3. Check user exists in database
4. Verify password is being hashed (check User model)

---

### Issue: Admin routes not accessible

**Symptoms:**
- 403 Forbidden error
- Redirected to user dashboard

**Solutions:**
1. Verify user role is 'admin' in database
2. Check authorization middleware is applied
3. Test with API call:
   ```powershell
   $headers = @{ "Authorization" = "Bearer $token" }
   Invoke-RestMethod -Uri "http://localhost:5000/api/auth/me" -Headers $headers
   ```

4. Manually update user role in MongoDB:
   ```javascript
   db.users.updateOne(
     { email: "your@email.com" },
     { $set: { role: "admin" } }
   )
   ```

---

## 💾 Database Issues

### Issue: Duplicate key error

**Symptoms:**
- "E11000 duplicate key error"
- Cannot create budget for same category

**Solutions:**
1. This is expected behavior for budgets (one per category)
2. Update existing budget instead of creating new one
3. For users, use different email address

---

### Issue: Virtual fields not showing

**Symptoms:**
- Budget `remaining` or `percentage` not showing
- Goal `progress` not showing

**Solutions:**
1. Virtual fields are computed properties
2. Ensure `toJSON: { virtuals: true }` in schema
3. Check model definitions include virtuals
4. Already configured correctly in the project

---

## 🌐 Network Issues

### Issue: API requests timeout

**Symptoms:**
- Long loading times
- Request timeouts

**Solutions:**
1. Check backend server is running
2. Verify network connection
3. Check MongoDB Atlas connection
4. Increase timeout in axios config (if needed)

---

### Issue: Cannot access from other devices

**Symptoms:**
- Works on localhost but not on network IP
- Other devices cannot connect

**Solutions:**
1. Backend - Change to listen on 0.0.0.0:
   ```typescript
   // backend/src/app.ts
   app.listen(PORT, '0.0.0.0', () => {
     logger.info(`Server running on port ${PORT}`);
   });
   ```

2. Frontend - Update VITE_API_URL to use network IP:
   ```
   VITE_API_URL=http://192.168.1.x:5000/api
   ```

3. Allow port through firewall

---

## 📱 Browser Issues

### Issue: Styles not loading

**Symptoms:**
- No styling/Tailwind classes not working
- Plain HTML appearance

**Solutions:**
1. Verify Tailwind is configured
2. Check index.css is imported in main.tsx
3. Restart Vite dev server:
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

4. Clear browser cache (Ctrl+Shift+Delete)

---

### Issue: Icons not showing

**Symptoms:**
- Missing icons
- Broken icon components

**Solutions:**
1. Verify @heroicons/react is installed:
   ```bash
   npm list @heroicons/react
   ```

2. Check import paths:
   ```typescript
   // Correct imports
   import { HomeIcon } from '@heroicons/react/24/outline';
   import { HomeIcon as HomeSolid } from '@heroicons/react/24/solid';
   ```

---

## 🐛 Common Errors

### TypeScript Errors

**Error: "Cannot find module" or "has no exported member"**

Solution:
```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P → TypeScript: Restart TS Server
```

---

### Build Errors

**Error during frontend build**

Solution:
```bash
cd frontend
rm -rf node_modules dist
npm install
npm run build
```

---

### Environment Variable Issues

**Variables not loading**

Solutions:
1. Restart dev server after .env changes
2. Check .env file format (no quotes needed in Vite)
3. Verify variable names start with VITE_ for frontend
4. Use `import.meta.env.VITE_` in frontend code

---

## 📊 Performance Issues

### Issue: Slow API responses

**Solutions:**
1. Check database indexes (already implemented)
2. Monitor MongoDB Atlas performance
3. Add pagination for large datasets (if needed)
4. Check network latency

---

### Issue: High memory usage

**Solutions:**
1. Limit query results with pagination
2. Check for memory leaks in React components
3. Monitor backend logs for errors
4. Restart servers periodically during development

---

## 🔍 Debugging Tips

### Enable Debug Logging

**Backend:**
```typescript
// Set LOG_LEVEL in .env
LOG_LEVEL=debug
```

**Frontend:**
```typescript
// Add console logs in axios interceptor
console.log('Request:', config);
console.log('Response:', response);
```

---

### Check API Responses

**Browser DevTools:**
1. F12 → Network tab
2. Filter by XHR/Fetch
3. Check request/response details
4. Look for error status codes

---

### Verify Token

```powershell
# Check if token is valid
$token = "your_token_here"
$parts = $token.Split('.')
$payload = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String($parts[1]))
Write-Host $payload
```

---

## 📞 Still Having Issues?

If you're still experiencing problems:

1. **Check Logs:**
   - Backend: `backend/logs/combined.log`
   - Backend errors: `backend/logs/error.log`
   - Browser console: F12 → Console tab

2. **Verify Setup:**
   - Both servers running?
   - MongoDB Atlas accessible?
   - Environment variables set?
   - Dependencies installed?

3. **Test Basics:**
   - Can you ping localhost?
   - Can you access http://localhost:5000/api directly?
   - Can you login via API (PowerShell)?

4. **Clean Start:**
   ```bash
   # Stop all servers
   # Clear all node_modules
   cd backend && rm -rf node_modules && npm install
   cd frontend && rm -rf node_modules && npm install
   # Restart both servers
   ```

---

## ✅ Health Check Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend server running (usually port 3000)
- [ ] MongoDB Atlas connected (check backend logs)
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Token stored in localStorage
- [ ] Can access protected routes
- [ ] Can create expense/budget/goal
- [ ] Admin can access admin panel (if admin user)

---

## 🆘 Emergency Reset

If nothing works, nuclear option:

```bash
# Backend
cd backend
rm -rf node_modules logs package-lock.json
npm install
# Create fresh .env from .env.example

# Frontend  
cd frontend
rm -rf node_modules dist package-lock.json
npm install
# Create fresh .env from .env.example

# Clear browser
# Clear all cache, cookies, localStorage (Ctrl+Shift+Delete)

# Restart both servers
```

This will reset everything to a clean state.
