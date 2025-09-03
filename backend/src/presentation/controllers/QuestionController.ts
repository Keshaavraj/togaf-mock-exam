import { Request, Response } from 'express';
import { z } from 'zod';
import { QuestionRepository } from '@/domain/repositories/QuestionRepository';
import { CategoryRepository } from '@/domain/repositories/CategoryRepository';

const createQuestionSchema = z.object({
  text: z.string().min(1),
  type: z.enum(['MULTIPLE_CHOICE', 'TRUE_FALSE']).default('MULTIPLE_CHOICE'),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
  explanation: z.string().optional(),
  categoryId: z.string(),
  options: z.array(z.object({
    text: z.string().min(1),
    isCorrect: z.boolean()
  })).min(2)
});

const updateQuestionSchema = createQuestionSchema.partial().extend({
  id: z.string()
});

const questionFiltersSchema = z.object({
  categoryId: z.string().optional(),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).optional(),
  type: z.enum(['MULTIPLE_CHOICE', 'TRUE_FALSE']).optional(),
  limit: z.string().transform(val => parseInt(val)).optional(),
  offset: z.string().transform(val => parseInt(val)).optional()
});

export class QuestionController {
  constructor(
    private readonly questionRepository: QuestionRepository,
    private readonly categoryRepository: CategoryRepository
  ) {}

  getQuestions = async (req: Request, res: Response): Promise<void> => {
    try {
      const filters = questionFiltersSchema.parse(req.query);
      
      const questions = await this.questionRepository.findMany({
        ...filters,
        limit: filters.limit || 20,
        offset: filters.offset || 0
      });

      const totalCount = await this.questionRepository.count({
        categoryId: filters.categoryId,
        difficulty: filters.difficulty,
        type: filters.type
      });

      res.json({
        questions,
        pagination: {
          total: totalCount,
          limit: filters.limit || 20,
          offset: filters.offset || 0,
          hasMore: (filters.offset || 0) + (filters.limit || 20) < totalCount
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get questions'
      });
    }
  };

  getQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      
      const question = await this.questionRepository.findById(id);
      
      if (!question) {
        res.status(404).json({ error: 'Question not found' });
        return;
      }

      res.json(question);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get question'
      });
    }
  };

  createQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = createQuestionSchema.parse(req.body);

      // Validate that category exists
      const category = await this.categoryRepository.findById(data.categoryId);
      if (!category) {
        res.status(400).json({ error: 'Category not found' });
        return;
      }

      // Validate options based on question type
      if (data.type === 'TRUE_FALSE' && data.options.length !== 2) {
        res.status(400).json({ error: 'True/False questions must have exactly 2 options' });
        return;
      }

      // Validate that at least one option is correct
      const correctOptions = data.options.filter(opt => opt.isCorrect);
      if (correctOptions.length === 0) {
        res.status(400).json({ error: 'At least one option must be marked as correct' });
        return;
      }

      // For single-choice questions, only one option should be correct
      if (data.type === 'MULTIPLE_CHOICE' && correctOptions.length > 1) {
        // Allow multiple correct answers, but warn in logs
        console.warn(`Question has ${correctOptions.length} correct answers`);
      }

      const question = await this.questionRepository.create(data);

      res.status(201).json({
        message: 'Question created successfully',
        question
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
        error: error instanceof Error ? error.message : 'Failed to create question'
      });
    }
  };

  updateQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const data = updateQuestionSchema.parse({ ...req.body, id });

      // Check if question exists
      const existingQuestion = await this.questionRepository.findById(id);
      if (!existingQuestion) {
        res.status(404).json({ error: 'Question not found' });
        return;
      }

      // Validate category if provided
      if (data.categoryId) {
        const category = await this.categoryRepository.findById(data.categoryId);
        if (!category) {
          res.status(400).json({ error: 'Category not found' });
          return;
        }
      }

      // Validate options if provided
      if (data.options) {
        if (data.type === 'TRUE_FALSE' && data.options.length !== 2) {
          res.status(400).json({ error: 'True/False questions must have exactly 2 options' });
          return;
        }

        const correctOptions = data.options.filter(opt => opt.isCorrect);
        if (correctOptions.length === 0) {
          res.status(400).json({ error: 'At least one option must be marked as correct' });
          return;
        }
      }

      const question = await this.questionRepository.update(data);

      res.json({
        message: 'Question updated successfully',
        question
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
        error: error instanceof Error ? error.message : 'Failed to update question'
      });
    }
  };

  deleteQuestion = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      // Check if question exists
      const existingQuestion = await this.questionRepository.findById(id);
      if (!existingQuestion) {
        res.status(404).json({ error: 'Question not found' });
        return;
      }

      await this.questionRepository.delete(id);

      res.json({ message: 'Question deleted successfully' });
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to delete question'
      });
    }
  };

  getRandomQuestions = async (req: Request, res: Response): Promise<void> => {
    try {
      const schema = z.object({
        count: z.string().transform(val => parseInt(val)).pipe(z.number().min(1).max(100)),
        categoryId: z.string().optional(),
        difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).optional(),
        type: z.enum(['MULTIPLE_CHOICE', 'TRUE_FALSE']).optional()
      });

      const params = schema.parse(req.query);

      const questions = await this.questionRepository.getRandomQuestions(params.count, {
        categoryId: params.categoryId,
        difficulty: params.difficulty,
        type: params.type
      });

      res.json(questions);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get random questions'
      });
    }
  };
}