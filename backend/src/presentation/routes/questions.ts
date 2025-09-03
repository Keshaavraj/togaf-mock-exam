import { Router } from 'express';
import { QuestionController } from '@/presentation/controllers/QuestionController';
import { authMiddleware, adminMiddleware } from '@/presentation/middleware/auth';
import { AuthService } from '@/application/services/AuthService';
import { QuestionRepository } from '@/domain/repositories/QuestionRepository';
import { CategoryRepository } from '@/domain/repositories/CategoryRepository';

export const createQuestionRoutes = (
  authService: AuthService, 
  questionRepository: QuestionRepository,
  categoryRepository: CategoryRepository
): Router => {
  const router = Router();
  const questionController = new QuestionController(questionRepository, categoryRepository);

  // Public routes (for exam taking)
  router.get('/random', questionController.getRandomQuestions);

  // Protected routes (require authentication)
  router.use(authMiddleware(authService));
  router.get('/', questionController.getQuestions);
  router.get('/:id', questionController.getQuestion);

  // Admin-only routes
  router.use(adminMiddleware);
  router.post('/', questionController.createQuestion);
  router.put('/:id', questionController.updateQuestion);
  router.delete('/:id', questionController.deleteQuestion);

  return router;
};