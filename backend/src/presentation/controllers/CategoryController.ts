import { Request, Response } from 'express';
import { z } from 'zod';
import { CategoryRepository } from '@/domain/repositories/CategoryRepository';

const createCategorySchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional()
});

const updateCategorySchema = createCategorySchema.partial().extend({
  id: z.string()
});

export class CategoryController {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  getCategories = async (req: Request, res: Response): Promise<void> => {
    try {
      const categories = await this.categoryRepository.findAll();
      res.json(categories);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get categories'
      });
    }
  };

  getCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      
      const category = await this.categoryRepository.findById(id);
      
      if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }

      res.json(category);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get category'
      });
    }
  };

  createCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = createCategorySchema.parse(req.body);

      const category = await this.categoryRepository.create(data);

      res.status(201).json({
        message: 'Category created successfully',
        category
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(400).json({
        error: error instanceof Error ? error.message : 'Failed to create category'
      });
    }
  };

  updateCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const data = updateCategorySchema.parse({ ...req.body, id });

      // Check if category exists
      const existingCategory = await this.categoryRepository.findById(id);
      if (!existingCategory) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }

      const category = await this.categoryRepository.update(data);

      res.json({
        message: 'Category updated successfully',
        category
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(400).json({
        error: error instanceof Error ? error.message : 'Failed to update category'
      });
    }
  };

  deleteCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      // Check if category exists
      const existingCategory = await this.categoryRepository.findById(id);
      if (!existingCategory) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }

      await this.categoryRepository.delete(id);

      res.json({ message: 'Category deleted successfully' });
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to delete category'
      });
    }
  };
}