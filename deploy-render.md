# Deploy to Render.com (Free Tier Available)

## Why Render.com?
- **Free tier available** for both backend and database
- **Automatic deployments** from GitHub
- **Built-in SSL** certificates
- **Simple setup** with web interface
- **PostgreSQL included**

## Step 1: Prepare Repository

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial TOGAF Mock Exam Platform"
   git remote add origin https://github.com/yourusername/togaf-mock-exam.git
   git push -u origin main
   ```

## Step 2: Deploy Database

1. **Go to** [render.com](https://render.com) and sign up
2. **Click "New +"** → **"PostgreSQL"**
3. **Configure:**
   - Name: `togaf-postgres`
   - Database: `togaf_mock_exam`
   - User: `togaf_user`
   - Region: Choose closest to you
   - Plan: **Free** (for testing)

4. **Save connection details:**
   - Internal Database URL (for backend)
   - External Database URL (for local development)

## Step 3: Deploy Backend

1. **Click "New +"** → **"Web Service"**
2. **Connect GitHub repository**
3. **Configure:**
   - Name: `togaf-backend`
   - Environment: `Node`
   - Build Command: `cd backend && npm install && npx prisma generate && npm run build`
   - Start Command: `cd backend && npm run db:deploy && npm run db:seed && npm start`
   - Root Directory: Leave empty

4. **Add Environment Variables:**
   ```
   NODE_ENV=production
   DATABASE_URL=[Your PostgreSQL Internal URL from Step 2]
   JWT_SECRET=your-super-secure-jwt-secret-at-least-32-characters-long
   JWT_REFRESH_SECRET=your-super-secure-refresh-secret-at-least-32-chars
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   PORT=3001
   FRONTEND_URL=https://your-frontend-app.onrender.com
   ADMIN_EMAIL=admin@yourdomain.com
   ADMIN_PASSWORD=your-secure-admin-password
   ```

5. **Deploy** - Render will automatically build and deploy

## Step 4: Deploy Frontend

1. **Click "New +"** → **"Static Site"**
2. **Connect same GitHub repository**
3. **Configure:**
   - Name: `togaf-frontend`
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/dist`

4. **Add Environment Variable:**
   ```
   VITE_API_BASE_URL=https://your-backend-app.onrender.com/api
   ```

5. **Deploy**

## Step 5: Update CORS Settings

After both deployments are live:

1. **Go back to Backend service**
2. **Update Environment Variables:**
   ```
   FRONTEND_URL=https://your-frontend-app.onrender.com
   ```
3. **Redeploy backend**

## Access Your App

- **Frontend**: https://your-frontend-app.onrender.com
- **Backend API**: https://your-backend-app.onrender.com/api
- **Health Check**: https://your-backend-app.onrender.com/api/health

## Default Login Credentials

- **Admin**: admin@yourdomain.com / your-secure-admin-password
- **Create regular users** through the registration page

## Cost: FREE for testing, $7/month each for production-ready services