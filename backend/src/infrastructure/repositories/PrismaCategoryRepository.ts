import { PrismaClient } from '@prisma/client';
import { CategoryRepository } from '@/domain/repositories/CategoryRepository';
import { Category, CategoryWithStats, CreateCategoryData, UpdateCategoryData } from '@/domain/entities/Category';

export class PrismaCategoryRepository implements CategoryRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<CategoryWithStats[]> {
    const categories = await this.prisma.category.findMany({
      include: {
        _count: {
          select: { questions: true }
        }
      },
      orderBy: { name: 'asc' }
    });

    return categories.map(category => ({
      id: category.id,
      name: category.name,
      description: category.description,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
      questionCount: category._count.questions
    }));
  }

  async findById(id: string): Promise<Category | null> {
    const category = await this.prisma.category.findUnique({
      where: { id }
    });

    return category;
  }

  async create(data: CreateCategoryData): Promise<Category> {
    const category = await this.prisma.category.create({
      data
    });

    return category;
  }

  async update(data: UpdateCategoryData): Promise<Category> {
    const { id, ...updateData } = data;
    
    const category = await this.prisma.category.update({
      where: { id },
      data: updateData
    });

    return category;
  }

  async delete(id: string): Promise<void> {
    await this.prisma.category.delete({
      where: { id }
    });
  }
}