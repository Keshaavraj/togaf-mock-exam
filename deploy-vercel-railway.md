# Hybrid Deployment: Vercel (Frontend) + Railway (Backend + DB)

## Why This Approach?
- **Vercel**: Best-in-class frontend hosting (free tier, excellent performance)
- **Railway**: Great for backend services with database included
- **Cost-effective**: Free frontend + $5/month backend
- **Excellent performance**: CDN + optimized backend

## Step 1: Deploy Backend + Database to Railway

1. **Go to** [railway.app](https://railway.app) and sign up
2. **Create new project** from GitHub repo
3. **Add PostgreSQL** database
4. **Configure Backend Service**:

   Environment Variables:
   ```
   NODE_ENV=production
   DATABASE_URL=${{DATABASE_URL}}
   JWT_SECRET=your-32-char-secret
   JWT_REFRESH_SECRET=your-different-32-char-secret
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   PORT=${{PORT}}
   ADMIN_EMAIL=admin@yourdomain.com
   ADMIN_PASSWORD=your-secure-password
   FRONTEND_URL=https://togaf-exam.vercel.app
   ```

   Build Command: `cd backend && npm install && npx prisma generate && npm run build`
   Start Command: `cd backend && npx prisma migrate deploy && npm run db:seed && npm start`

5. **Note your Railway backend URL**: `https://your-backend.railway.app`

## Step 2: Deploy Frontend to Vercel

1. **Go to** [vercel.com](https://vercel.com) and sign up with GitHub
2. **Import project** from GitHub
3. **Configure build settings**:
   - Framework: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables**:
   ```
   VITE_API_BASE_URL=https://your-backend.railway.app/api
   ```

5. **Deploy** - Vercel will build and deploy automatically

## Step 3: Update CORS Settings

1. **Go back to Railway** backend service
2. **Update FRONTEND_URL** to your Vercel domain:
   ```
   FRONTEND_URL=https://your-app.vercel.app
   ```
3. **Redeploy** backend service

## Step 4: Custom Domains (Optional)

### For Vercel (Frontend):
1. **Buy domain** (e.g., togafexam.com)
2. **In Vercel dashboard** → **Domains** → Add domain
3. **Update DNS** as instructed

### For Railway (Backend API):
1. **In Railway dashboard** → **Settings** → **Domains**
2. **Add custom domain** (e.g., api.togafexam.com)
3. **Update frontend environment variable**

## Benefits of This Setup

- ✅ **Free frontend hosting** with excellent performance
- ✅ **Global CDN** for fast loading worldwide
- ✅ **Automatic SSL** certificates
- ✅ **Automatic deployments** on git push
- ✅ **Built-in monitoring** and analytics
- ✅ **Database included** with Railway
- ✅ **Easy scaling** as you grow

## Access Your App

- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-backend.railway.app/api
- **Cost**: Free + $5/month

## Monitoring & Maintenance

- **Vercel**: Built-in analytics and performance metrics
- **Railway**: Logs, metrics, and deployment history
- **Uptime monitoring**: Use UptimeRobot (free) for alerts

This is the recommended setup for production use with excellent performance and reasonable cost!