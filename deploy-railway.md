# Deploy to Railway.app (Recommended - $5/month)

## Why Railway?
- **Single platform** for all services (backend + database + frontend)
- **Automatic deployments** from GitHub
- **Built-in monitoring** and logs
- **Fair pricing**: $5/month for hobby plan
- **Excellent developer experience**

## Step 1: Prepare Repository

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "TOGAF Mock Exam Platform"
   git remote add origin https://github.com/yourusername/togaf-mock-exam.git
   git push -u origin main
   ```

## Step 2: Deploy to Railway

1. **Go to** [railway.app](https://railway.app) and sign up with GitHub
2. **Click "Deploy from GitHub repo"**
3. **Select your repository**
4. **Railway will auto-detect** the services

## Step 3: Configure Services

### Database Service
1. **Add PostgreSQL** from Railway dashboard
2. **Note the connection details** (automatically available to other services)

### Backend Service
1. **Railway auto-detects** the backend
2. **Add Environment Variables:**
   ```
   NODE_ENV=production
   JWT_SECRET=your-super-secure-jwt-secret-at-least-32-characters-long
   JWT_REFRESH_SECRET=your-super-secure-refresh-secret-at-least-32-chars
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   ADMIN_EMAIL=admin@yourdomain.com
   ADMIN_PASSWORD=your-secure-admin-password
   FRONTEND_URL=${{RAILWAY_STATIC_URL}}
   DATABASE_URL=${{DATABASE_URL}}
   PORT=${{PORT}}
   ```

3. **Set Build & Start Commands:**
   - Build: `cd backend && npm install && npx prisma generate && npm run build`
   - Start: `cd backend && npx prisma migrate deploy && npm run db:seed && npm start`

### Frontend Service
1. **Add frontend service** (if not auto-detected)
2. **Add Environment Variables:**
   ```
   VITE_API_BASE_URL=https://your-backend.railway.app/api
   ```

3. **Set Build Command:**
   - Build: `cd frontend && npm install && npm run build`
   - Output Directory: `frontend/dist`

## Step 4: Custom Domains (Optional)

1. **Purchase domain** (like togafexam.com)
2. **In Railway dashboard** → **Settings** → **Domains**
3. **Add custom domain** and follow DNS setup instructions

## Step 5: SSL Certificates

Railway automatically provides SSL certificates for all deployed services.

## Access Your App

- **Frontend**: https://your-project.railway.app
- **Backend**: https://your-backend.railway.app/api
- **Database**: Automatically connected

## Monitoring

Railway provides built-in:
- **Logs** for all services
- **Metrics** (CPU, memory, requests)
- **Deployment history**
- **Environment variable management**

## Cost: $5/month for hobby plan (includes all services)