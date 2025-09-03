import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { JwtService } from '@/infrastructure/auth/JwtService';
import { AuthService } from '@/application/services/AuthService';
import { PrismaUserRepository } from '@/infrastructure/repositories/PrismaUserRepository';
import { PrismaQuestionRepository } from '@/infrastructure/repositories/PrismaQuestionRepository';
import { PrismaExamRepository } from '@/infrastructure/repositories/PrismaExamRepository';
import { PrismaCategoryRepository } from '@/infrastructure/repositories/PrismaCategoryRepository';
import { createAuthRoutes } from './auth';
import { createExamRoutes } from './exams';
import { createQuestionRoutes } from './questions';
import { createCategoryRoutes } from './categories';

export const createApiRoutes = (prisma: PrismaClient): Router => {
  const router = Router();

  // Initialize services and repositories
  const jwtService = new JwtService();
  const userRepository = new PrismaUserRepository(prisma);
  const questionRepository = new PrismaQuestionRepository(prisma);
  const examRepository = new PrismaExamRepository(prisma, questionRepository);
  const categoryRepository = new PrismaCategoryRepository(prisma);
  const authService = new AuthService(userRepository, jwtService, prisma);

  // Health check
  router.get('/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development'
    });
  });

  // API routes
  router.use('/auth', createAuthRoutes(authService, userRepository));
  router.use('/categories', createCategoryRoutes(authService, categoryRepository));
  router.use('/questions', createQuestionRoutes(authService, questionRepository, categoryRepository));
  router.use('/exams', createExamRoutes(authService, examRepository));

  return router;
};