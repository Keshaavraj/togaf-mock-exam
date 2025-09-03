import { Request, Response } from 'express';
import { z } from 'zod';
import { ExamRepository } from '@/domain/repositories/ExamRepository';
import { AuthenticatedRequest } from '@/presentation/middleware/auth';

const createExamSchema = z.object({
  totalQuestions: z.number().min(1).max(100),
  timeLimit: z.number().min(1).max(240), // in minutes
  randomizeQuestions: z.boolean().default(true),
  categories: z.array(z.string()).optional(),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).optional()
});

const submitAnswerSchema = z.object({
  questionId: z.string(),
  selectedOptionId: z.string().optional()
});

export class ExamController {
  constructor(private readonly examRepository: ExamRepository) {}

  createExam = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const config = createExamSchema.parse(req.body);

      const examAttempt = await this.examRepository.createExamAttempt({
        userId: authReq.user.id,
        config
      });

      res.status(201).json({
        message: 'Exam created successfully',
        examAttempt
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
        error: error instanceof Error ? error.message : 'Failed to create exam'
      });
    }
  };

  getExamSession = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { examId } = req.params;

      const examSession = await this.examRepository.getExamSession(examId, authReq.user.id);

      if (!examSession) {
        res.status(404).json({ error: 'Exam not found or already completed' });
        return;
      }

      res.json(examSession);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get exam session'
      });
    }
  };

  submitAnswer = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { examId } = req.params;
      const answerData = submitAnswerSchema.parse(req.body);

      const userAnswer = await this.examRepository.submitAnswer({
        examAttemptId: examId,
        questionId: answerData.questionId,
        selectedOptionId: answerData.selectedOptionId
      });

      res.json({
        message: 'Answer submitted successfully',
        userAnswer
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
        error: error instanceof Error ? error.message : 'Failed to submit answer'
      });
    }
  };

  completeExam = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { examId } = req.params;

      const examResult = await this.examRepository.completeExam(examId, authReq.user.id);

      res.json({
        message: 'Exam completed successfully',
        result: examResult
      });
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : 'Failed to complete exam'
      });
    }
  };

  getExamResult = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { examId } = req.params;

      const examResult = await this.examRepository.getExamResult(examId, authReq.user.id);

      if (!examResult) {
        res.status(404).json({ error: 'Exam result not found' });
        return;
      }

      res.json(examResult);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get exam result'
      });
    }
  };

  getUserExamHistory = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;

      const examHistory = await this.examRepository.getUserExamHistory(
        authReq.user.id,
        limit,
        offset
      );

      res.json(examHistory);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get exam history'
      });
    }
  };

  abandonExam = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { examId } = req.params;

      await this.examRepository.abandonExam(examId, authReq.user.id);

      res.json({ message: 'Exam abandoned successfully' });
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : 'Failed to abandon exam'
      });
    }
  };

  getExamProgress = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { examId } = req.params;

      const progress = await this.examRepository.getExamProgress(examId, authReq.user.id);

      if (!progress) {
        res.status(404).json({ error: 'Exam not found' });
        return;
      }

      res.json(progress);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get exam progress'
      });
    }
  };
}