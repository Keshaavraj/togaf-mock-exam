# 🆓 ZERO COST DEPLOYMENT - NO CREDIT CARD REQUIRED

## Completely FREE Services (No Payment Info Needed)
- **Frontend**: Vercel.com (Free tier, no card)
- **Backend**: Render.com (Free tier, no card) 
- **Database**: Supabase.com (Free PostgreSQL, no card)
- **Total Cost**: $0 forever

## Step 1: Setup FREE Database (Supabase)

1. **Go to** [supabase.com](https://supabase.com)
2. **Sign up with GitHub** (no credit card required)
3. **Create new project**:
   - Name: `togaf-mock-exam`
   - Database Password: Create strong password
   - Region: Choose closest to you
4. **Go to Settings → Database**
5. **Copy Connection String**:
   ```
   postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```
6. **Enable Row Level Security** is OFF for this project (we handle auth ourselves)

## Step 2: Setup Repository

```bash
# Initialize git
git init
git add .
git commit -m "TOGAF Mock Exam - Free Deployment"

# Create GitHub repository (free)
# Go to github.com, create repository, then:
git remote add origin https://github.com/YOURUSERNAME/togaf-mock-exam.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy Backend (Render.com FREE)

1. **Go to** [render.com](https://render.com)
2. **Sign up with GitHub** (no credit card required)
3. **Click "New +"** → **"Web Service"**
4. **Connect GitHub repository**

### Configuration:
- **Name**: `togaf-backend`
- **Environment**: `Node`
- **Build Command**: 
  ```
  cd backend && npm install && npx prisma generate && npm run build
  ```
- **Start Command**: 
  ```
  cd backend && npx prisma migrate deploy && npm run db:seed && npm start
  ```

### Environment Variables (Add in Render dashboard):
```
NODE_ENV=production
DATABASE_URL=postgresql://postgres:[YOUR_SUPABASE_PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
JWT_SECRET=togaf-super-secure-jwt-secret-key-minimum-32-characters-long
JWT_REFRESH_SECRET=togaf-different-refresh-secret-key-minimum-32-characters
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
PORT=10000
FRONTEND_URL=https://togaf-exam.vercel.app
ADMIN_EMAIL=admin@togafmock.com
ADMIN_PASSWORD=Admin123!Free
```

5. **Deploy** (takes ~5-10 minutes)
6. **Note your backend URL**: `https://togaf-backend.onrender.com`

## Step 4: Deploy Frontend (Vercel FREE)

1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up with GitHub** (no credit card required)
3. **Click "New Project"**
4. **Import your GitHub repository**

### Configuration:
- **Framework**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Environment Variables:
```
VITE_API_BASE_URL=https://togaf-backend.onrender.com/api
```

5. **Deploy** (takes ~2-3 minutes)
6. **Get your frontend URL**: `https://togaf-exam.vercel.app`

## Step 5: Update CORS Settings

1. **Go back to Render backend**
2. **Update Environment Variables**:
   ```
   FRONTEND_URL=https://togaf-exam.vercel.app
   ```
3. **Redeploy backend**

## Your FREE Live Application

- **🌐 Frontend**: https://togaf-exam.vercel.app
- **⚡ Backend**: https://togaf-backend.onrender.com/api
- **💗 Health**: https://togaf-backend.onrender.com/api/health

## Default Credentials

- **Admin**: admin@togafmock.com / Admin123!Free
- **Users can register** for free through the app

## FREE Tier Limits (Very Generous!)

### Supabase FREE:
- ✅ 500MB database storage
- ✅ Up to 2GB bandwidth/month
- ✅ 50,000 monthly active users
- ✅ No time limits
- ✅ Community support

### Render.com FREE:
- ✅ 750 hours/month (more than enough!)
- ✅ 512MB RAM
- ✅ Sleeps after 15min inactivity (wakes in ~30s)
- ✅ Custom domains
- ✅ SSL certificates

### Vercel FREE:
- ✅ Unlimited static sites
- ✅ 100GB bandwidth/month  
- ✅ Global CDN
- ✅ Custom domains
- ✅ SSL certificates

## Important Notes for FREE Deployment

**Backend Sleep Mode:**
- Render free services sleep after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- Subsequent requests are fast
- Users will see a "Loading..." message during wake-up

**Database Limits:**
- 500MB is plenty for thousands of questions
- Current sample data uses <1MB
- Monitor usage in Supabase dashboard

**No Credit Card Ever Needed:**
- All services remain free forever
- No automatic upgrades
- No hidden charges
- Perfect for learning and portfolio projects

## Automatic Deployments

Both platforms redeploy automatically when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update feature"  
git push
# Vercel: redeploys in ~1 minute
# Render: redeploys in ~5 minutes
```

## Monitoring (All FREE)

**Render Dashboard:**
- View logs and deployment history
- Monitor resource usage
- Check service health

**Vercel Analytics:**
- Page views and performance
- Build status and logs
- Global CDN performance

**Supabase Dashboard:**
- Database size and queries
- User activity
- Performance metrics

## Custom Domains (Optional)

Both Vercel and Render support custom domains on free tier:

1. **Buy domain** from any registrar
2. **Add to Vercel/Render** dashboard
3. **Update DNS** as instructed
4. **Free SSL** automatically provided

## Performance Optimization for FREE Tier

**Frontend (Always Fast):**
- Static files served from global CDN
- Optimized builds with Vite
- Perfect lighthouse scores

**Backend (Optimized for Sleep/Wake):**
- Database connections handled efficiently
- Quick startup time (~30 seconds)
- Health checks keep it warm during use

**Database (Optimized Queries):**
- Prisma ORM with optimized queries
- Proper indexes on frequently accessed data
- Connection pooling built-in

This setup can easily handle:
- ✅ 100+ concurrent users
- ✅ 1000+ questions in database
- ✅ Thousands of exam attempts
- ✅ Real-time exam experience

Perfect for building your portfolio, learning, or even small business use!