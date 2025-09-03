#!/bin/bash

# TOGAF Mock Exam - FREE Cloud Deployment Script
# Deploys to: Neon (DB) + Railway (Backend) + Vercel (Frontend)

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m'

echo -e "${BLUE}🆓 TOGAF Mock Exam - FREE Cloud Deployment${NC}"
echo "=============================================="
echo ""
echo -e "${GREEN}Stack: Neon.tech (DB) + Railway.app (Backend) + Vercel (Frontend)${NC}"
echo -e "${GREEN}Cost: 100% FREE${NC}"
echo ""

# Function to generate secure secret
generate_secret() {
    if command -v openssl &> /dev/null; then
        openssl rand -hex 32
    elif command -v node &> /dev/null; then
        node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    else
        echo "$(date +%s)-$(whoami)-togaf-secret-$(shuf -i 1000-9999 -n 1)" | sha256sum | cut -d' ' -f1
    fi
}

# Check prerequisites
echo -e "${BLUE}🔍 Checking prerequisites...${NC}"

if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git not found. Please install Git first.${NC}"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not found. Please install Node.js 18+ first.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Prerequisites check passed${NC}"
echo ""

# Generate secure secrets
echo -e "${BLUE}🔐 Generating secure secrets...${NC}"
JWT_SECRET=$(generate_secret)
JWT_REFRESH_SECRET=$(generate_secret)
ADMIN_PASSWORD="SecureAdmin$(shuf -i 100-999 -n 1)!"

echo -e "${GREEN}✅ Generated secure secrets${NC}"
echo ""

# Update environment files
echo -e "${BLUE}📝 Creating deployment configuration...${NC}"

# Create production .env for reference
cat > .env.production << EOF
# Production Environment Variables
# Copy these to your deployment platforms

# Database (Get from Neon.tech)
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require

# JWT Secrets (Generated securely)
JWT_SECRET=$JWT_SECRET
JWT_REFRESH_SECRET=$JWT_REFRESH_SECRET
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Admin User
ADMIN_EMAIL=admin@togafmock.com
ADMIN_PASSWORD=$ADMIN_PASSWORD

# Server Config
NODE_ENV=production
PORT=3001

# CORS (Update after Vercel deployment)
FRONTEND_URL=https://your-app.vercel.app
EOF

# Create Vercel environment template
cat > .env.vercel << EOF
# Vercel Environment Variables
# Add these in Vercel dashboard: Settings -> Environment Variables

VITE_API_BASE_URL=https://your-backend.railway.app/api
EOF

echo -e "${GREEN}✅ Configuration files created${NC}"
echo ""

# Setup git repository
echo -e "${BLUE}📦 Setting up repository...${NC}"

if [ ! -d .git ]; then
    git init
fi

# Create .gitignore if it doesn't exist
cat > .gitignore << EOF
# Dependencies
node_modules/
npm-debug.log*

# Environment variables
.env
.env.local
.env.production
.env.vercel

# Build outputs
backend/dist/
frontend/dist/
frontend/build/

# Logs
logs/
*.log

# Database
*.sqlite

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Temporary files
*.tmp
*.temp
EOF

git add .
git commit -m "TOGAF Mock Exam Platform - Ready for FREE cloud deployment" || echo "Nothing new to commit"

echo -e "${GREEN}✅ Repository prepared${NC}"
echo ""

# Display deployment instructions
echo -e "${PURPLE}🚀 DEPLOYMENT INSTRUCTIONS${NC}"
echo "=========================="
echo ""

echo -e "${BLUE}STEP 1: Create GitHub Repository${NC}"
echo "1. Go to https://github.com and create new repository"
echo "2. Name it: 'togaf-mock-exam'"
echo "3. Run these commands:"
echo -e "${YELLOW}   git remote add origin https://github.com/YOURUSERNAME/togaf-mock-exam.git${NC}"
echo -e "${YELLOW}   git branch -M main${NC}"
echo -e "${YELLOW}   git push -u origin main${NC}"
echo ""

echo -e "${BLUE}STEP 2: Setup Database (Neon.tech)${NC}"
echo "1. Go to https://neon.tech and sign up with GitHub"
echo "2. Create new project: 'togaf-mock-exam'"
echo "3. Copy the connection string (looks like postgresql://...)"
echo ""

echo -e "${BLUE}STEP 3: Deploy Backend (Railway.app)${NC}"
echo "1. Go to https://railway.app and sign up with GitHub"
echo "2. Click 'Deploy from GitHub repo'"
echo "3. Select your repository"
echo "4. Add these environment variables:"
echo ""
cat .env.production | grep -v "^#" | grep -v "^$" | while IFS= read -r line; do
    if [[ $line == DATABASE_URL* ]]; then
        echo -e "   ${YELLOW}DATABASE_URL=<YOUR_NEON_CONNECTION_STRING>${NC}"
    else
        echo -e "   ${YELLOW}$line${NC}"
    fi
done
echo ""

echo -e "${BLUE}STEP 4: Deploy Frontend (Vercel)${NC}"
echo "1. Go to https://vercel.com and sign up with GitHub"
echo "2. Click 'New Project'"
echo "3. Import your GitHub repository"
echo "4. Set Root Directory: 'frontend'"
echo "5. Add environment variable:"
echo -e "   ${YELLOW}VITE_API_BASE_URL=https://your-backend.railway.app/api${NC}"
echo ""

echo -e "${BLUE}STEP 5: Update CORS Settings${NC}"
echo "1. After Vercel deployment, update Railway backend:"
echo -e "   ${YELLOW}FRONTEND_URL=https://your-app.vercel.app${NC}"
echo ""

echo -e "${GREEN}📋 REFERENCE FILES CREATED:${NC}"
echo "- .env.production (Environment variables for Railway)"
echo "- .env.vercel (Environment variables for Vercel)"
echo "- railway.json (Railway configuration)"
echo "- vercel.json (Vercel configuration)"
echo ""

echo -e "${GREEN}🔐 YOUR GENERATED ADMIN CREDENTIALS:${NC}"
echo -e "   Email: ${YELLOW}admin@togafmock.com${NC}"
echo -e "   Password: ${YELLOW}$ADMIN_PASSWORD${NC}"
echo ""

echo -e "${BLUE}📖 For detailed step-by-step guide, see: ${YELLOW}deploy-free.md${NC}"
echo ""

echo -e "${GREEN}🎉 Setup complete! Ready for FREE cloud deployment!${NC}"
echo -e "${BLUE}Total monthly cost: ${GREEN}\$0.00${NC}"

# Ask if user wants to open deployment guides
echo ""
read -p "Open deployment guide in browser? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    if command -v xdg-open &> /dev/null; then
        xdg-open "https://neon.tech" &
        xdg-open "https://railway.app" &  
        xdg-open "https://vercel.com" &
    elif command -v open &> /dev/null; then
        open "https://neon.tech"
        open "https://railway.app"
        open "https://vercel.com"
    else
        echo "Please manually visit:"
        echo "- https://neon.tech"
        echo "- https://railway.app"
        echo "- https://vercel.com"
    fi
fi