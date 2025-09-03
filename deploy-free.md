# 🆓 FREE Cloud Deployment Guide

## 100% FREE Stack
- **Frontend**: Vercel (Free tier - unlimited)
- **Backend**: Railway.app (Free $5 credit monthly)
- **Database**: Neon.tech (Free 3GB PostgreSQL)
- **Total Cost**: $0/month

## Step 1: Setup Database (Neon.tech)

1. **Go to** [neon.tech](https://neon.tech) and sign up with GitHub
2. **Create new project**:
   - Name: `togaf-mock-exam`
   - PostgreSQL version: 15
   - Region: Choose closest to you
3. **Get connection string** from dashboard
4. **Save the connection URL** - looks like:
   ```
   postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
   ```

## Step 2: Prepare Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "TOGAF Mock Exam Platform - Free Deployment"

# Create GitHub repository and push
# Go to github.com, create new repository, then:
git remote add origin https://github.com/YOURUSERNAME/togaf-mock-exam.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy Backend (Railway.app)

1. **Go to** [railway.app](https://railway.app)
2. **Sign up with GitHub**
3. **Click "Deploy from GitHub repo"**
4. **Select your repository**
5. **Railway will detect the backend automatically**

### Configure Backend Service:

**Environment Variables:**
```
NODE_ENV=production
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=super-secure-jwt-secret-key-32-chars-minimum-change-this
JWT_REFRESH_SECRET=different-secure-refresh-key-32-chars-minimum-change
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
PORT=3001
FRONTEND_URL=https://togaf-exam.vercel.app
ADMIN_EMAIL=admin@togafmock.com
ADMIN_PASSWORD=SecureAdmin123!
```

**Build Settings:**
- Build Command: `cd backend && npm install && npx prisma generate && npm run build`
- Start Command: `cd backend && npx prisma migrate deploy && npm run db:seed && npm start`

6. **Deploy** and note your Railway URL: `https://your-app.railway.app`

## Step 4: Deploy Frontend (Vercel)

1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up with GitHub**
3. **Click "New Project"**
4. **Import your GitHub repository**

### Configure Frontend:
- **Framework Preset**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Environment Variables:
```
VITE_API_BASE_URL=https://your-backend.railway.app/api
```

5. **Deploy** and get your Vercel URL: `https://your-app.vercel.app`

## Step 5: Update CORS Settings

1. **Go back to Railway**
2. **Update FRONTEND_URL** environment variable:
   ```
   FRONTEND_URL=https://your-app.vercel.app
   ```
3. **Redeploy backend**

## Step 6: Test Deployment

Visit your Vercel frontend URL and test:
- ✅ Registration works
- ✅ Login works  
- ✅ Exam creation works
- ✅ Question answering works
- ✅ Results display works

## Your Live App URLs

- **🌐 Frontend**: https://your-app.vercel.app
- **🔧 Backend API**: https://your-backend.railway.app/api
- **💗 Health Check**: https://your-backend.railway.app/api/health

## Default Admin Credentials

- **Email**: admin@togafmock.com
- **Password**: SecureAdmin123!

## Free Tier Limits

**Neon.tech:**
- ✅ 3GB storage
- ✅ 1 database
- ✅ Always-on availability
- ✅ No time limits

**Railway.app:**
- ✅ $5 free credit monthly (~500 hours)
- ✅ 1GB RAM per service
- ✅ 1GB disk space
- ✅ Custom domains

**Vercel:**
- ✅ Unlimited static sites
- ✅ 100GB bandwidth/month
- ✅ Global CDN
- ✅ Automatic SSL
- ✅ Custom domains

## Monitoring Your App

**Railway Dashboard:**
- View logs and metrics
- Monitor resource usage
- Track remaining credits

**Vercel Analytics:**
- Page views and performance
- User analytics
- Build logs

**Neon Console:**
- Database size and usage
- Connection monitoring
- Query performance

## Automatic Deployments

Both Vercel and Railway will automatically redeploy when you push to GitHub:

```bash
# Make changes to your code
git add .
git commit -m "Update feature"
git push

# Both frontend and backend will auto-deploy!
```

## Custom Domain (Optional - FREE)

### For Vercel (Frontend):
1. **Buy domain** from any registrar
2. **In Vercel**: Settings → Domains → Add domain
3. **Update DNS** as instructed
4. **Free SSL** automatically provided

### For Railway (Backend):
1. **In Railway**: Settings → Domains → Add domain
2. **Use subdomain** like `api.yourdomain.com`
3. **Update frontend environment variable**

## Scaling Within Free Limits

**Optimize for free tier:**
- Database queries are efficient (using Prisma)
- Frontend is static (fast CDN delivery)
- Backend sleeps when idle (Railway feature)
- Minimal resource usage design

This setup can handle **hundreds of concurrent users** within free limits!

## Troubleshooting

**Backend not responding:**
- Check Railway logs
- Verify DATABASE_URL is correct
- Ensure all environment variables are set

**Frontend API errors:**
- Verify VITE_API_BASE_URL points to Railway backend
- Check CORS settings (FRONTEND_URL in backend)
- Clear browser cache

**Database connection issues:**
- Verify Neon database is active
- Check connection string format
- Ensure SSL mode is enabled

## Support

This deployment is production-ready and can scale to thousands of users. The free tiers are generous and perfect for a TOGAF exam platform!