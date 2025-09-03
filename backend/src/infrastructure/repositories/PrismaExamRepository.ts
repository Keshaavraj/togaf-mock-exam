import { PrismaClient } from '@prisma/client';
import { ExamRepository } from '@/domain/repositories/ExamRepository';
import { QuestionRepository } from '@/domain/repositories/QuestionRepository';
import { ExamServiceImpl } from '@/domain/services/ExamService';
import { ExamAttempt, ExamSession, ExamResult, CreateExamData, SubmitAnswerData, UserAnswer } from '@/domain/entities/Exam';

export class PrismaExamRepository implements ExamRepository {
  private examService = new ExamServiceImpl();

  constructor(
    private readonly prisma: PrismaClient,
    private readonly questionRepository: QuestionRepository
  ) {}

  async createExamAttempt(data: CreateExamData): Promise<ExamAttempt> {
    const { userId, config } = data;

    // Validate config
    const validation = this.examService.validateExamConfig(config);
    if (!validation.valid) {
      throw new Error(`Invalid exam config: ${validation.errors.join(', ')}`);
    }

    // Get random questions
    const questions = await this.questionRepository.getRandomQuestions(config.totalQuestions, {
      categoryId: config.categories?.[0], // For simplicity, using first category
      difficulty: config.difficulty
    });

    if (questions.length < config.totalQuestions) {
      throw new Error(`Not enough questions available. Found ${questions.length}, need ${config.totalQuestions}`);
    }

    // Shuffle if configured
    const selectedQuestions = config.randomizeQuestions 
      ? this.examService.shuffleQuestions(questions.slice(0, config.totalQuestions))
      : questions.slice(0, config.totalQuestions);

    // Create exam attempt
    const examAttempt = await this.prisma.examAttempt.create({
      data: {
        userId,
        totalQuestions: config.totalQuestions,
        correctAnswers: 0,
        status: 'IN_PROGRESS',
        examQuestions: {
          create: selectedQuestions.map((question, index) => ({
            questionId: question.id,
            position: index + 1
          }))
        }
      }
    });

    return examAttempt;
  }

  async getExamSession(examAttemptId: string, userId: string): Promise<ExamSession | null> {
    const examAttempt = await this.prisma.examAttempt.findFirst({
      where: {
        id: examAttemptId,
        userId,
        status: 'IN_PROGRESS'
      },
      include: {
        examQuestions: {
          include: {
            question: {
              include: {
                options: true
              }
            }
          },
          orderBy: { position: 'asc' }
        },
        userAnswers: true
      }
    });

    if (!examAttempt) return null;

    // Check if exam time has expired (assuming 90 minutes default)
    const timeLimit = 90; // Could be stored in exam config
    if (this.examService.isExamTimeExpired(examAttempt.startedAt, timeLimit)) {
      // Auto-complete expired exam
      await this.completeExam(examAttemptId, userId);
      return null;
    }

    const questions = examAttempt.examQuestions.map(eq => ({
      id: eq.question.id,
      text: eq.question.text,
      type: eq.question.type,
      options: eq.question.options.map(opt => ({
        id: opt.id,
        text: opt.text
      })),
      position: eq.position
    }));

    return {
      ...examAttempt,
      questions,
      timeRemaining: this.examService.calculateTimeRemaining(examAttempt.startedAt, timeLimit)
    };
  }

  async submitAnswer(data: SubmitAnswerData): Promise<UserAnswer> {
    const { examAttemptId, questionId, selectedOptionId } = data;

    // Check if exam is still in progress
    const examAttempt = await this.prisma.examAttempt.findFirst({
      where: {
        id: examAttemptId,
        status: 'IN_PROGRESS'
      }
    });

    if (!examAttempt) {
      throw new Error('Exam not found or already completed');
    }

    // Upsert user answer
    const userAnswer = await this.prisma.userAnswer.upsert({
      where: {
        examAttemptId_questionId: {
          examAttemptId,
          questionId
        }
      },
      update: {
        selectedOptionId,
        answeredAt: new Date()
      },
      create: {
        examAttemptId,
        questionId,
        selectedOptionId,
        answeredAt: new Date()
      }
    });

    return userAnswer;
  }

  async completeExam(examAttemptId: string, userId: string): Promise<ExamResult> {
    const examAttempt = await this.prisma.examAttempt.findFirst({
      where: {
        id: examAttemptId,
        userId
      },
      include: {
        examQuestions: {
          include: {
            question: {
              include: {
                options: true,
                category: true
              }
            }
          },
          orderBy: { position: 'asc' }
        },
        userAnswers: {
          include: {
            selectedOption: true
          }
        }
      }
    });

    if (!examAttempt) {
      throw new Error('Exam not found');
    }

    if (examAttempt.status === 'COMPLETED') {
      // Return existing result
      return this.buildExamResult(examAttempt);
    }

    // Calculate score
    let correctAnswers = 0;
    const questionResults = examAttempt.examQuestions.map(eq => {
      const userAnswer = examAttempt.userAnswers.find(ua => ua.questionId === eq.question.id);
      const correctOption = eq.question.options.find(opt => opt.isCorrect);
      const isCorrect = userAnswer?.selectedOptionId === correctOption?.id;
      
      if (isCorrect) correctAnswers++;

      return {
        questionId: eq.question.id,
        isCorrect,
        category: eq.question.category.name,
        difficulty: eq.question.difficulty
      };
    });

    const score = this.examService.calculateScore(examAttempt.totalQuestions, correctAnswers);
    const timeSpent = Math.floor((new Date().getTime() - examAttempt.startedAt.getTime()) / 1000);

    // Update exam attempt
    const updatedExamAttempt = await this.prisma.examAttempt.update({
      where: { id: examAttemptId },
      data: {
        status: 'COMPLETED',
        score,
        correctAnswers,
        completedAt: new Date(),
        timeSpent
      },
      include: {
        examQuestions: {
          include: {
            question: {
              include: {
                options: true,
                category: true
              }
            }
          },
          orderBy: { position: 'asc' }
        },
        userAnswers: {
          include: {
            selectedOption: true
          }
        }
      }
    });

    return this.buildExamResult(updatedExamAttempt);
  }

  async getExamResult(examAttemptId: string, userId: string): Promise<ExamResult | null> {
    const examAttempt = await this.prisma.examAttempt.findFirst({
      where: {
        id: examAttemptId,
        userId,
        status: 'COMPLETED'
      },
      include: {
        examQuestions: {
          include: {
            question: {
              include: {
                options: true,
                category: true
              }
            }
          },
          orderBy: { position: 'asc' }
        },
        userAnswers: {
          include: {
            selectedOption: true
          }
        }
      }
    });

    if (!examAttempt) return null;

    return this.buildExamResult(examAttempt);
  }

  async getUserExamHistory(userId: string, limit?: number, offset?: number): Promise<ExamAttempt[]> {
    const examAttempts = await this.prisma.examAttempt.findMany({
      where: {
        userId,
        status: { in: ['COMPLETED', 'ABANDONED'] }
      },
      orderBy: { startedAt: 'desc' },
      take: limit,
      skip: offset
    });

    return examAttempts;
  }

  async abandonExam(examAttemptId: string, userId: string): Promise<void> {
    await this.prisma.examAttempt.updateMany({
      where: {
        id: examAttemptId,
        userId,
        status: 'IN_PROGRESS'
      },
      data: {
        status: 'ABANDONED'
      }
    });
  }

  async getExamProgress(examAttemptId: string, userId: string): Promise<{
    totalQuestions: number;
    answeredQuestions: number;
    timeSpent: number;
  } | null> {
    const examAttempt = await this.prisma.examAttempt.findFirst({
      where: {
        id: examAttemptId,
        userId,
        status: 'IN_PROGRESS'
      },
      include: {
        _count: {
          select: { userAnswers: true }
        }
      }
    });

    if (!examAttempt) return null;

    const timeSpent = Math.floor((new Date().getTime() - examAttempt.startedAt.getTime()) / 1000);

    return {
      totalQuestions: examAttempt.totalQuestions,
      answeredQuestions: examAttempt._count.userAnswers,
      timeSpent
    };
  }

  private buildExamResult(examAttempt: any): ExamResult {
    const questions = examAttempt.examQuestions.map((eq: any) => {
      const userAnswer = examAttempt.userAnswers.find((ua: any) => ua.questionId === eq.question.id);
      const correctOption = eq.question.options.find((opt: any) => opt.isCorrect);
      const isCorrect = userAnswer?.selectedOptionId === correctOption?.id;

      return {
        id: eq.question.id,
        text: eq.question.text,
        explanation: eq.question.explanation,
        options: eq.question.options.map((opt: any) => ({
          id: opt.id,
          text: opt.text,
          isCorrect: opt.isCorrect
        })),
        userAnswer: userAnswer ? {
          selectedOptionId: userAnswer.selectedOptionId,
          isCorrect
        } : undefined
      };
    });

    // Calculate breakdown by category
    const categoryStats = new Map();
    const difficultyStats = new Map();

    questions.forEach(q => {
      const question = examAttempt.examQuestions.find((eq: any) => eq.question.id === q.id);
      const categoryName = question.question.category.name;
      const difficulty = question.question.difficulty;
      const isCorrect = q.userAnswer?.isCorrect || false;

      // Category stats
      if (!categoryStats.has(categoryName)) {
        categoryStats.set(categoryName, { total: 0, correct: 0 });
      }
      const categoryData = categoryStats.get(categoryName);
      categoryData.total++;
      if (isCorrect) categoryData.correct++;

      // Difficulty stats  
      if (!difficultyStats.has(difficulty)) {
        difficultyStats.set(difficulty, { total: 0, correct: 0 });
      }
      const difficultyData = difficultyStats.get(difficulty);
      difficultyData.total++;
      if (isCorrect) difficultyData.correct++;
    });

    const byCategory = Array.from(categoryStats.entries()).map(([categoryName, stats]: [string, any]) => ({
      categoryName,
      total: stats.total,
      correct: stats.correct,
      percentage: Math.round((stats.correct / stats.total) * 100)
    }));

    const byDifficulty = Array.from(difficultyStats.entries()).map(([difficulty, stats]: [string, any]) => ({
      difficulty: difficulty as 'EASY' | 'MEDIUM' | 'HARD',
      total: stats.total,
      correct: stats.correct,
      percentage: Math.round((stats.correct / stats.total) * 100)
    }));

    return {
      ...examAttempt,
      questions,
      breakdown: {
        byCategory,
        byDifficulty
      }
    };
  }
}