# TOGAF Mock Exam Platform

A complete web application for TOGAF certification mock exams with user authentication, exam management, and admin dashboard.

## Architecture

```
togaf-mock-exam/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── domain/         # Business logic & entities
│   │   ├── application/    # Use cases & services
│   │   ├── infrastructure/ # Database & external services
│   │   └── presentation/   # API controllers & routes
│   ├── migrations/         # Database migrations
│   └── tests/             # Backend tests
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API service layer
│   │   ├── stores/        # Zustand state stores
│   │   └── types/         # TypeScript type definitions
│   └── public/           # Static assets
├── docker-compose.yml    # Development environment
├── Dockerfile.backend    # Backend container
├── Dockerfile.frontend   # Frontend container
└── docs/                # Documentation
```

## Technology Stack

- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Zustand
- **Database**: PostgreSQL
- **Authentication**: JWT with refresh tokens
- **Deployment**: Docker, AWS/Render/Railway

## Quick Start

1. Clone the repository
2. Install dependencies: `npm install` in both backend/ and frontend/
3. Set up environment variables
4. Run with Docker: `docker-compose up -d`
5. Access at http://localhost:3000

## Features

- ✅ User registration and authentication
- ✅ Mock exam engine with timer
- ✅ Question randomization
- ✅ Real-time scoring and results
- ✅ Admin dashboard for question management
- ✅ Mobile-responsive design
- ✅ Progress tracking

## Deployment Options

### Free Tier (Prototype)
- **Frontend**: Vercel/Netlify
- **Backend**: Render/Railway free tier
- **Database**: Neon/Supabase free tier

### Production
- **AWS**: ECS + RDS
- **GCP**: Cloud Run + Cloud SQL
- **Azure**: Container Apps + PostgreSQL