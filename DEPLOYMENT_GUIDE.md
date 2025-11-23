# 🚀 Deployment Guide

Guide for deploying SmartFin Finance Management Platform to production.

---

## 📋 Pre-Deployment Checklist

### Backend Preparation
- [ ] All tests passing (if any)
- [ ] Environment variables configured
- [ ] Production MongoDB database ready
- [ ] JWT_SECRET is strong and unique
- [ ] CORS settings updated for production domain
- [ ] Rate limiting configured appropriately
- [ ] Logging configured for production
- [ ] Error handling tested

### Frontend Preparation
- [ ] Build completed without errors
- [ ] Production API URL configured
- [ ] Assets optimized
- [ ] Environment variables set
- [ ] Browser compatibility tested

### Security Checklist
- [ ] Strong JWT_SECRET (min 32 characters)
- [ ] MongoDB connection string secure
- [ ] No sensitive data in source code
- [ ] HTTPS enabled (for production)
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints

---

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)

1. **Create Production Cluster**
   - Log in to MongoDB Atlas
   - Create new cluster (dedicated for production)
   - Choose appropriate tier (M10+ for production)
   - Select region closest to your server

2. **Configure Security**
   - Create database user with strong password
   - Whitelist your server IP address
   - Enable encryption at rest
   - Configure backup schedule

3. **Get Connection String**
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/smartfin-prod?retryWrites=true&w=majority
   ```

4. **Create Indexes** (automatic via models, but verify)
   ```javascript
   // User indexes
   db.users.createIndex({ email: 1 }, { unique: true })
   db.users.createIndex({ role: 1, status: 1 })
   
   // Expense indexes
   db.expenses.createIndex({ userId: 1, date: -1 })
   db.expenses.createIndex({ userId: 1, category: 1 })
   
   // Budget indexes
   db.budgets.createIndex({ userId: 1, category: 1 }, { unique: true })
   
   // Goal indexes
   db.goals.createIndex({ userId: 1, status: 1 })
   ```

---

## 🖥️ Backend Deployment

### Option 1: Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   # Download from heroku.com/cli
   ```

2. **Login and Create App**
   ```bash
   heroku login
   cd backend
   heroku create smartfin-api
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI="your_production_mongodb_uri"
   heroku config:set JWT_SECRET="your_super_secret_jwt_key_min_32_chars"
   heroku config:set JWT_EXPIRE=30d
   heroku config:set PORT=5000
   heroku config:set CLIENT_URL="https://your-frontend-domain.com"
   ```

4. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

5. **Verify Deployment**
   ```bash
   heroku logs --tail
   heroku open
   ```

---

### Option 2: Deploy to Railway

1. **Sign up at railway.app**

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose your repository
   - Select backend folder

3. **Configure**
   - Add environment variables in Railway dashboard
   - Set start command: `npm start`
   - Configure port: Railway auto-detects

4. **Deploy**
   - Railway auto-deploys on git push
   - Get deployment URL from dashboard

---

### Option 3: Deploy to DigitalOcean/AWS/Azure

1. **Create Server Instance**
   - Ubuntu 22.04 LTS (recommended)
   - Minimum 1GB RAM
   - Open ports 22 (SSH), 80 (HTTP), 443 (HTTPS)

2. **Install Dependencies**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install PM2 (process manager)
   sudo npm install -g pm2
   
   # Install Nginx (reverse proxy)
   sudo apt install -y nginx
   ```

3. **Clone and Setup**
   ```bash
   cd /var/www
   git clone your-repo-url smartfin
   cd smartfin/backend
   npm install --production
   ```

4. **Create .env File**
   ```bash
   nano .env
   ```
   
   Add:
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRE=30d
   CLIENT_URL=https://yourdomain.com
   ```

5. **Start with PM2**
   ```bash
   pm2 start npm --name "smartfin-api" -- start
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/smartfin-api
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name api.yourdomain.com;
       
       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       }
   }
   ```
   
   Enable:
   ```bash
   sudo ln -s /etc/nginx/sites-available/smartfin-api /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d api.yourdomain.com
   ```

---

## 🎨 Frontend Deployment

### Option 1: Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Configure Environment**
   Create `.env.production`:
   ```
   VITE_API_URL=https://api.yourdomain.com/api
   ```

4. **Deploy**
   ```bash
   cd frontend
   vercel --prod
   ```

5. **Configure Custom Domain** (Optional)
   - Add domain in Vercel dashboard
   - Update DNS records

---

### Option 2: Deploy to Netlify

1. **Sign up at netlify.com**

2. **Create New Site**
   - Connect to GitHub repository
   - Select frontend folder

3. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Environment Variables**
   Add in Netlify dashboard:
   ```
   VITE_API_URL=https://api.yourdomain.com/api
   ```

5. **Deploy**
   - Netlify auto-deploys on git push
   - Custom domain configurable in settings

---

### Option 3: Build and Deploy to Server

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload dist/ to Server**
   ```bash
   scp -r dist/* user@server:/var/www/smartfin-frontend
   ```

3. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/smartfin-frontend
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;
       root /var/www/smartfin-frontend;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       # Cache static assets
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```
   
   Enable:
   ```bash
   sudo ln -s /etc/nginx/sites-available/smartfin-frontend /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

4. **Setup SSL**
   ```bash
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

---

## 🔒 Production Environment Variables

### Backend (.env)
```bash
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smartfin-prod

# JWT
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
JWT_EXPIRE=30d

# CORS
CLIENT_URL=https://yourdomain.com

# Logging
LOG_LEVEL=info

# Security
BCRYPT_ROUNDS=12
```

### Frontend (.env.production)
```bash
VITE_API_URL=https://api.yourdomain.com/api
```

---

## 🔐 Security Hardening

### Backend Security

1. **Enable Helmet (already configured)**
   ```typescript
   app.use(helmet());
   ```

2. **Configure CORS Properly**
   ```typescript
   app.use(cors({
     origin: process.env.CLIENT_URL,
     credentials: true,
   }));
   ```

3. **Rate Limiting (already configured)**
   ```typescript
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100,
   });
   ```

4. **Environment-based Configuration**
   ```typescript
   if (process.env.NODE_ENV === 'production') {
     // Disable verbose logging
     // Enable compression
     // Set secure cookies
   }
   ```

### Database Security

1. **Use Strong Credentials**
   - Username: random string
   - Password: min 20 characters, mixed

2. **IP Whitelist**
   - Only allow server IP
   - Remove 0.0.0.0/0 in production

3. **Enable Audit Logging**
   - Track all database operations
   - Review logs regularly

---

## 📊 Monitoring & Logging

### Application Monitoring

**Option 1: PM2 Monitoring**
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7

# View logs
pm2 logs
pm2 monit
```

**Option 2: Use Third-party Services**
- Sentry (error tracking)
- LogRocket (session replay)
- New Relic (performance monitoring)
- Datadog (full-stack monitoring)

### Database Monitoring

- Enable MongoDB Atlas monitoring
- Set up alerts for:
  - High connection count
  - Slow queries
  - Storage usage
  - CPU/Memory usage

---

## 🔄 CI/CD Pipeline (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "smartfin-api"
          heroku_email: "your-email@example.com"
          appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
          working-directory: ./frontend
```

---

## 🧪 Post-Deployment Testing

### Smoke Tests

1. **API Health Check**
   ```bash
   curl https://api.yourdomain.com/api/auth/register -X POST
   ```

2. **Frontend Loading**
   - Visit https://yourdomain.com
   - Check console for errors

3. **Authentication Flow**
   - Register new user
   - Login
   - Access protected routes
   - Logout

4. **Database Connection**
   - Create expense/budget/goal
   - Verify data persists
   - Check MongoDB Atlas

### Load Testing (Optional)

```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test API endpoint
ab -n 1000 -c 10 https://api.yourdomain.com/api/auth/me
```

---

## 📈 Scaling Considerations

### Horizontal Scaling

1. **Load Balancer**
   - Use Nginx or cloud load balancer
   - Distribute traffic across instances

2. **Database Replication**
   - Enable MongoDB replica sets
   - Read replicas for queries

3. **Caching**
   - Add Redis for session storage
   - Cache frequent queries

### Vertical Scaling

1. **Increase Server Resources**
   - More CPU cores
   - More RAM
   - SSD storage

2. **Database Tier Upgrade**
   - MongoDB Atlas M20/M30
   - Dedicated resources

---

## 🆘 Rollback Strategy

### If Deployment Fails

**Heroku:**
```bash
heroku releases
heroku rollback v123
```

**Vercel:**
- Use dashboard to roll back to previous deployment

**Manual:**
```bash
cd /var/www/smartfin
git checkout previous-working-commit
pm2 restart smartfin-api
```

---

## ✅ Production Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] MongoDB production database configured
- [ ] Environment variables set correctly
- [ ] HTTPS/SSL enabled on both
- [ ] DNS records configured
- [ ] CORS configured for production domain
- [ ] Rate limiting active
- [ ] Logging configured
- [ ] Monitoring enabled
- [ ] Backup strategy in place
- [ ] Admin user created
- [ ] Test user created
- [ ] All features tested in production
- [ ] Performance acceptable
- [ ] Security audit passed

---

## 🎉 Success!

Your SmartFin Finance Management Platform is now live in production!

**Important URLs:**
- Frontend: https://yourdomain.com
- Backend API: https://api.yourdomain.com/api
- Admin Panel: https://yourdomain.com/admin

**Next Steps:**
- Monitor application health
- Set up regular backups
- Review logs daily (initially)
- Collect user feedback
- Plan feature updates

**Maintenance:**
- Update dependencies monthly
- Review security advisories
- Monitor database performance
- Check disk space regularly
- Rotate logs

---

## 📞 Support Resources

- MongoDB Atlas Docs: docs.atlas.mongodb.com
- Node.js Docs: nodejs.org/docs
- React Docs: react.dev
- Vercel Docs: vercel.com/docs
- Heroku Docs: devcenter.heroku.com

**Happy Deploying! 🚀**
