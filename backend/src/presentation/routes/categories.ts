import { Router } from 'express';
import { CategoryController } from '@/presentation/controllers/CategoryController';
import { authMiddleware, adminMiddleware } from '@/presentation/middleware/auth';
import { AuthService } from '@/application/services/AuthService';
import { CategoryRepository } from '@/domain/repositories/CategoryRepository';

export const createCategoryRoutes = (authService: AuthService, categoryRepository: CategoryRepository): Router => {
  const router = Router();
  const categoryController = new CategoryController(categoryRepository);

  // Public routes
  router.get('/', categoryController.getCategories);
  router.get('/:id', categoryController.getCategory);

  // Admin-only routes
  router.use(authMiddleware(authService));
  router.use(adminMiddleware);
  router.post('/', categoryController.createCategory);
  router.put('/:id', categoryController.updateCategory);
  router.delete('/:id', categoryController.deleteCategory);

  return router;
};