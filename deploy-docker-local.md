# Deploy Locally with Docker

## Prerequisites
- Docker Desktop installed and running
- At least 4GB RAM available
- Ports 3000, 3001, 5432 available

## Step 1: Verify Docker Installation

```bash
docker --version
docker-compose --version
```

If not installed, download from [docker.com](https://www.docker.com/products/docker-desktop/)

## Step 2: Clone and Setup

```bash
# If you haven't already
cd /path/to/your/projects
git clone <your-repo-url>
cd TOGAF_MOCK

# Copy environment file (already created)
ls -la .env
```

## Step 3: Generate Secure Secrets

```bash
# On Windows (PowerShell)
[System.Web.Security.Membership]::GeneratePassword(32, 0)

# On macOS/Linux
openssl rand -hex 32

# Or use online generator: https://generate-secret.vercel.app/32
```

Update `.env` file with secure secrets:
```bash
JWT_SECRET=your-32-character-secret-here
JWT_REFRESH_SECRET=your-different-32-character-secret-here
ADMIN_PASSWORD=your-secure-admin-password
```

## Step 4: Deploy with Docker Compose

```bash
# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

## Step 5: Initialize Database

```bash
# Wait for services to be healthy, then:
docker-compose exec backend npm run db:migrate
docker-compose exec backend npm run db:seed
```

## Step 6: Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## Default Login Credentials

- **Admin**: admin@togafmock.com / admin123
- **User**: user@togafmock.com / user123

## Management Commands

```bash
# Stop services
docker-compose stop

# Restart services
docker-compose restart

# Update services (after code changes)
docker-compose build
docker-compose up -d

# Remove everything (including data!)
docker-compose down -v

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

## Troubleshooting

### Port Conflicts
```bash
# Check what's using ports
netstat -tulpn | grep :3000
netstat -tulpn | grep :3001
netstat -tulpn | grep :5432

# Kill processes if needed
sudo kill -9 $(sudo lsof -t -i:3000)
```

### Database Issues
```bash
# Access database directly
docker-compose exec postgres psql -U togaf_user -d togaf_mock_exam

# Reset database (careful!)
docker-compose down -v
docker-compose up -d
# Wait for services to start, then re-run migrations
```

### Container Issues
```bash
# Remove all containers and rebuild
docker-compose down
docker system prune -f
docker-compose build --no-cache
docker-compose up -d
```

## Making Code Changes

After modifying code:

```bash
# Rebuild specific service
docker-compose build backend
docker-compose up -d backend

# Or rebuild all
docker-compose build
docker-compose up -d
```

## Production Configuration

For production deployment on your own server:

1. **Update .env with production values**
2. **Use docker-compose.prod.yml**
3. **Set up reverse proxy (Nginx)**
4. **Configure SSL certificates**
5. **Set up backup strategies**

## Monitoring

```bash
# Monitor resource usage
docker stats

# Check service health
curl http://localhost:3001/api/health

# Database connection test
docker-compose exec backend npm run db:status
```