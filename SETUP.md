# TOGAF Mock Exam Platform - Setup Guide

## Development Setup

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 12+
- Git

### Quick Start (Development)

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd TOGAF_MOCK
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Copy environment file
   cp .env.example .env
   
   # Update DATABASE_URL in .env
   # DATABASE_URL="postgresql://username:password@localhost:5432/togaf_mock_exam"
   
   # Generate Prisma client
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   
   # Seed database
   npm run db:seed
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   
   # Create environment file
   echo "VITE_API_BASE_URL=http://localhost:3001/api" > .env.local
   ```

4. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

5. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001/api
   - API Health: http://localhost:3001/api/health

### Default Credentials
- **Admin**: admin@togafmock.com / admin123
- **User**: user@togafmock.com / user123

## Project Structure

```
TOGAF_MOCK/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── domain/         # Business logic & entities
│   │   ├── application/    # Use cases & services
│   │   ├── infrastructure/ # Database & external services
│   │   └── presentation/   # Controllers & routes
│   ├── prisma/             # Database schema & migrations
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   ├── stores/         # Zustand state stores
│   │   └── types/          # TypeScript types
│   └── package.json
├── docker-compose.yml      # Development environment
├── Dockerfile.backend      # Backend container
├── Dockerfile.frontend     # Frontend container
└── README.md
```

## Technology Stack

### Backend
- **Framework**: Node.js with Express
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with refresh tokens
- **Validation**: Zod
- **Architecture**: Clean Architecture (Domain-driven)

### Frontend
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router v6
- **API Client**: Axios with React Query
- **Forms**: React Hook Form with Zod validation
- **Notifications**: React Hot Toast

### DevOps & Deployment
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL
- **Proxy**: Nginx (production)
- **Cloud Options**: AWS, Render, Railway, Vercel

## Environment Variables

### Backend (.env)
```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/togaf_mock_exam"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Server Configuration
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"

# Admin User (for seeding)
ADMIN_EMAIL="admin@togafmock.com"
ADMIN_PASSWORD="admin123"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env.local)
```bash
VITE_API_BASE_URL=http://localhost:3001/api
```

## Database Schema

### Core Entities
- **Users**: Authentication and user management
- **Categories**: Question categories (ADM Phases, Enterprise Continuum, etc.)
- **Questions**: TOGAF exam questions with options
- **ExamAttempts**: User exam sessions and results
- **UserAnswers**: Individual question responses

### Key Features
- **Role-based access** (USER/ADMIN)
- **JWT authentication** with refresh tokens
- **Exam session management** with timer
- **Real-time progress tracking**
- **Detailed result analytics**
- **Question randomization**

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Categories
- `GET /api/categories` - List all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Questions
- `GET /api/questions` - List questions with filters
- `GET /api/questions/:id` - Get question by ID
- `GET /api/questions/random` - Get random questions
- `POST /api/questions` - Create question (Admin)
- `PUT /api/questions/:id` - Update question (Admin)
- `DELETE /api/questions/:id` - Delete question (Admin)

### Exams
- `POST /api/exams` - Create new exam attempt
- `GET /api/exams/:id` - Get exam session
- `POST /api/exams/:id/answers` - Submit answer
- `POST /api/exams/:id/complete` - Complete exam
- `GET /api/exams/:id/result` - Get exam results
- `GET /api/exams/history` - Get user exam history
- `POST /api/exams/:id/abandon` - Abandon exam

## Development Commands

### Backend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with sample data
npm run test         # Run tests
npm run lint         # Run ESLint
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Database Commands

### Useful Prisma Commands
```bash
# View database in browser
npx prisma studio

# Reset database (careful in production!)
npx prisma migrate reset

# Check migration status
npx prisma migrate status

# Generate new migration
npx prisma migrate dev --name description
```

## Testing

### Backend Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Manual API Testing
Use tools like:
- Postman/Insomnia for API testing
- Browser for frontend testing
- Prisma Studio for database inspection

## Troubleshooting

### Common Development Issues

1. **Database Connection Error**
   - Check if PostgreSQL is running
   - Verify DATABASE_URL in .env
   - Ensure database exists

2. **Port Already in Use**
   - Kill process: `lsof -ti:3001 | xargs kill -9`
   - Or change PORT in .env

3. **Prisma Client Issues**
   - Regenerate client: `npm run db:generate`
   - Check schema changes: `npx prisma db pull`

4. **Frontend API Errors**
   - Check VITE_API_BASE_URL in .env.local
   - Verify backend is running on correct port
   - Check browser console for CORS errors

5. **Authentication Issues**
   - Clear browser localStorage
   - Check JWT secrets match in both environments
   - Verify token expiration settings

### Debug Commands
```bash
# Check processes
ps aux | grep node

# Check ports
lsof -i :3000
lsof -i :3001
lsof -i :5432

# Check logs
tail -f backend/logs/app.log
docker-compose logs -f backend
```

## Code Style & Best Practices

### TypeScript
- Strict type checking enabled
- Use interfaces for API contracts
- Implement proper error handling
- Follow clean architecture principles

### React
- Functional components with hooks
- Custom hooks for business logic
- Proper state management with Zustand
- Component composition patterns

### Database
- Use Prisma migrations for schema changes
- Implement proper indexes
- Follow naming conventions
- Use transactions for complex operations

## Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/new-feature`
3. **Follow code style guidelines**
4. **Write tests for new functionality**
5. **Update documentation**
6. **Submit pull request**

### Code Review Checklist
- [ ] Code follows TypeScript best practices
- [ ] Proper error handling implemented
- [ ] Security considerations addressed
- [ ] Performance optimizations applied
- [ ] Tests written and passing
- [ ] Documentation updated

## Next Steps

After setup:
1. **Explore the codebase** - Start with `/src` directories
2. **Run the application** - Test all features
3. **Read the database schema** - Understand data relationships
4. **Test API endpoints** - Use Postman or similar
5. **Customize for your needs** - Add features, modify questions
6. **Deploy to production** - Follow deployment guide

## Support

For issues and questions:
1. Check this documentation
2. Review error logs
3. Check GitHub issues
4. Test with default data first
5. Verify environment configuration