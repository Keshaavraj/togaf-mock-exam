import { PrismaClient } from '@prisma/client';
import { QuestionRepository } from '@/domain/repositories/QuestionRepository';
import { Question, QuestionWithOptions, CreateQuestionData, UpdateQuestionData, QuestionFilters } from '@/domain/entities/Question';

export class PrismaQuestionRepository implements QuestionRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<QuestionWithOptions | null> {
    const question = await this.prisma.question.findUnique({
      where: { id },
      include: {
        options: true,
        category: {
          select: { id: true, name: true }
        }
      }
    });

    return question;
  }

  async findMany(filters: QuestionFilters): Promise<QuestionWithOptions[]> {
    const where: any = {};

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.difficulty) {
      where.difficulty = filters.difficulty;
    }

    if (filters.type) {
      where.type = filters.type;
    }

    const questions = await this.prisma.question.findMany({
      where,
      include: {
        options: true,
        category: {
          select: { id: true, name: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: filters.limit,
      skip: filters.offset
    });

    return questions;
  }

  async findByIds(ids: string[]): Promise<QuestionWithOptions[]> {
    const questions = await this.prisma.question.findMany({
      where: { id: { in: ids } },
      include: {
        options: true,
        category: {
          select: { id: true, name: true }
        }
      }
    });

    return questions;
  }

  async create(data: CreateQuestionData): Promise<QuestionWithOptions> {
    const question = await this.prisma.question.create({
      data: {
        text: data.text,
        type: data.type || 'MULTIPLE_CHOICE',
        difficulty: data.difficulty || 'MEDIUM',
        explanation: data.explanation,
        categoryId: data.categoryId,
        options: {
          create: data.options
        }
      },
      include: {
        options: true,
        category: {
          select: { id: true, name: true }
        }
      }
    });

    return question;
  }

  async update(data: UpdateQuestionData): Promise<QuestionWithOptions> {
    const { id, options, ...questionData } = data;

    // Start transaction to update question and options
    const question = await this.prisma.$transaction(async (tx) => {
      // Update question
      const updatedQuestion = await tx.question.update({
        where: { id },
        data: questionData
      });

      // If options are provided, replace all options
      if (options) {
        // Delete existing options
        await tx.questionOption.deleteMany({
          where: { questionId: id }
        });

        // Create new options
        await tx.questionOption.createMany({
          data: options.map(option => ({
            ...option,
            questionId: id
          }))
        });
      }

      // Return question with options and category
      return tx.question.findUnique({
        where: { id },
        include: {
          options: true,
          category: {
            select: { id: true, name: true }
          }
        }
      });
    });

    if (!question) {
      throw new Error('Question not found after update');
    }

    return question;
  }

  async delete(id: string): Promise<void> {
    await this.prisma.question.delete({
      where: { id }
    });
  }

  async count(filters: Omit<QuestionFilters, 'limit' | 'offset'>): Promise<number> {
    const where: any = {};

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.difficulty) {
      where.difficulty = filters.difficulty;
    }

    if (filters.type) {
      where.type = filters.type;
    }

    return this.prisma.question.count({ where });
  }

  async getRandomQuestions(count: number, filters?: Omit<QuestionFilters, 'limit' | 'offset'>): Promise<QuestionWithOptions[]> {
    const where: any = {};

    if (filters?.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters?.difficulty) {
      where.difficulty = filters.difficulty;
    }

    if (filters?.type) {
      where.type = filters.type;
    }

    // Get total count first
    const totalCount = await this.prisma.question.count({ where });
    
    if (totalCount === 0) {
      return [];
    }

    // For small datasets, just get all and shuffle
    if (totalCount <= count * 2) {
      const allQuestions = await this.prisma.question.findMany({
        where,
        include: {
          options: true,
          category: {
            select: { id: true, name: true }
          }
        }
      });

      // Shuffle array
      for (let i = allQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
      }

      return allQuestions.slice(0, count);
    }

    // For larger datasets, use random sampling
    const questions: QuestionWithOptions[] = [];
    const usedIds = new Set<string>();

    while (questions.length < count && usedIds.size < totalCount) {
      const randomSkip = Math.floor(Math.random() * (totalCount - usedIds.size));
      
      const randomQuestions = await this.prisma.question.findMany({
        where,
        include: {
          options: true,
          category: {
            select: { id: true, name: true }
          }
        },
        skip: randomSkip,
        take: count - questions.length
      });

      for (const question of randomQuestions) {
        if (!usedIds.has(question.id) && questions.length < count) {
          usedIds.add(question.id);
          questions.push(question);
        }
      }
    }

    return questions;
  }
}