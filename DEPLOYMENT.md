# TOGAF Mock Exam Platform - Deployment Guide

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed
- At least 2GB RAM available
- Ports 3000, 3001, and 5432 available

### 1. Clone and Setup
```bash
git clone <repository-url>
cd TOGAF_MOCK
cp .env.example .env
```

### 2. Update Environment Variables
Edit `.env` file:
```bash
# Generate secure secrets (use openssl rand -hex 32)
JWT_SECRET=your-secure-32-char-secret-key-here
JWT_REFRESH_SECRET=your-secure-32-char-refresh-key-here

# Admin credentials
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=secure-admin-password

# Frontend URL (update for production)
VITE_API_BASE_URL=https://yourdomain.com/api
```

### 3. Deploy
```bash
# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### 4. Initialize Database
```bash
# Run migrations and seed data
docker-compose exec backend npm run db:migrate
docker-compose exec backend npm run db:seed
```

### 5. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Admin Login: admin@togafmock.com / admin123
- User Login: user@togafmock.com / user123

## Production Deployment Options

### Option 1: Cloud Platforms (Recommended)

#### AWS Deployment
**Services Needed:**
- ECS/Fargate for containers
- RDS PostgreSQL for database
- ALB for load balancing
- CloudFront for CDN
- Route53 for DNS

**Estimated Cost:** $50-150/month

#### Render.com (Easiest)
**Services:**
- Web Service (Backend): $7/month
- Static Site (Frontend): Free
- PostgreSQL: $7/month

**Total:** ~$14/month

#### Railway.app
**Services:**
- Backend + Frontend + Database: $5-20/month
- Auto-deployments from GitHub
- Built-in monitoring

### Option 2: VPS Deployment

#### DigitalOcean Droplet ($12/month)
```bash
# 1. Create droplet with Docker pre-installed
# 2. Clone repository
git clone <your-repo>
cd TOGAF_MOCK

# 3. Setup environment
cp .env.example .env
# Edit .env with production values

# 4. Deploy with Docker Compose
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# 5. Setup reverse proxy (Nginx)
# 6. Configure SSL with Let's Encrypt
```

#### Linode ($10-20/month)
Similar to DigitalOcean with their one-click Docker app.

### Option 3: Free Tier Deployment

#### Frontend: Vercel/Netlify (Free)
```bash
# Build and deploy frontend
cd frontend
npm run build
# Connect to Vercel/Netlify GitHub integration
```

#### Backend: Railway/Render (Free tier available)
- Connect GitHub repository
- Auto-deploy on push
- Environment variables in dashboard

#### Database: Neon/Supabase (Free tier)
- Create PostgreSQL database
- Update DATABASE_URL in environment

## Production Configuration

### Environment Variables
```bash
# Production .env
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@host:5432/dbname
JWT_SECRET=<64-char-secret>
JWT_REFRESH_SECRET=<64-char-secret>
FRONTEND_URL=https://yourdomain.com
PORT=3001

# Rate limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=https://yourdomain.com
```

### SSL/HTTPS Setup
```bash
# With Let's Encrypt
certbot --nginx -d yourdomain.com -d api.yourdomain.com
```

### Monitoring and Logging
- Use PM2 for process management
- Setup log rotation
- Monitor with Uptime Kuma or similar
- Database backup automation

## Scaling Recommendations

### Performance Optimization
1. **Database Indexing**
   - Add indexes on frequently queried columns
   - Use connection pooling
   - Enable query caching

2. **API Optimization**
   - Implement Redis caching
   - Use CDN for static assets
   - Enable gzip compression
   - Add request/response caching

3. **Frontend Optimization**
   - Code splitting
   - Lazy loading
   - Service worker for offline support
   - Image optimization

### Horizontal Scaling
1. **Load Balancer**
   - Multiple backend instances
   - Health check endpoints
   - Session handling with Redis

2. **Database**
   - Read replicas for queries
   - Connection pooling
   - Database partitioning

3. **Caching Layer**
   - Redis for session storage
   - Cache frequently accessed data
   - CDN for static assets

### High Availability
1. **Multi-region deployment**
2. **Database clustering**
3. **Automated backups**
4. **Health monitoring**
5. **Auto-scaling groups**

## Security Checklist

### Application Security
- [ ] Strong JWT secrets (32+ chars)
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (Prisma ORM)
- [ ] XSS protection headers
- [ ] CORS properly configured
- [ ] HTTPS enforced

### Infrastructure Security
- [ ] Firewall rules configured
- [ ] Database not publicly accessible
- [ ] Regular security updates
- [ ] SSL certificates auto-renewal
- [ ] Secrets management (not in code)
- [ ] Backup encryption
- [ ] Access logging enabled

## Troubleshooting

### Common Issues
1. **Database Connection Failed**
   - Check DATABASE_URL format
   - Verify database is running
   - Check network connectivity

2. **CORS Errors**
   - Update FRONTEND_URL in backend env
   - Check CORS configuration

3. **Authentication Issues**
   - Verify JWT secrets match
   - Check token expiration times
   - Clear browser local storage

4. **Port Conflicts**
   - Change ports in docker-compose.yml
   - Update environment variables accordingly

### Health Checks
```bash
# Backend health
curl http://localhost:3001/api/health

# Database connection
docker-compose exec backend npm run db:status

# Frontend build
curl http://localhost:3000
```

## Maintenance

### Regular Tasks
- [ ] Update dependencies monthly
- [ ] Database backup verification
- [ ] Monitor disk usage
- [ ] Check application logs
- [ ] Security patch updates
- [ ] Performance monitoring review

### Backup Strategy
1. **Database backups**: Daily automated
2. **Application code**: Version control
3. **Environment configs**: Secure storage
4. **User data**: Regular exports
5. **Recovery testing**: Monthly

## Support and Updates

### Getting Help
1. Check logs: `docker-compose logs -f`
2. Database queries: Use Prisma Studio
3. API testing: Use built-in health endpoints
4. Frontend debugging: Browser dev tools

### Version Updates
1. Test in staging environment
2. Backup database before update
3. Update Docker images
4. Run database migrations
5. Monitor post-deployment metrics