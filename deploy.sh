#!/bin/bash

# TOGAF Mock Exam Platform Deployment Script
# This script helps set up and deploy the application

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 TOGAF Mock Exam Platform Deployment${NC}"
echo "========================================"

# Check if .env file exists
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Creating from template...${NC}"
    cp .env.example .env
    echo -e "${RED}❗ Please update .env file with your secure secrets before continuing!${NC}"
    exit 1
fi

# Function to generate secure secret
generate_secret() {
    if command -v openssl &> /dev/null; then
        openssl rand -hex 32
    elif command -v node &> /dev/null; then
        node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    else
        echo "random-secret-please-change-this-to-something-secure-$(date +%s)"
    fi
}

# Function to check Docker
check_docker() {
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}❌ Docker not found. Please install Docker first.${NC}"
        echo "Visit: https://docs.docker.com/get-docker/"
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
        echo -e "${RED}❌ Docker Compose not found. Please install Docker Compose.${NC}"
        exit 1
    fi
}

# Function for local Docker deployment
deploy_docker_local() {
    echo -e "${BLUE}🐳 Deploying with Docker locally...${NC}"
    
    check_docker
    
    # Check if secrets need to be generated
    if grep -q "change-in-production" .env; then
        echo -e "${YELLOW}⚠️  Generating secure secrets...${NC}"
        JWT_SECRET=$(generate_secret)
        JWT_REFRESH_SECRET=$(generate_secret)
        
        # Update .env file
        sed -i.bak "s/JWT_SECRET=.*/JWT_SECRET=$JWT_SECRET/" .env
        sed -i.bak "s/JWT_REFRESH_SECRET=.*/JWT_REFRESH_SECRET=$JWT_REFRESH_SECRET/" .env
        
        echo -e "${GREEN}✅ Generated secure JWT secrets${NC}"
    fi
    
    echo -e "${BLUE}📦 Building and starting services...${NC}"
    
    # Build and start services
    docker-compose down -v 2>/dev/null || true
    docker-compose build
    docker-compose up -d
    
    echo -e "${BLUE}⏳ Waiting for services to be healthy...${NC}"
    
    # Wait for backend to be ready
    for i in {1..30}; do
        if curl -s http://localhost:3001/api/health > /dev/null; then
            break
        fi
        echo -n "."
        sleep 2
    done
    echo ""
    
    echo -e "${BLUE}🗄️  Setting up database...${NC}"
    
    # Run migrations and seed
    docker-compose exec -T backend npm run db:migrate || true
    docker-compose exec -T backend npm run db:seed || true
    
    echo -e "${GREEN}✅ Deployment completed!${NC}"
    echo ""
    echo -e "${BLUE}🌐 Access your application:${NC}"
    echo -e "   Frontend: ${GREEN}http://localhost:3000${NC}"
    echo -e "   Backend:  ${GREEN}http://localhost:3001/api${NC}"
    echo -e "   Health:   ${GREEN}http://localhost:3001/api/health${NC}"
    echo ""
    echo -e "${BLUE}👤 Default credentials:${NC}"
    echo -e "   Admin: ${GREEN}admin@togafmock.com / admin123${NC}"
    echo -e "   User:  ${GREEN}user@togafmock.com / user123${NC}"
    echo ""
    echo -e "${YELLOW}📝 To view logs: docker-compose logs -f${NC}"
    echo -e "${YELLOW}🛑 To stop: docker-compose stop${NC}"
}

# Function to show deployment options
show_deployment_options() {
    echo -e "${BLUE}🎯 Choose your deployment method:${NC}"
    echo ""
    echo -e "${GREEN}1) Local Docker Deployment${NC} (Recommended for testing)"
    echo "   - Quick setup on your machine"
    echo "   - All services in containers"
    echo "   - Great for development"
    echo ""
    echo -e "${GREEN}2) Railway.app${NC} (Recommended for production)"
    echo "   - $5/month for all services"
    echo "   - Automatic deployments"
    echo "   - Built-in monitoring"
    echo "   - See: deploy-railway.md"
    echo ""
    echo -e "${GREEN}3) Vercel + Railway${NC} (Best performance)"
    echo "   - Free frontend hosting"
    echo "   - $5/month backend"
    echo "   - Global CDN"
    echo "   - See: deploy-vercel-railway.md"
    echo ""
    echo -e "${GREEN}4) Render.com${NC} (Free tier available)"
    echo "   - Free for testing"
    echo "   - $7/month each service for production"
    echo "   - See: deploy-render.md"
    echo ""
}

# Function to setup for cloud deployment
setup_cloud_deployment() {
    echo -e "${BLUE}☁️  Setting up for cloud deployment...${NC}"
    
    # Check if git repo exists
    if [ ! -d .git ]; then
        echo -e "${YELLOW}⚠️  Initializing git repository...${NC}"
        git init
        git add .
        git commit -m "Initial TOGAF Mock Exam Platform commit"
        echo -e "${GREEN}✅ Git repository initialized${NC}"
        echo ""
        echo -e "${BLUE}📝 Next steps:${NC}"
        echo "1. Create a GitHub repository"
        echo "2. Add remote: git remote add origin https://github.com/yourusername/togaf-mock-exam.git"
        echo "3. Push code: git push -u origin main"
        echo "4. Follow the deployment guide for your chosen platform"
    else
        echo -e "${GREEN}✅ Git repository already exists${NC}"
    fi
    
    # Update environment variables for cloud
    echo -e "${YELLOW}⚠️  Make sure to update these environment variables for cloud deployment:${NC}"
    echo "   - JWT_SECRET (generate a secure 32+ character secret)"
    echo "   - JWT_REFRESH_SECRET (generate a different secure secret)"
    echo "   - ADMIN_PASSWORD (set a secure admin password)"
    echo "   - FRONTEND_URL (set to your production frontend URL)"
    echo ""
}

# Main menu
case "${1:-}" in
    "docker")
        deploy_docker_local
        ;;
    "cloud")
        setup_cloud_deployment
        ;;
    "help")
        show_deployment_options
        ;;
    *)
        show_deployment_options
        echo -e "${BLUE}💻 Usage:${NC}"
        echo "  ./deploy.sh docker    - Deploy locally with Docker"
        echo "  ./deploy.sh cloud     - Setup for cloud deployment"
        echo "  ./deploy.sh help      - Show this help"
        echo ""
        echo -e "${BLUE}📚 For detailed cloud deployment guides, see:${NC}"
        echo "  - deploy-railway.md"
        echo "  - deploy-vercel-railway.md"
        echo "  - deploy-render.md"
        echo "  - deploy-docker-local.md"
        ;;
esac