import { Router } from 'express';
import { AuthController } from '@/presentation/controllers/AuthController';
import { authMiddleware } from '@/presentation/middleware/auth';
import { AuthService } from '@/application/services/AuthService';
import { UserRepository } from '@/domain/repositories/UserRepository';

export const createAuthRoutes = (authService: AuthService, userRepository: UserRepository): Router => {
  const router = Router();
  const authController = new AuthController(authService, userRepository);

  // Public routes
  router.post('/register', authController.register);
  router.post('/login', authController.login);
  router.post('/refresh', authController.refreshToken);
  router.post('/logout', authController.logout);

  // Protected routes
  router.get('/profile', authMiddleware(authService), authController.getProfile);
  router.put('/profile', authMiddleware(authService), authController.updateProfile);

  return router;
};