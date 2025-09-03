import { Router } from 'express';
import { ExamController } from '@/presentation/controllers/ExamController';
import { authMiddleware } from '@/presentation/middleware/auth';
import { AuthService } from '@/application/services/AuthService';
import { ExamRepository } from '@/domain/repositories/ExamRepository';

export const createExamRoutes = (authService: AuthService, examRepository: ExamRepository): Router => {
  const router = Router();
  const examController = new ExamController(examRepository);

  // All exam routes require authentication
  router.use(authMiddleware(authService));

  // Exam management
  router.post('/', examController.createExam);
  router.get('/history', examController.getUserExamHistory);
  
  // Exam session management
  router.get('/:examId', examController.getExamSession);
  router.post('/:examId/answers', examController.submitAnswer);
  router.post('/:examId/complete', examController.completeExam);
  router.post('/:examId/abandon', examController.abandonExam);
  router.get('/:examId/progress', examController.getExamProgress);
  
  // Exam results
  router.get('/:examId/result', examController.getExamResult);

  return router;
};